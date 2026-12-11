import type { Kopecks } from "@/lib/money";
import type { ProductKind } from "@/features/catalog/schema";
import type { CartLine } from "./cart";

/**
 * Розрахунок ціни. Ті самі правила дублює SQL-функція create_order
 * (supabase/migrations): сервер рахує суму з бази, а ця функція потрібна
 * для показу цін у кошику та для локального режиму без бази.
 */
export const WOOD_PACKAGING_SURCHARGE: Kopecks = 20000; // +200 грн [уточнити]
export const MIN_BOX_ITEMS = 3;
export const MAX_BOX_ITEMS = 12;

export type PriceEntry = { kind: ProductKind; price: Kopecks };
export type PriceBook = ReadonlyMap<string, PriceEntry>;

/** Ціна однієї одиниці рядка або null, якщо рядок недійсний. */
export function unitPrice(line: CartLine, book: PriceBook): Kopecks | null {
  if (line.kind === "product") {
    const p = book.get(line.productId);
    if (!p || (p.kind !== "set" && p.kind !== "accessory")) return null;
    return p.price + (line.packaging === "wood" ? WOOD_PACKAGING_SURCHARGE : 0);
  }
  const box = book.get(line.boxId);
  if (!box || box.kind !== "box_base") return null;
  const unique = new Set(line.itemIds);
  if (unique.size !== line.itemIds.length) return null;
  if (unique.size < MIN_BOX_ITEMS || unique.size > MAX_BOX_ITEMS) return null;
  let total = box.price;
  for (const id of unique) {
    const item = book.get(id);
    if (!item || item.kind !== "box_item") return null;
    total += item.price;
  }
  return total;
}

export function cartTotals(lines: CartLine[], book: PriceBook) {
  let subtotal = 0;
  let invalid = 0;
  for (const line of lines) {
    const price = unitPrice(line, book);
    if (price === null) invalid += 1;
    else subtotal += price * line.quantity;
  }
  return { subtotal, invalid };
}
