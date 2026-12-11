# Blagom — інтернет-магазин подарункових боксів

Next.js (App Router) + Supabase. Дизайн: Figma «Blagom.Shop 2».
Правила архітектури та коду описані в [CLAUDE.md](./CLAUDE.md).

## Локальний запуск

Потрібні **Node.js 20.9+** і **pnpm**. pnpm вмикається однією командою: `corepack enable`.

```bash
pnpm install
cp .env.example .env.local   # і вставити ключі Supabase
pnpm dev
```

Далі відкрийте http://localhost:3000.

| Сторінка | Адреса |
|---|---|
| Головна | `/` |
| Готові набори (фільтри `?tag=`, пошук, сортування) | `/nabory` |
| Товар | `/tovar/winter-together` |
| Зібрати бокс | `/zibraty-boks` |
| Прикраси й шопери | `/prykrasy-i-shopery` |
| Корпоративним | `/korporatyvnym` |
| Про нас | `/pro-nas` |
| Покупцям (доставка, FAQ) | `/pokuptsiam` |
| Кошик → оформлення | `/koshyk` → `/oformlennia` |
| Стайлгайд | `/styleguide` |

### Режим без бази

`CATALOG_SOURCE=local` у `.env.local` бере каталог з `src/features/catalog/data/seed.ts`,
а замовлення й заявки не зберігає (на екрані «Демо-режим»). Корисно без інтернету.
За замовчуванням (`supabase`) усе читається з бази й пишеться в неї.

## База даних

- Схема — у `supabase/migrations/` (таблиці, RLS, функції `create_order`, `submit_corporate_request`, `subscribe_newsletter`).
- Наповнення каталогу — `src/features/catalog/data/seed.ts`; `pnpm db:seed-sql` генерує з нього `supabase/seed.sql`.
- Замовлення дивимось у Supabase → Table Editor → `orders` і `order_items` (статус змінюємо там же).
- Ціни рахує база. Ціни в конструкторі боксу — заглушки, їх треба замінити реальними в `products`.

## Команди

| Команда | Що робить |
|---|---|
| `pnpm dev` | дев-сервер із гарячим перезавантаженням |
| `pnpm build` / `pnpm start` | продакшн-збірка і її запуск |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | перевірка типів TypeScript |
| `pnpm test` | юніт-тести (Vitest) |
| `pnpm db:types` | оновити типи з бази (потрібен `supabase login`) |
| `pnpm db:seed-sql` | згенерувати `supabase/seed.sql` з каталогу в коді |

## Структура

```
src/app/            маршрути (тонкі сторінки)
src/components/     спільні UI-компоненти (brand/Logo тощо)
src/features/       домени: catalog, cart, checkout…
src/lib/            спільне: env, money, supabase-клієнти
public/brand/       логотипи SVG (охра, вершки, дерево)
```
