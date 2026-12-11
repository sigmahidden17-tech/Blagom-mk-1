"use client";

import { useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/features/catalog/components/ProductCard";
import { filterProducts, type CatalogFilter } from "@/features/catalog/lib/filters";
import type { ProductCardData } from "@/features/catalog/schema";
import { routes } from "@/lib/routes";

const chips: { id: CatalogFilter; label: string }[] = [
  { id: "all", label: "Усі" },
  { id: "christmas", label: "Різдвяні" },
  { id: "couple", label: "Парні" },
  { id: "for-her", label: "Для неї" },
  { id: "under-1000", label: "До 1 000 грн" },
];

/** «Хіти Blagom»: 4 картки з фільтром-чіпами. */
export function Bestsellers({ featured, all }: { featured: ProductCardData[]; all: ProductCardData[] }) {
  const [filter, setFilter] = useState<CatalogFilter>("all");
  const products = filter === "all" ? featured : filterProducts(all, { filter }).slice(0, 4);
  const more = filter === "all" ? routes.sets : `${routes.sets}?tag=${filter}`;

  return (
    <section className="container-page py-16 md:py-24 lg:py-[120px]">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading eyebrow="Улюблене цього сезону" title="Хіти Blagom" />
        <div className="scroller -mx-4 gap-2 px-4 md:mx-0 md:px-0" role="group" aria-label="Фільтр хітів">
          {chips.map((c) => (
            <Chip key={c.id} active={filter === c.id} onClick={() => setFilter(c.id)}>
              {c.label}
            </Chip>
          ))}
        </div>
      </div>
      <div className="scroller -mx-4 mt-10 gap-4 px-4 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 lg:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} className="w-[72%] shrink-0 md:w-auto" />
        ))}
      </div>
      <div className="mt-12 flex justify-center">
        <ButtonLink href={more} variant="dark" arrow>
          Дивитися всі набори
        </ButtonLink>
      </div>
    </section>
  );
}
