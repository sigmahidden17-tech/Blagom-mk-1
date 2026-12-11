import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { routes } from "@/lib/routes";

const bullets = [
  "Індивідуальний супровід і підбір під ваш бюджет",
  "Брендування, листівки й персональні побажання",
  "Доставка на адресу або кожному отримувачу",
  "Контроль якості й дотримання дедлайнів",
];

/** Тизер «Корпоративним» на темному дерев’яному фоні. */
export function CorporateTeaser() {
  return (
    <section className="bg-bg-wood text-text-on-dark lg:grid lg:grid-cols-[1fr_minmax(0,640px)]">
      <div className="container-page flex flex-col gap-8 py-16 md:py-24 lg:mr-0 lg:max-w-[800px] lg:py-[120px]">
        <SectionHeading
          tone="dark"
          eyebrow="Для команди, партнерів і клієнтів"
          title="Корпоративні подарунки, у яких відчувається турбота"
          lead="Набори, які передають увагу краще за будь-які слова. Підберу наповнення під ваш бюджет і стиль бренду."
        />
        <ul className="flex flex-col gap-3">
          {bullets.map((b) => (
            <li key={b} className="text-body flex items-start gap-3">
              <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-gold-light" />
              {b}
            </li>
          ))}
        </ul>
        <dl className="flex gap-12">
          <div className="flex flex-col-reverse gap-1">
            <dt className="text-body-sm opacity-70">прорахунок замовлення</dt>
            <dd className="text-h2 text-text-honey">2–3 дні</dd>
          </div>
          <div className="flex flex-col-reverse gap-1">
            <dt className="text-body-sm opacity-70">кожен набір</dt>
            <dd className="text-h2 text-text-honey">вручну</dd>
          </div>
        </dl>
        <ButtonLink href={`${routes.corporate}#zaiavka`} variant="light" arrow className="self-start">
          Отримати презентацію
        </ButtonLink>
      </div>
      <div className="relative aspect-[4/5] lg:aspect-auto">
        <Image src="/photos/p71.webp" alt="Корпоративний набір зі свічкою, печивом і рукавичками" fill sizes="(min-width: 1024px) 640px, 100vw" className="object-cover" />
      </div>
    </section>
  );
}
