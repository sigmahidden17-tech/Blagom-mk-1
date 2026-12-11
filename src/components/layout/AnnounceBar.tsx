import { Sparkle } from "@/components/ui/Sparkle";

/** Анонс-смуга (7:27 / мобільна 24:1024). */
export function AnnounceBar() {
  return (
    <div className="flex h-9 items-center justify-center gap-3 bg-bg-ribbon px-4 text-text-on-dark md:h-10">
      <Sparkle className="hidden shrink-0 text-text-honey sm:block" />
      <p className="text-caption md:text-body-sm truncate text-center">
        Відправляємо в день замовлення
        <span className="hidden sm:inline"> · Подарунки, створені з любов’ю</span>
      </p>
      <Sparkle className="hidden shrink-0 text-text-honey sm:block" />
    </div>
  );
}
