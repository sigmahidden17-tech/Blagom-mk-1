import type { Metadata } from "next";
import Image from "next/image";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Sparkle } from "@/components/ui/Sparkle";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Про нас",
  description: "Blagom — подарунки, які не про речі, а про відчуття. Кожен бокс і кожна прикраса — ручна робота.",
};

const values = [
  { n: "01", title: "Від серця", text: "Робити від серця й бути щирими — з кожним, хто замовляє, і в кожній деталі" },
  { n: "02", title: "Руками, не конвеєром", text: "Кожен бокс і кожна прикраса — ручна робота, тому серії обмежені" },
  { n: "03", title: "Плекати своє", text: "Українські традиції, вишивка, тепло дому — у сучасній, затишній формі" },
];

export default function AboutPage() {
  return (
    <>
      <section className="container-page flex flex-col items-center gap-5 pt-14 text-center md:pt-20">
        <Logo variant="sun" width={48} />
        <p className="text-label text-text-accent">Про Blagom</p>
        <h1 className="text-display max-w-[960px] text-balance">Подарунки, які не про речі, а про відчуття</h1>
        <p className="text-body max-w-[560px] text-text-secondary">
          Тихі, глибокі, теплі. Про тепло рук, які створювали кожен предмет всередині вручну, з великою ніжністю.
        </p>
      </section>

      <section className="container-page grid grid-cols-2 items-center gap-4 py-12 md:grid-cols-[1fr_1.8fr_1fr] md:gap-8 md:py-16">
        <div className="relative col-span-2 aspect-[28/31] overflow-hidden rounded-[28px] md:order-2 md:col-span-1">
          <Image src="/photos/about-portrait.webp" alt="Авторка Blagom з подарунковим боксом" fill priority sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
        </div>
        <div className="relative aspect-[15/19] overflow-hidden rounded-[24px] md:order-1 md:mt-24">
          <Image src="/photos/p69.webp" alt="Бокс у руках" fill sizes="(min-width: 768px) 22vw, 50vw" className="object-cover" />
        </div>
        <div className="flex flex-col gap-3 md:order-3">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[24px]">
            <Image src="/photos/p16.webp" alt="Осінні гриби в лісі" fill sizes="(min-width: 768px) 22vw, 50vw" className="object-cover" />
          </div>
          <p className="text-script-sm inline-flex items-center gap-1.5 text-text-accent">
            загортаю всередину свою любов <Sparkle size={14} />
          </p>
        </div>
      </section>

      <section className="container-page grid grid-cols-1 gap-8 py-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-16">
        <SectionHeading eyebrow="Моя історія" title="Разом з подарунком загортаю всередину свою любов і ніжність" />
        <div className="text-body flex flex-col gap-4 text-text-secondary">
          <p>
            Мені так хотілося зібрати в одному подарунку все те, що ми так бережемо: тишу, світло, традиції, що
            передаються від серця до серця, і головне — домашнє тепло, яке робить свято справжнім.
          </p>
          <p>
            Кожен бокс я збираю вручну: добираю свічки, чай, горнятка й прикраси, пишу листівки від руки й пакую так,
            щоб його хотілося відкривати повільно. Разом з подарунком загортаю всередину свою любов і ніжність,
            щирість і крихту своєї душі.
          </p>
          <p>
            Набори створені, щоб нагадати про цінність плекати своє: ручна робота, вишиті різдвяні іграшки, свічки
            та деталі, які додають святам особливого українського шарму.
          </p>
          <p className="text-script-sm text-text-accent">з любов’ю і теплом, Blagom</p>
        </div>
      </section>

      <section className="bg-bg-wood py-16 text-text-on-dark md:py-24">
        <div className="container-page flex flex-col gap-10">
          <h2 className="text-h2 text-center">У що я вірю</h2>
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {values.map((v) => (
              <li key={v.n} className="flex flex-col gap-3 rounded-[20px] border border-border-on-dark p-6 md:p-8">
                <span className="text-script-sm text-text-honey">{v.n}</span>
                <h3 className="text-h3">{v.title}</h3>
                <p className="text-body-sm opacity-80">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-page grid grid-cols-1 items-center gap-10 py-16 md:py-24 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-16">
        <ul className="grid grid-cols-3 gap-3 md:gap-4">
          {["i", "m", "p48"].map((p) => (
            <li key={p} className="relative aspect-[23/30] overflow-hidden rounded-[20px]">
              <Image src={`/photos/${p}.webp`} alt="Прикраси ручної роботи" fill sizes="(min-width: 1024px) 20vw, 33vw" className="object-cover" />
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-5">
          <SectionHeading
            eyebrow="Не лише бокси"
            title="Власні прикраси й шопери"
            lead="Кераміка, полімерна глина, намистини ручної роботи, нефрит, агат, кришталь. Усі прикраси — в обмеженій кількості, від 1 до 5 штук, і повторів зазвичай не буде."
          />
          <ButtonLink href={routes.accessories} variant="outline" size="m" arrow className="self-start">
            Дивитися прикраси
          </ButtonLink>
        </div>
      </section>

      <section className="bg-bg-cream py-16 md:py-20">
        <div className="container-page flex flex-col items-center gap-6 text-center">
          <h2 className="text-h2">Зберемо щось тепле разом?</h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={routes.buildBox} arrow>
              Зібрати бокс
            </ButtonLink>
            <ButtonLink href={routes.sets} variant="outline">
              Готові набори
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
