import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Sparkle } from "@/components/ui/Sparkle";
import { routes } from "@/lib/routes";

/** Hero головної (8:2 → Hero): фото на всю ширину з градієнтом зліва. */
export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-bg-wood text-text-on-dark">
      <Image
        src="/photos/p62.webp"
        alt="Крафтова коробочка з різдвяним набором, стрічкою та листівкою"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[70%_center]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-cocoa-deep/90 via-cocoa-deep/60 to-cocoa-deep/20 md:bg-gradient-to-r md:from-cocoa-deep/90 md:via-cocoa-deep/55 md:to-transparent" />
      <div className="container-page flex min-h-[600px] flex-col justify-end gap-6 pb-12 pt-24 md:min-h-[640px] md:justify-center md:pb-20 lg:min-h-[720px]">
        <p className="text-label inline-flex items-center gap-2 text-text-honey">
          <Sparkle size={10} /> Відправка в день замовлення
        </p>
        <h1 className="text-display max-w-[900px] text-balance">
          Подарунки, створені <br className="hidden md:block" />з любов’ю
        </h1>
        <p className="text-lead max-w-[560px] text-text-on-dark/85">
          Затишні бокси ручної роботи: зберіть свій або оберіть готовий набір. Я загорну його в крафт,
          перев’яжу стрічкою й додам листівку від руки.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={routes.buildBox} arrow>
            Зібрати бокс
          </ButtonLink>
          <ButtonLink href={routes.sets} variant="light">
            Готові набори
          </ButtonLink>
        </div>
        <p className="text-script mt-2 inline-flex rotate-[-3deg] items-center gap-2 self-start text-text-honey md:mt-6">
          бокси, як з Pinterest <Sparkle size={18} />
        </p>
      </div>
    </section>
  );
}
