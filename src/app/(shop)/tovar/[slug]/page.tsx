import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/layout/PageIntro";
import { Accordion } from "@/components/ui/Accordion";
import { Badge } from "@/components/ui/Chip";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Sparkle } from "@/components/ui/Sparkle";
import { ProductCard, Price } from "@/features/catalog/components/ProductCard";
import { getProductBySlug, getProductSlugs, getRelated } from "@/features/catalog/server/repository";
import { Gallery } from "@/features/product/components/Gallery";
import { PurchasePanel } from "@/features/product/components/PurchasePanel";
import { routes } from "@/lib/routes";

export async function generateStaticParams() {
  return (await getProductSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/tovar/[slug]">): Promise<Metadata> {
  const product = await getProductBySlug((await params).slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description ?? product.short,
    openGraph: { images: product.images.slice(0, 1) },
  };
}

const benefits: { icon: IconName; text: string }[] = [
  { icon: "delivery", text: "Відправка в день замовлення" },
  { icon: "gift", text: "Подарункове пакування вже в ціні" },
  { icon: "pen", text: "Листівку пишу від руки" },
];

export default function ProductPage({ params }: PageProps<"/tovar/[slug]">) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductDetails params={params} />
    </Suspense>
  );
}

function ProductSkeleton() {
  return (
    <div className="container-page grid gap-8 py-10 lg:grid-cols-2 lg:gap-16" aria-busy>
      <div className="aspect-[17/20] animate-pulse rounded-[24px] bg-bg-cream" />
      <div className="flex flex-col gap-4 lg:pt-10">
        <div className="h-14 w-3/4 animate-pulse rounded-lg bg-bg-cream" />
        <div className="h-6 w-1/3 animate-pulse rounded-lg bg-bg-cream" />
        <div className="h-40 animate-pulse rounded-[20px] bg-bg-cream" />
      </div>
    </div>
  );
}

async function ProductDetails({ params }: { params: PageProps<"/tovar/[slug]">["params"] }) {
  const product = await getProductBySlug((await params).slug);
  if (!product) notFound();
  const related = await getRelated(product);
  const isSet = product.kind === "set";
  const parent = isSet
    ? { href: routes.sets, label: "Готові набори" }
    : { href: routes.accessories, label: "Прикраси й шопери" };
  const [label, ...extraLabels] = product.labels;

  return (
    <>
      <div className="container-page grid grid-cols-1 gap-8 py-6 md:py-10 lg:grid-cols-2 lg:gap-16 lg:pb-24">
        <div className="flex flex-col gap-5">
          <Breadcrumbs
            items={[
              { href: routes.home, label: "Головна" },
              parent,
              ...(product.categoryLabel && product.categoryLabel !== parent.label ? [{ label: product.categoryLabel }] : []),
            ]}
          />
          <Gallery images={product.images} alt={product.name} />
        </div>

        <div className="flex flex-col gap-6 lg:pt-10">
          {(label || extraLabels.length > 0) && (
            <div className="flex flex-wrap items-center gap-3">
              {label && <span className="text-label text-text-accent">{label}</span>}
              {extraLabels.map((l) => (
                <Badge key={l} tone="ribbon">
                  {l}
                </Badge>
              ))}
            </div>
          )}
          <h1 className="text-h1 text-balance">{product.name}</h1>
          <p className="flex items-baseline gap-3">
            <Price product={product} className="text-h3 font-sans" />
            {isSet && <span className="text-body-sm text-text-secondary">у крафтовій коробочці</span>}
          </p>
          {product.description && <p className="text-body text-text-secondary">{product.description}</p>}

          {product.contents.length > 0 && (
            <section className="rounded-[20px] bg-bg-cream p-6">
              <h2 className="text-label mb-4 text-text-accent">Всередині набору</h2>
              <ul className="flex flex-col gap-3">
                {product.contents.map((c) => (
                  <li key={c} className="text-body-sm flex items-start gap-3">
                    <Sparkle size={10} className="mt-1.5 shrink-0 text-text-accent" />
                    {c}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <PurchasePanel productId={product.id} price={product.price} withPackaging={isSet} />

          <ul className="flex flex-col gap-3">
            {benefits.map((b) => (
              <li key={b.text} className="text-body-sm flex items-center gap-3">
                <Icon name={b.icon} size={20} className="text-text-secondary" />
                {b.text}
              </li>
            ))}
          </ul>

          <Accordion
            items={[
              {
                title: "Доставка й оплата",
                content:
                  "Відправляю в день замовлення Новою поштою по Україні, доставка — за тарифами перевізника. Після оформлення я напишу вам, щоб підтвердити замовлення, і надішлю реквізити або оформлю накладений платіж.",
              },
              {
                title: "Як я пакую",
                content:
                  "Кожен набір збираю вручну: крафтова коробочка, тиша-папір, стрічка й листівка, підписана від руки. За бажанням — дерев’яна скринька.",
              },
              {
                title: "Повернення",
                content:
                  "Якщо з набором щось не так, напишіть мені в Instagram @blagom.box протягом 14 днів — разом знайдемо рішення.",
              },
            ]}
          />
        </div>
      </div>

      {related.length > 0 && (
        <section className="bg-bg-cream py-16 md:py-24">
          <div className="container-page flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <p className="text-script-sm text-text-accent">Доповніть вечір</p>
              <h2 className="text-h2">Вам також сподобається</h2>
            </div>
            <div className="scroller -mx-4 gap-4 px-4 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} className="w-[72%] shrink-0 md:w-auto" />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
