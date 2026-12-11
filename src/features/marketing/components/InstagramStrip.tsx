import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { routes } from "@/lib/routes";

const posts = ["p42", "p55", "m", "p57", "k", "p48"];

export function InstagramStrip() {
  return (
    <section className="bg-bg-cream py-16 md:py-24">
      <div className="container-page flex flex-col items-center gap-10">
        <SectionHeading
          align="center"
          eyebrow={
            <span className="inline-flex items-center gap-2 normal-case tracking-normal">
              <Icon name="instagram" size={16} /> @blagom.box
            </span>
          }
          title="Більше тепла в нашому Instagram"
          lead="Показуємо, як збираємо бокси, і першими публікуємо нові колекції прикрас"
        />
        <ul className="scroller -mx-4 w-[calc(100%+32px)] gap-3 px-4 md:mx-0 md:grid md:w-full md:grid-cols-3 md:gap-4 md:px-0 lg:grid-cols-6">
          {posts.map((p) => (
            <li key={p} className="w-[40%] shrink-0 md:w-auto">
              <a href={routes.instagram} target="_blank" rel="noreferrer" className="group relative block aspect-square overflow-hidden rounded-[16px]">
                <Image src={`/photos/${p}.webp`} alt="Пост Blagom в Instagram" fill sizes="(min-width: 1024px) 16vw, (min-width: 768px) 33vw, 40vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </a>
            </li>
          ))}
        </ul>
        <ButtonLink href={routes.instagram} target="_blank" rel="noreferrer" variant="outline" size="m" arrow>
          Перейти в Instagram
        </ButtonLink>
      </div>
    </section>
  );
}
