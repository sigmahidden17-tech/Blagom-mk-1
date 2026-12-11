-- Схема магазину Blagom: каталог, замовлення, корпоративні заявки, розсилка.
-- Гроші — цілі копійки. RLS увімкнений на всіх таблицях.
-- Анонім: читає активний каталог; пише лише через RPC-функції нижче.

create type public.order_status as enum ('new', 'confirmed', 'shipped', 'done', 'cancelled');

-- Каталог ------------------------------------------------------------------

create table public.products (
  id text primary key check (id ~ '^[a-z0-9-]+$'),
  kind text not null check (kind in ('set', 'accessory', 'box_item', 'box_base')),
  name text not null check (char_length(name) between 1 and 200),
  short text not null default '',
  description text,
  price integer not null check (price >= 0),
  price_from boolean not null default false,
  badge text,
  badge_tone text not null default 'light' check (badge_tone in ('light', 'ribbon')),
  tags text[] not null default '{}',
  images text[] not null default '{}',
  contents text[] not null default '{}',
  category_label text,
  labels text[] not null default '{}',
  box_group text check (box_group in ('candles', 'treats', 'mugs', 'cozy', 'jewelry')),
  sort integer not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index products_kind_sort_idx on public.products (kind, sort) where active;

alter table public.products enable row level security;

create policy "Активний каталог читають усі"
  on public.products for select
  to anon, authenticated
  using (active);

revoke insert, update, delete, truncate on public.products from anon, authenticated;

-- Замовлення ---------------------------------------------------------------

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  number bigint generated always as identity (start with 1001) unique,
  -- Ключ ідемпотентності: повторне натискання кнопки не створює дубль.
  client_token uuid not null unique,
  status public.order_status not null default 'new',
  first_name text not null check (char_length(first_name) between 1 and 100),
  last_name text not null check (char_length(last_name) between 1 and 100),
  phone text not null check (char_length(phone) between 7 and 30),
  email text check (email is null or char_length(email) <= 200),
  delivery_method text not null check (delivery_method in ('np_branch', 'np_locker', 'courier')),
  city text not null check (char_length(city) between 1 and 120),
  address text not null check (char_length(address) between 1 and 300),
  recipient_name text check (recipient_name is null or char_length(recipient_name) <= 100),
  recipient_phone text check (recipient_phone is null or char_length(recipient_phone) <= 30),
  payment_method text not null check (payment_method in ('cod', 'invoice')),
  comment text check (comment is null or char_length(comment) <= 1000),
  gift_note text check (gift_note is null or char_length(gift_note) <= 300),
  subtotal integer not null default 0 check (subtotal >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Позиції замовлення — знімок назви й ціни на момент покупки.
create table public.order_items (
  id bigint generated always as identity primary key,
  order_id uuid not null references public.orders (id) on delete cascade,
  kind text not null check (kind in ('product', 'box')),
  product_id text not null,
  name text not null,
  unit_price integer not null check (unit_price >= 0),
  quantity integer not null check (quantity between 1 and 99),
  line_total integer not null check (line_total >= 0),
  options jsonb not null default '{}'::jsonb
);

create index order_items_order_id_idx on public.order_items (order_id);
create index orders_status_created_idx on public.orders (status, created_at desc);

alter table public.orders enable row level security;
alter table public.order_items enable row level security;
revoke all on public.orders, public.order_items from anon, authenticated;

-- Заявки й розсилка --------------------------------------------------------

create table public.corporate_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 100),
  company text check (company is null or char_length(company) <= 200),
  contact text not null check (char_length(contact) between 3 and 100),
  email text check (email is null or char_length(email) <= 200),
  quantity integer check (quantity is null or quantity between 1 and 100000),
  budget text check (budget is null or char_length(budget) <= 100),
  notes text check (notes is null or char_length(notes) <= 2000),
  created_at timestamptz not null default now()
);

create table public.newsletter_subscribers (
  email text primary key check (email = lower(email) and char_length(email) between 3 and 200),
  created_at timestamptz not null default now()
);

alter table public.corporate_requests enable row level security;
alter table public.newsletter_subscribers enable row level security;
revoke all on public.corporate_requests, public.newsletter_subscribers from anon, authenticated;

-- RPC: оформлення замовлення ----------------------------------------------
-- Ціни рахує база з таблиці products. Сума з браузера не приймається.
-- Правила дублює src/features/cart/lib/pricing.ts (лише для показу).

