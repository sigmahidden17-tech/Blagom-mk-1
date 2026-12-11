import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Sparkle } from "@/components/ui/Sparkle";

export type Crumb = { href?: string; label: string };

export function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Хлібні крихти" className={className}>
      <ol className="text-caption flex flex-wrap items-center gap-2 text-text-secondary">
        {items.map((c, i) => (
          <li key={c.label} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden>/</span>}
            {c.href ? (
              <Link href={c.href} className="hover:text-text-accent">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page">{c.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Шапка розділу: кремовий блок з текстом зліва й фото справа (01 Готові набори). */
export function PageIntro({
  crumbs,
  title,
  lead,
  script = "з любов’ю і теплом",
  image,
  imageAlt,
}: {
  crumbs: Crumb[];
  title: ReactNode;
  lead: ReactNode;
  script?: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <section className="grid grid-cols-1 bg-bg-cream md:grid-cols-[1fr_minmax(0,40%)]">
      <div className="container-page flex flex-col justify-center gap-5 py-10 md:mr-0 md:max-w-[880px] md:py-16">
        <Breadcrumbs items={crumbs} />
        <h1 className="text-h1">{title}</h1>
        <p className="text-body max-w-[560px] text-text-secondary">{lead}</p>
        <p className="text-script-sm inline-flex items-center gap-1.5 text-text-accent">
          {script} <Sparkle size={14} />
        </p>
      </div>
      <div className="relative hidden min-h-[360px] md:block">
        <Image src={image} alt={imageAlt} fill priority sizes="40vw" className="object-cover" />
      </div>
    </section>
  );
}
