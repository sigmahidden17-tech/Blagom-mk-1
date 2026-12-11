import type { CatalogTag, ProductCardData } from "../schema";

/** Фільтри-чіпи каталогу: теги з бази плюс ціновий фільтр. */
export const catalogFilters = [
  { id: "all", label: "Усі набори" },
  { id: "christmas", label: "Різдвяні" },
  { id: "couple", label: "Парні" },
  { id: "for-her", label: "Для неї" },
  { id: "for-mom", label: "Для мами" },
  { id: "secret-santa", label: "Таємний Санта" },
  { id: "under-1000", label: "До 1 000 грн" },
  { id: "spring", label: "Весняні" },
] as const;

export type CatalogFilter = (typeof catalogFilters)[number]["id"];

export const sortOptions = [
  { id: "popular", label: "Спочатку популярні" },
  { id: "price-asc", label: "Спочатку дешевші" },
  { id: "price-desc", label: "Спочатку дорожчі" },
] as const;

export type CatalogSort = (typeof sortOptions)[number]["id"];

const UNDER_PRICE = 100000; // 1 000 грн у копійках

export function isCatalogFilter(value: string | null | undefined): value is CatalogFilter {
  return catalogFilters.some((f) => f.id === value);
}

export function isCatalogSort(value: string | null | undefined): value is CatalogSort {
  return sortOptions.some((s) => s.id === value);
}

function normalize(s: string) {
  return s.toLocaleLowerCase("uk").replaceAll("ʼ", "’").replaceAll("'", "’");
}

export function filterProducts(
  products: ProductCardData[],
  { filter = "all", sort = "popular", query = "" }: { filter?: CatalogFilter; sort?: CatalogSort; query?: string },
): ProductCardData[] {
  const q = normalize(query.trim());
  const result = products.filter((p) => {
    if (filter === "under-1000" ? p.price > UNDER_PRICE : filter !== "all" && !p.tags.includes(filter as CatalogTag)) {
      return false;
    }
    return !q || normalize(`${p.name} ${p.short}`).includes(q);
  });
  if (sort === "price-asc") return [...result].sort((a, b) => a.price - b.price);
  if (sort === "price-desc") return [...result].sort((a, b) => b.price - a.price);
  return result;
}
