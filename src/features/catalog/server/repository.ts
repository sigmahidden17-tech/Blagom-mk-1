import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { getServerEnv } from "@/lib/env.server";
import { createPublicServerClient } from "@/lib/supabase/server";
import type { PriceBook } from "@/features/cart/lib/pricing";
import { seedProducts } from "../data/seed";
import { fromRow, productRowSchema, toCardData, type Product, type ProductCardData } from "../schema";

const COLUMNS =
  "id, kind, name, short, description, price, price_from, badge, badge_tone, tags, images, contents, category_label, labels, box_group, sort";

/**
 * Увесь активний каталог. Він невеликий, тож читаємо його одним запитом
 * і кешуємо: сторінки каталогу статичні з ревалідацією.
 */
async function loadCatalog(): Promise<Product[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("catalog");

  if (getServerEnv().CATALOG_SOURCE === "local") {
    return [...seedProducts].sort((a, b) => a.sort - b.sort);
  }
  const { data, error } = await createPublicServerClient()
    .from("products")
    .select(COLUMNS)
    .eq("active", true)
    .order("sort");
  if (error) throw new Error(`Не вдалося завантажити каталог: ${error.message}`);
  return data.map((row) => fromRow(productRowSchema.parse(row)));
}

export async function getSets(): Promise<ProductCardData[]> {
  return (await loadCatalog()).filter((p) => p.kind === "set").map(toCardData);
}

export async function getAccessories(): Promise<ProductCardData[]> {
  return (await loadCatalog()).filter((p) => p.kind === "accessory").map(toCardData);
}

export async function getProductsByIds(ids: string[]): Promise<ProductCardData[]> {
  const all = await loadCatalog();
  return ids.flatMap((id) => {
    const p = all.find((x) => x.id === id);
    return p ? [toCardData(p)] : [];
  });
}

/** Сторінка товару: лише набори й прикраси. */
export async function getProductBySlug(slug: string): Promise<Product | null> {
  const p = (await loadCatalog()).find((x) => x.id === slug);
  return p && (p.kind === "set" || p.kind === "accessory") ? p : null;
}

export async function getProductSlugs(): Promise<string[]> {
  return (await loadCatalog()).filter((p) => p.kind === "set" || p.kind === "accessory").map((p) => p.id);
}

export async function getRelated(product: Product, limit = 4): Promise<ProductCardData[]> {
  const all = (await loadCatalog()).filter((p) => p.kind === "set" && p.id !== product.id);
  const score = (p: Product) => p.tags.filter((t) => product.tags.includes(t)).length;
  return [...all]
    .sort((a, b) => score(b) - score(a) || a.sort - b.sort)
    .slice(0, limit)
    .map(toCardData);
}

export async function getBoxOptions() {
  const all = await loadCatalog();
  return {
    bases: all.filter((p) => p.kind === "box_base").map(toCardData),
    items: all.filter((p) => p.kind === "box_item").map(toCardData),
  };
}

/** Усе, що може лежати в кошику: для показу назв, фото й цін. */
export async function getCartCatalog(): Promise<ProductCardData[]> {
  return (await loadCatalog()).map(toCardData);
}

export async function getPriceBook(): Promise<PriceBook> {
  return new Map((await loadCatalog()).map((p) => [p.id, { kind: p.kind, price: p.price }]));
}
