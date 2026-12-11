/**
 * Генерує supabase/seed.sql з src/features/catalog/data/seed.ts.
 * Запуск: pnpm db:seed-sql (Node 22.18+ з підтримкою TypeScript).
 */
import { writeFileSync } from "node:fs";
import { seedProducts } from "../src/features/catalog/data/seed.ts";

const q = (v: string | null) => (v === null ? "null" : `'${v.replaceAll("'", "''")}'`);
const arr = (v: string[]) => `array[${v.map(q).join(", ")}]::text[]`;

const rows = seedProducts.map(
  (p) =>
    `  (${[
      q(p.id),
      q(p.kind),
      q(p.name),
      q(p.short),
      q(p.description),
      p.price,
      p.priceFrom,
      q(p.badge),
      q(p.badgeTone),
      arr(p.tags),
      arr(p.images),
      arr(p.contents),
      q(p.categoryLabel),
      arr(p.labels),
      q(p.boxGroup),
      p.sort,
    ].join(", ")})`,
);

const sql = `-- Згенеровано scripts/seed-sql.ts. Не редагуйте вручну.
insert into public.products (id, kind, name, short, description, price, price_from, badge, badge_tone, tags, images, contents, category_label, labels, box_group, sort)
values
${rows.join(",\n")}
on conflict (id) do update set
  kind = excluded.kind, name = excluded.name, short = excluded.short, description = excluded.description,
  price = excluded.price, price_from = excluded.price_from, badge = excluded.badge, badge_tone = excluded.badge_tone,
  tags = excluded.tags, images = excluded.images, contents = excluded.contents, category_label = excluded.category_label,
  labels = excluded.labels, box_group = excluded.box_group, sort = excluded.sort, updated_at = now();
`;

writeFileSync(new URL("../supabase/seed.sql", import.meta.url), sql);
console.log(`supabase/seed.sql: ${rows.length} товарів`);
