import type { Metadata } from "next";
import { Suspense } from "react";
import { Logo } from "@/components/brand/Logo";
import { SupabaseStatus } from "@/features/styleguide/SupabaseStatus";
import {
  primitiveColors,
  radii,
  semanticColors,
  spacing,
  typeStyles,
} from "@/features/styleguide/tokens";

export const metadata: Metadata = {
  title: "Стайлгайд",
  robots: { index: false, follow: false },
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-border-thin py-12">
      <h2 className="text-h3 mb-8">{title}</h2>
      {children}
    </section>
  );
}

export default function StyleguidePage() {
  return (
    <main className="mx-auto w-full max-w-[1280px] px-5 py-12 md:px-10">
      <p className="text-label text-text-accent">Службова сторінка</p>
      <h1 className="text-h1 mt-3">Стайлгайд Blagom</h1>
      <p className="text-lead mt-4 max-w-2xl text-text-secondary">
        Токени з Figma «Blagom.Shop 2». Якщо тут щось не збігається з макетом,
        виправляємо в globals.css, а не в окремих компонентах.
      </p>
      <div className="mt-6">
        <Suspense fallback={<p className="text-body-sm">Supabase: перевіряю…</p>}>
          <SupabaseStatus />
        </Suspense>
      </div>

      <Section title="Логотип">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="flex min-h-56 flex-col items-center justify-center gap-6 rounded-lg bg-bg-page p-8 ring-1 ring-border-thin">
            <Logo variant="full" color="ochre" />
          </div>
          <div className="flex min-h-56 flex-col items-center justify-center gap-6 rounded-lg bg-bg-wood p-8">
            <Logo variant="full" color="cream" />
          </div>
          <div className="flex min-h-56 flex-col items-center justify-center gap-6 rounded-lg bg-kraft p-8">
            <Logo variant="full" color="wood" />
          </div>
          <div className="flex items-center justify-center gap-6 rounded-lg bg-bg-page p-8 ring-1 ring-border-thin">
            <Logo variant="horizontal" color="ochre" />
            <Logo variant="sun" color="ochre" width={40} />
          </div>
          <div className="flex items-center justify-center gap-6 rounded-lg bg-bg-wood p-8">
            <Logo variant="horizontal" color="cream" />
            <Logo variant="sun" color="cream" width={40} />
          </div>
          <div className="flex items-center justify-center gap-6 rounded-lg bg-kraft p-8">
            <Logo variant="horizontal" color="wood" />
            <Logo variant="sun" color="wood" width={40} />
          </div>
        </div>
        <p className="text-caption mt-4 text-text-secondary">
          На крафті охра має слабкий контраст (~2.2:1), тому там логотип темний або вершковий.
        </p>
      </Section>

      <Section title="Кольори: примітиви">
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
          {primitiveColors.map((c) => (
            <li key={c.token} className="overflow-hidden rounded-md bg-bg-surface ring-1 ring-border-thin">
              <div className="h-20" style={{ backgroundColor: `var(--color-${c.token})` }} />
              <div className="p-3">
                <p className="text-body-medium">{c.name}</p>
                <p className="text-caption text-text-secondary">
                  {c.token} · {c.hex}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Кольори: ролі">
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {semanticColors.map((c) => (
            <li key={c.token} className="flex items-center gap-3">
              <span
                className="size-10 shrink-0 rounded-sm ring-1 ring-border-thin"
                style={{ backgroundColor: `var(--color-${c.token})` }}
              />
              <span>
                <span className="text-body-sm block">{c.token}</span>
                <span className="text-caption text-text-secondary">{c.figma}</span>
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Типографіка">
        <ul className="flex flex-col gap-8">
          {typeStyles.map((t) => (
            <li key={t.className} className="grid gap-2 md:grid-cols-[200px_1fr] md:gap-8">
              <div>
                <p className="text-body-medium">{t.figma}</p>
                <p className="text-caption text-text-secondary">
                  .{t.className} · {t.spec}
                </p>
              </div>
              <p className={t.className}>{t.sample}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Відступи (кратні 4)">
        <ul className="flex flex-col gap-2">
          {spacing.map((px) => (
            <li key={px} className="flex items-center gap-4">
              <span className="text-caption w-12 text-text-secondary">{px}</span>
              <span className="h-3 rounded-full bg-ochre" style={{ width: px }} />
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Радіуси й тіні">
        <div className="flex flex-wrap gap-6">
          {radii.map((r) => (
            <div key={r.className} className="text-center">
              <div className={`size-24 bg-bg-cream ring-1 ring-border-thin ${r.className}`} />
              <p className="text-caption mt-2 text-text-secondary">{r.px === 999 ? "повний" : `${r.px}px`}</p>
            </div>
          ))}
          <div className="text-center">
            <div className="size-24 rounded-lg bg-bg-surface shadow-card" />
            <p className="text-caption mt-2 text-text-secondary">Тінь/Картка</p>
          </div>
          <div className="text-center">
            <div className="size-24 rounded-lg bg-bg-surface shadow-floating" />
            <p className="text-caption mt-2 text-text-secondary">Тінь/Плаваюча</p>
          </div>
        </div>
      </Section>
    </main>
  );
}
