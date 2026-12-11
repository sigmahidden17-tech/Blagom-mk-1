import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { routes } from "@/lib/routes";

const occasions = [
  { title: "Різдвяні набори", text: "ялинкові іграшки, свічки, какао", tag: "christmas", image: "/photos/p35.webp" },
  { title: "Парні набори", text: "щоб розділити теплий вечір", tag: "couple", image: "/photos/b3.webp" },
  { title: "Для мами й подруги", text: "набори-компліменти", tag: "for-her", image: "/photos/g.webp" },
];

/** «Шукаєте подарунок на свято?»: три категорії на кремовому фоні. */
export function Occasions() {
  return (
    <section className="bg-bg-cream py-16 md:py-24 lg:py-[120px]">
      <div className="container-page">
        <div className="flex items-end justify-between gap-6">
          <SectionHeading eyebrow="Для кожного приводу" title="Шукаєте подарунок на свято?" />
          <div className="hidden md:block">
            <ButtonLink href={routes.sets} variant="outline" size="m" arrow>
              Усі набори
            </ButtonLink>
          </div>
        </div>
        <ul className="scroller -mx-4 mt-10 gap-4 px-4 md:mx-0 md:mt-12 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0">
          {occasions.map((o) => (
            <li key={o.tag} className="w-[78%] shrink-0 md:w-auto">
              <Link
                href={`${routes.sets}?tag=${o.tag}`}
                className="group relative isolate flex h-[420px] items-end overflow-hidden rounded-[28px] p-6 text-text-on-dark lg:h-[520px] lg:p-8"
              >
                <Image
                  src={o.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 33vw, 78vw"
                  className="-z-20 object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute inset-0 -z-10 bg-gradient-to-t from-cocoa-deep/85 via-cocoa-deep/20 to-transparent" />
                <span className="flex flex-col gap-1">
                  <span className="text-h3">{o.title}</span>
                  <span className="text-body-sm opacity-85">{o.text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <ButtonLink href={routes.sets} variant="outline" size="m" arrow className="mt-8 md:hidden!">
          Усі набори
        </ButtonLink>
      </div>
    </section>
  );
}
