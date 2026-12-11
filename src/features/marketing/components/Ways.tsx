import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { routes } from "@/lib/routes";

const ways = [
  { n: "01", title: "Зібрати свій бокс", text: "Оберіть коробочку, наповнення й листівку", href: routes.buildBox, image: "/photos/p69.webp" },
  { n: "02", title: "Готові набори", text: "Продумані сети на свята й без приводу", href: routes.sets, image: "/photos/a.webp" },
  { n: "03", title: "Прикраси й шопери", text: "Ручна робота, обмежені серії від 1 до 5 шт", href: routes.accessories, image: "/photos/p18.webp" },
  { n: "04", title: "Корпоративним", text: "Набори для команди, партнерів і клієнтів", href: routes.corporate, image: "/photos/p74.webp" },
];

/** «Оберіть, як подарувати»: 4 картки-напрями. */
export function Ways() {
  return (
    <section className="container-page py-16 md:py-24 lg:py-[120px]">
      <SectionHeading
        align="center"
        eyebrow="Чотири способи порадувати"
        title="Оберіть, як подарувати"
        lead="Від бокса, який ви зберете самі, до наборів для всієї команди — кожен я збираю вручну"
      />
      <ul className="scroller -mx-4 mt-10 gap-4 px-4 md:mx-0 md:mt-14 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 lg:grid-cols-4">
        {ways.map((w) => (
          <li key={w.n} className="w-[72%] shrink-0 md:w-auto">
            <Link href={w.href} className="group flex flex-col gap-4">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[20px] bg-bg-cream">
                <Image
                  src={w.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 72vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="text-caption text-text-accent">{w.n}</span>
                <span className="text-h4 inline-flex items-center gap-2 group-hover:text-text-accent">
                  {w.title} <Icon name="arrow-right" size={18} />
                </span>
                <span className="text-body-sm text-text-secondary">{w.text}</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
