import { z } from "zod";
import type { Kopecks } from "@/lib/money";

/** Типи товарів. Нові позиції додаються даними, а не новими гілками в коді. */
export const productKinds = ["set", "accessory", "box_item", "box_base"] as const;
export type ProductKind = (typeof productKinds)[number];

/** Теги для фільтрів каталогу. */
export const catalogTags = [
  "christmas",
  "couple",
  "for-her",
  "for-mom",
  "secret-santa",
  "spring",
] as const;
export type CatalogTag = (typeof catalogTags)[number];

/** Групи наповнення в конструкторі боксу. */
export const boxGroups = ["candles", "treats", "mugs", "cozy", "jewelry"] as const;
export type BoxGroup = (typeof boxGroups)[number];

export type BadgeTone = "light" | "ribbon";

/** Повний товар, як його бачить сервер. */
export type Product = {
  id: string;
  kind: ProductKind;
  name: string;
  short: string;
  description: string | null;
  price: Kopecks;
  priceFrom: boolean;
  badge: string | null;
  badgeTone: BadgeTone;
  tags: CatalogTag[];
  images: string[];
  contents: string[];
  /** Хлібні крихти та підпис над назвою, напр. «Парні набори». */
  categoryLabel: string | null;
  labels: string[];
  boxGroup: BoxGroup | null;
  sort: number;
};

/** DTO для карток: лише те, що потрібно UI. */
export type ProductCardData = Pick<
  Product,
  "id" | "kind" | "name" | "short" | "price" | "priceFrom" | "badge" | "badgeTone" | "tags" | "boxGroup"
> & { image: string };

export function toCardData(p: Product): ProductCardData {
  return {
    id: p.id,
    kind: p.kind,
    name: p.name,
    short: p.short,
    price: p.price,
    priceFrom: p.priceFrom,
    badge: p.badge,
    badgeTone: p.badgeTone,
    tags: p.tags,
    boxGroup: p.boxGroup,
    image: p.images[0] ?? "/photos/b2.webp",
  };
}

/** Рядок таблиці products у Supabase → доменний тип. */
export const productRowSchema = z.object({
  id: z.string(),
  kind: z.enum(productKinds),
  name: z.string(),
  short: z.string(),
  description: z.string().nullable(),
  price: z.number().int().nonnegative(),
  price_from: z.boolean(),
  badge: z.string().nullable(),
  badge_tone: z.enum(["light", "ribbon"]),
  tags: z.array(z.enum(catalogTags)),
  images: z.array(z.string()),
  contents: z.array(z.string()),
  category_label: z.string().nullable(),
  labels: z.array(z.string()),
  box_group: z.enum(boxGroups).nullable(),
  sort: z.number().int(),
});

export function fromRow(row: z.infer<typeof productRowSchema>): Product {
  return {
    id: row.id,
    kind: row.kind,
    name: row.name,
    short: row.short,
    description: row.description,
    price: row.price,
    priceFrom: row.price_from,
    badge: row.badge,
    badgeTone: row.badge_tone,
    tags: row.tags,
    images: row.images,
    contents: row.contents,
    categoryLabel: row.category_label,
    labels: row.labels,
    boxGroup: row.box_group,
    sort: row.sort,
  };
}
