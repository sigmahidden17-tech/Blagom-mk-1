-- Нові проєкти Supabase не дають anon прав на таблиці за замовчуванням.
-- Каталог має читатися анонімно (RLS лишає лише активні товари).
grant usage on schema public to anon, authenticated;
grant select on public.products to anon, authenticated;
