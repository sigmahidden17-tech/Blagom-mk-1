import type { ProductCardData } from "@/features/catalog/schema";
import type { Kopecks } from "@/lib/money";
import { lineKey, type CartLine } from "./cart";
import { unitPrice, type PriceBook } from "./pricing";

export type CatalogIndex = ReadonlyMap<string, ProductCardData>;

export function indexCatalog(products: ProductCardData[]): CatalogIndex {
  return new Map(products.map((p) => [p.id, p]));
}

export function priceBookFrom(index: CatalogIndex): PriceBook {
  return new Map([...index.values()].map((p) => [p.id, { kind: p.kind, price: p.price }]));
}

export type LineView = {
  key: string;
  line: CartLine;
  title: string;
  image: string;
  details: string;
  /** null — товар зник з каталогу або бокс зібраний неправильно. */
  unit: Kopecks | null;
};

/** Готує рядок кошика для показу: назва, фото, опції, ціна. */
export function presentLine(line: CartLine, index: CatalogIndex, book: PriceBook): LineView {
  const card = line.cardText?.trim() ? `листівка: «${line.cardText.trim()}»` : "без листівки";
  const unit = unitPrice(line, book);
  if (line.kind === "product") {
    const p = index.get(line.productId);
    const pack = line.packaging === "wood" ? "Дерев’яна скринька" : "Крафтова коробочка";
    return {
      key: lineKey(line),
      line,
      title: p?.name ?? "Товар більше недоступний",
      image: p?.image ?? "/photos/b2.webp",
      details: p?.kind === "accessory" ? card : `${pack} · ${card}`,
      unit,
    };
  }
  const box = index.get(line.boxId);
  const items = line.itemIds.map((id) => index.get(id)?.name).filter(Boolean);
  const first = index.get(line.itemIds[0] ?? "");
  return {
    key: lineKey(line),
    line,
    title: "Ваш бокс",
    image: first?.image ?? box?.image ?? "/photos/p10.webp",
    details: `${box?.name ?? "Коробочка"}: ${items.join(", ")} · ${card}`,
    unit,
  };
}
