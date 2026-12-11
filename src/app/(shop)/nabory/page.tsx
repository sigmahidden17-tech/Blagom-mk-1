import type { Metadata } from "next";
import { Suspense } from "react";
import { PageIntro } from "@/components/layout/PageIntro";
import { BuildBoxBanner } from "@/features/catalog/components/BuildBoxBanner";
import { CatalogView, CatalogViewWithParams } from "@/features/catalog/components/CatalogView";
import { getSets } from "@/features/catalog/server/repository";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Готові набори",
  description: "Подарункові набори на свята й без приводу: різдвяні, парні, для мами й подруги. Ручне пакування й листівка від руки.",
};

export default async function SetsPage() {
  const products = await getSets();
  const banner = <BuildBoxBanner />;
  return (
    <>
      <PageIntro
        crumbs={[{ href: routes.home, label: "Головна" }, { label: "Готові набори" }]}
        title="Готові набори"
        lead="Продумані бокси на свята й без приводу. Кожен я збираю вручну, пакую в крафтову коробочку зі стрічкою та листівкою — і відправляю в день замовлення."
        image="/photos/p62.webp"
        imageAlt="Різдвяний бокс у крафтовій коробочці"
      />
      <Suspense fallback={<CatalogView products={products} banner={banner} />}>
        <CatalogViewWithParams products={products} banner={banner} />
      </Suspense>
    </>
  );
}
