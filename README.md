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

Далі відкрийте:
- http://localhost:3000 — тимчасова головна
- http://localhost:3000/styleguide — кольори, шрифти, логотипи й статус підключення до Supabase

## Команди

| Команда | Що робить |
|---|---|
| `pnpm dev` | дев-сервер із гарячим перезавантаженням |
| `pnpm build` / `pnpm start` | продакшн-збірка і її запуск |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | перевірка типів TypeScript |
| `pnpm test` | юніт-тести (Vitest) |
| `pnpm db:types` | оновити типи з бази (потрібен `supabase login`) |

## Структура

```
src/app/            маршрути (тонкі сторінки)
src/components/     спільні UI-компоненти (brand/Logo тощо)
src/features/       домени: catalog, cart, checkout…
src/lib/            спільне: env, money, supabase-клієнти
public/brand/       логотипи SVG (охра, вершки, дерево)
```
