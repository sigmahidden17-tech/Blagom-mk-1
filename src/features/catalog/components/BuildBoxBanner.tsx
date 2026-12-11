import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Sparkle } from "@/components/ui/Sparkle";
import { routes } from "@/lib/routes";

/** Банер «Не знайшли ідеальний?» посеред каталогу. */
export function BuildBoxBanner() {
  return (
    <aside className="grid grid-cols-1 overflow-hidden rounded-[28px] bg-bg-wood text-text-on-dark md:grid-cols-[1fr_minmax(0,40%)]">
      <div className="flex flex-col gap-4 p-8 md:p-12 lg:px-16">
        <p className="text-script-sm inline-flex items-center gap-1.5 text-text-honey">
          Не знайшли ідеальний? <Sparkle size={14} />
        </p>
        <h2 className="text-h2">Зберіть бокс самі — крок за кроком</h2>
        <p className="text-body opacity-85">
          Оберіть коробочку, наповнення й листівку. Я напишу її від руки й запакую так, як ви уявляли.
        </p>
        <ButtonLink href={routes.buildBox} arrow className="mt-2 self-start">
          Зібрати бокс
        </ButtonLink>
      </div>
      <div className="relative min-h-[240px]">
        <Image src="/photos/b4.webp" alt="Бокс із горнятком і печивом у руках" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
      </div>
    </aside>
  );
}
