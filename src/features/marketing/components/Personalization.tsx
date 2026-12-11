import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Sparkle } from "@/components/ui/Sparkle";
import { routes } from "@/lib/routes";

const items: { icon: IconName; title: string; text: string }[] = [
  { icon: "pen", title: "Листівка від руки", text: "Напишу ваші побажання на крафтовій листівці" },
  { icon: "star", title: "Свічка з вашим текстом", text: "Соєва свічка з цитатою, яку оберете ви" },
  { icon: "gift", title: "Горнятко на вибір", text: "У деяких наборах — 4 дизайни на вибір" },
  { icon: "seal", title: "Сургучна печатка", text: "Крафтова коробочка, запечатана сургучем" },
];

/** «Зробіть подарунок особистим» на світлому панельному фоні. */
export function Personalization() {
  return (
    <section className="bg-bg-lace py-16 md:py-24 lg:py-[120px]">
      <div className="container-page grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="relative pb-16 pr-12 md:pb-20 md:pr-24">
          <div className="relative aspect-[11/14] w-full max-w-[440px] overflow-hidden rounded-[28px]">
            <Image src="/photos/p05.webp" alt="Листівки, підписані від руки, на крафтових коробочках" fill sizes="(min-width: 1024px) 440px, 80vw" className="object-cover" />
          </div>
          <div className="absolute right-0 bottom-0 aspect-[13/16] w-[46%] max-w-[260px] overflow-hidden rounded-[24px] border-4 border-bg-lace">
            <Image src="/photos/b4.webp" alt="Бокс у руках" fill sizes="260px" className="object-cover" />
          </div>
          <p className="text-script-sm absolute bottom-0 left-2 inline-flex rotate-[-4deg] items-center gap-1.5 text-text-accent">
            пишу листівки від руки <Sparkle size={14} />
          </p>
        </div>
        <div className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="Персоналізація"
            title="Зробіть подарунок особистим"
            lead="Кожен бокс можна доповнити деталями, які скажуть більше за слова"
          />
          <ul className="flex flex-col gap-5">
            {items.map((i) => (
              <li key={i.title} className="flex items-start gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-bg-page text-text-accent">
                  <Icon name={i.icon} size={20} />
                </span>
                <span className="flex flex-col gap-0.5">
                  <span className="text-h4">{i.title}</span>
                  <span className="text-body-sm text-text-secondary">{i.text}</span>
                </span>
              </li>
            ))}
          </ul>
          <ButtonLink href={routes.buildBox} arrow className="self-start">
            Зібрати свій бокс
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
