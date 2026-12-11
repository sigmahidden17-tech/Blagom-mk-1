import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/PageIntro";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/features/catalog/components/ProductCard";
import { getAccessories } from "@/features/catalog/server/repository";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Прикраси й шопери",
  description: "Прикраси ручної роботи й фірмові шопери: кераміка, полімерна глина, намистини, нефрит, агат, кришталь. Обмежені серії від 1 до 5 штук.",
};


export default async function AccessoriesPage() {
  const products = await getAccessories();
  return (
    <>
      <PageIntro
        crumbs={[{ href: routes.home, label: "Головна" }, { label: "Прикраси й шопери" }]}
        title="Прикраси й шопери"
        lead="Кераміка, полімерна глина, намистини ручної роботи, нефрит, агат, кришталь. Усі прикраси — в обмеженій кількості, від 1 до 5 штук, і повторів зазвичай не буде."
        script="ручна робота"
        image="/photos/i.webp"
        imageAlt="Намисто ручної роботи"
      />

      <section id="prykrasy" className="container-page flex scroll-mt-24 flex-col gap-8 py-12 md:py-16">
        <SectionHeading eyebrow="Обмежені серії від 1 до 5 шт" title="Прикраси й шопери" />
        <ul className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
          {products.map((p) => (
            <li key={p.id}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-bg-cream py-16 md:py-24">
        <div className="container-page flex flex-col gap-10">
          <SectionHeading
            eyebrow="Обмежені серії"
            title="Нові прикраси спершу з’являються в Instagram"
            lead="Кожна серія — від 1 до 5 штук, тож найсвіжіші прикраси й шопери я показую в Instagram. Напишіть у директ, і я відкладу для вас."
          />
          <ButtonLink href={routes.instagram} target="_blank" rel="noreferrer" variant="dark" arrow className="self-start">
            Написати в директ
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
