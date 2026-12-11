"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Icon } from "@/components/ui/Icon";
import {
  catalogFilters,
  filterProducts,
  isCatalogFilter,
  isCatalogSort,
  sortOptions,
  type CatalogFilter,
  type CatalogSort,
} from "../lib/filters";
import type { ProductCardData } from "../schema";
import { ProductCard } from "./ProductCard";

const PAGE_SIZE = 12;
const BANNER_AFTER = 8;

function plural(n: number) {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return "набір";
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return "набори";
  return "наборів";
}

type Props = {
  products: ProductCardData[];
  banner?: ReactNode;
  filter?: CatalogFilter;
  sort?: CatalogSort;
  query?: string;
  searchOpen?: boolean;
  onChange?: (next: { filter?: CatalogFilter; sort?: CatalogSort; query?: string }) => void;
};

/** Сітка каталогу з чіпами, пошуком, сортуванням і «Показати ще». */
export function CatalogView({
  products,
  banner,
  filter = "all",
  sort = "popular",
  query = "",
  searchOpen = false,
  onChange,
}: Props) {
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [panel, setPanel] = useState(searchOpen || !!query);
  const inputRef = useRef<HTMLInputElement>(null);
  const visible = filterProducts(products, { filter, sort, query });
  const shown = visible.slice(0, limit);

  useEffect(() => {
    if (searchOpen) inputRef.current?.focus();
  }, [searchOpen]);

  return (
    <div className="container-page flex flex-col gap-6 py-8 md:py-12">
      <div className="scroller -mx-4 gap-2 px-4 md:mx-0 md:flex-wrap md:px-0" role="group" aria-label="Категорії наборів">
        {catalogFilters.map((f) => (
          <Chip key={f.id} active={filter === f.id} onClick={() => { setLimit(PAGE_SIZE); onChange?.({ filter: f.id }); }}>
            {f.label}
          </Chip>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-border-thin py-3">
        <button
          type="button"
          onClick={() => setPanel((v) => !v)}
          aria-expanded={panel}
          aria-controls="catalog-search"
          className="text-nav inline-flex items-center gap-2 hover:text-text-accent"
        >
          <Icon name="filter" size={20} /> Фільтри
        </button>
        <p className="text-body-sm order-last w-full text-text-secondary md:order-none md:w-auto" aria-live="polite">
          {visible.length} {plural(visible.length)}
        </p>
        <label className="text-nav relative inline-flex items-center gap-1">
          <span className="sr-only">Сортування</span>
          <select
            value={sort}
            onChange={(e) => onChange?.({ sort: e.target.value as CatalogSort })}
            className="cursor-pointer appearance-none bg-transparent pr-6 focus:outline-none"
          >
            {sortOptions.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
          <Icon name="chevron-down" size={18} className="pointer-events-none absolute right-0" />
        </label>
      </div>

      {panel && (
        <div id="catalog-search" className="flex items-center gap-3 rounded-full border border-border-thin bg-bg-surface px-5">
          <Icon name="search" size={20} className="text-text-secondary" />
          <label htmlFor="catalog-q" className="sr-only">
            Пошук наборів
          </label>
          <input
            ref={inputRef}
            id="catalog-q"
            type="search"
            defaultValue={query}
            placeholder="Свічка, горнятко, какао…"
            onChange={(e) => onChange?.({ query: e.target.value })}
            className="text-body h-12 flex-1 bg-transparent focus:outline-none"
          />
        </div>
      )}

      {shown.length === 0 ? (
        <p className="text-body py-16 text-center text-text-secondary">
          Нічого не знайшлося. Спробуйте інший фільтр або зберіть бокс самі.
        </p>
      ) : (
        <ul className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-6 md:gap-y-12 lg:grid-cols-4">
          {shown.map((p, i) => (
            <li key={p.id} className={i === BANNER_AFTER && banner ? "contents" : undefined}>
              {i === BANNER_AFTER && banner ? (
                <>
                  <div className="col-span-full">{banner}</div>
                  <ProductCard product={p} />
                </>
              ) : (
                <ProductCard product={p} priority={i < 4} />
              )}
            </li>
          ))}
        </ul>
      )}

      {visible.length > limit && (
        <div className="flex justify-center pt-4">
          <Button variant="outline" size="m" onClick={() => setLimit((l) => l + PAGE_SIZE)}>
            Показати ще
          </Button>
        </div>
      )}
    </div>
  );
}

/** Варіант, що синхронізує фільтр, пошук і сортування з адресою сторінки. */
export function CatalogViewWithParams(props: Omit<Props, "filter" | "sort" | "query" | "onChange" | "searchOpen">) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const tag = params.get("tag");
  const sort = params.get("sort");

  function update(next: { filter?: CatalogFilter; sort?: CatalogSort; query?: string }) {
    const sp = new URLSearchParams(params.toString());
    sp.delete("search");
    const set = (key: string, value: string | undefined, fallback: string) => {
      if (value === undefined) return;
      if (value === fallback) sp.delete(key);
      else sp.set(key, value);
    };
    set("tag", next.filter, "all");
    set("sort", next.sort, "popular");
    set("q", next.query, "");
    const qs = sp.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  return (
    <CatalogView
      {...props}
      filter={isCatalogFilter(tag) ? tag : "all"}
      sort={isCatalogSort(sort) ? sort : "popular"}
      query={params.get("q") ?? ""}
      searchOpen={params.get("search") === "1"}
      onChange={update}
    />
  );
}