create or replace function public.create_order(payload jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_token uuid;
  v_existing record;
  v_order_id uuid;
  v_number bigint;
  v_subtotal integer := 0;
  v_lines jsonb := payload -> 'lines';
  v_line jsonb;
  v_qty integer;
  v_card text;
  v_packaging text;
  v_product public.products;
  v_unit integer;
  v_name text;
  v_options jsonb;
  v_item_ids text[];
  v_items jsonb;
  v_items_sum integer;
  v_items_count integer;
  v_wood_surcharge constant integer := 20000; -- +200 грн [уточнити]
begin
  begin
    v_token := (payload ->> 'client_token')::uuid;
  exception when invalid_text_representation then
    raise exception 'invalid client_token' using errcode = '22023';
  end;
  if v_token is null then
    raise exception 'client_token required' using errcode = '22023';
  end if;

  select o.number, o.subtotal into v_existing from public.orders o where o.client_token = v_token;
  if found then
    return jsonb_build_object('number', v_existing.number, 'subtotal', v_existing.subtotal, 'duplicate', true);
  end if;

  if jsonb_typeof(v_lines) is distinct from 'array'
     or jsonb_array_length(v_lines) = 0
     or jsonb_array_length(v_lines) > 50 then
    raise exception 'cart is empty or too large' using errcode = '22023';
  end if;

  begin
    insert into public.orders (
      client_token, first_name, last_name, phone, email,
      delivery_method, city, address, recipient_name, recipient_phone,
      payment_method, comment, gift_note
    ) values (
      v_token,
      trim(payload #>> '{customer,first_name}'),
      trim(payload #>> '{customer,last_name}'),
      trim(payload #>> '{customer,phone}'),
      nullif(lower(trim(payload #>> '{customer,email}')), ''),
      payload #>> '{delivery,method}',
      trim(payload #>> '{delivery,city}'),
      trim(payload #>> '{delivery,address}'),
      nullif(trim(payload #>> '{recipient,name}'), ''),
      nullif(trim(payload #>> '{recipient,phone}'), ''),
      payload ->> 'payment_method',
      nullif(trim(payload ->> 'comment'), ''),
      nullif(trim(payload ->> 'gift_note'), '')
    )
    returning id, number into v_order_id, v_number;
  exception when unique_violation then
    -- Паралельний повтор з тим самим токеном.
    select o.number, o.subtotal into v_existing from public.orders o where o.client_token = v_token;
    return jsonb_build_object('number', v_existing.number, 'subtotal', v_existing.subtotal, 'duplicate', true);
  end;

  for v_line in select value from jsonb_array_elements(v_lines) loop
    v_qty := (v_line ->> 'quantity')::integer;
    if v_qty is null or v_qty < 1 or v_qty > 99 then
      raise exception 'invalid quantity' using errcode = '22023';
    end if;
    v_card := nullif(left(trim(coalesce(v_line ->> 'card_text', '')), 300), '');

    if v_line ->> 'kind' = 'product' then
      v_packaging := v_line ->> 'packaging';
      if v_packaging is null or v_packaging not in ('kraft', 'wood') then
        raise exception 'invalid packaging' using errcode = '22023';
      end if;
      select * into v_product from public.products p
        where p.id = v_line ->> 'product_id' and p.active and p.kind in ('set', 'accessory');
      if not found then
        raise exception 'unknown product %', v_line ->> 'product_id' using errcode = '22023';
      end if;
      v_unit := v_product.price + case when v_packaging = 'wood' then v_wood_surcharge else 0 end;
      v_name := v_product.name;
      v_options := jsonb_build_object('packaging', v_packaging, 'card_text', v_card);

    elsif v_line ->> 'kind' = 'box' then
      select * into v_product from public.products p
        where p.id = v_line ->> 'box_id' and p.active and p.kind = 'box_base';
      if not found then
        raise exception 'unknown box %', v_line ->> 'box_id' using errcode = '22023';
      end if;
      if jsonb_typeof(v_line -> 'item_ids') is distinct from 'array' then
        raise exception 'invalid box items' using errcode = '22023';
      end if;
      select array_agg(distinct x) into v_item_ids from jsonb_array_elements_text(v_line -> 'item_ids') as x;
      if coalesce(cardinality(v_item_ids), 0) <> jsonb_array_length(v_line -> 'item_ids')
         or cardinality(v_item_ids) not between 3 and 12 then
        raise exception 'box needs 3 to 12 distinct items' using errcode = '22023';
      end if;
      select count(*), coalesce(sum(p.price), 0),
             jsonb_agg(jsonb_build_object('id', p.id, 'name', p.name, 'price', p.price) order by p.sort)
        into v_items_count, v_items_sum, v_items
        from public.products p
        where p.id = any (v_item_ids) and p.active and p.kind = 'box_item';
      if v_items_count <> cardinality(v_item_ids) then
        raise exception 'unknown box item' using errcode = '22023';
      end if;
      v_unit := v_product.price + v_items_sum;
      v_name := 'Ваш бокс · ' || v_product.name;
      v_options := jsonb_build_object('box_id', v_product.id, 'items', v_items, 'card_text', v_card);

    else
      raise exception 'invalid line kind' using errcode = '22023';
    end if;

    insert into public.order_items (order_id, kind, product_id, name, unit_price, quantity, line_total, options)
    values (v_order_id, v_line ->> 'kind', v_product.id, v_name, v_unit, v_qty, v_unit * v_qty, v_options);
    v_subtotal := v_subtotal + v_unit * v_qty;
  end loop;

  update public.orders set subtotal = v_subtotal where id = v_order_id;
  return jsonb_build_object('number', v_number, 'subtotal', v_subtotal, 'duplicate', false);
end;
$$;

create or replace function public.submit_corporate_request(payload jsonb)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.corporate_requests (name, company, contact, email, quantity, budget, notes)
  values (
    trim(payload ->> 'name'),
    nullif(trim(payload ->> 'company'), ''),
    trim(payload ->> 'contact'),
    nullif(lower(trim(payload ->> 'email')), ''),
    nullif(payload ->> 'quantity', '')::integer,
    nullif(trim(payload ->> 'budget'), ''),
    nullif(trim(payload ->> 'notes'), '')
  );
end;
$$;

create or replace function public.subscribe_newsletter(p_email text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if p_email is null or p_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then
    raise exception 'invalid email' using errcode = '22023';
  end if;
  insert into public.newsletter_subscribers (email)
  values (lower(trim(p_email)))
  on conflict (email) do nothing;
end;
$$;

revoke execute on function public.create_order(jsonb) from public;
revoke execute on function public.submit_corporate_request(jsonb) from public;
revoke execute on function public.subscribe_newsletter(text) from public;
grant execute on function public.create_order(jsonb) to anon, authenticated;
grant execute on function public.submit_corporate_request(jsonb) to anon, authenticated;
grant execute on function public.subscribe_newsletter(text) to anon, authenticated;
