import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Sparkle } from "@/components/ui/Sparkle";
import { CorporateForm } from "@/features/corporate/components/CorporateForm";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Корпоративні подарунки",
  description: "Корпоративні набори ручної роботи для команди, партнерів і клієнтів: підбір під бюджет, брендування, листівки й доставка.",
};

const services: { icon: IconName; text: string }[] = [
  { icon: "card", text: "Продумую наповнення під будь-який бюджет" },
  { icon: "pen", text: "Додаю брендування, листівки й персональні побажання" },
  { icon: "star", text: "Працюю з натуральними, естетичними, святковими матеріалами" },
  { icon: "gift", text: "Збираю кожен набір вручну, з любов’ю та точністю" },
  { icon: "delivery", text: "Беру на себе всю турботу: від підбору до доставки" },
];

const steps = [
  { n: "01", title: "Заявка", text: "Напишіть у директ або залиште заявку нижче — я надішлю повну презентацію" },
  { n: "02", title: "Прорахунок", text: "2–3 дні: підберу наповнення під ваш бюджет і стиль бренду" },
  { n: "03", title: "Виготовлення", text: "Строк залежить від тиражу. Кожен набір збираю вручну" },
  { n: "04", title: "Доставка", text: "На одну адресу або кожному отримувачу окремо" },
];

const gallery = ["p73", "p71", "p69", "p61"];

export default function CorporatePage() {
  return (
    <>
      <section className="grid grid-cols-1 bg-bg-wood text-text-on-dark lg:grid-cols-2">
        <div className="container-page flex flex-col justify-center gap-6 py-14 md:py-20 lg:mr-0 lg:max-w-[720px]">
          <p className="text-label text-text-honey">Корпоративні подарунки</p>
          <h1 className="text-h1 text-balance">Подякуйте команді так, щоб це запам’яталося</h1>
          <p className="text-body opacity-85">
            Корпоративні подарунки — це не просто формальність, а спосіб щиро подякувати за спільний рік. Я створю
            набори, які передають увагу краще за будь-які слова.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#zaiavka" arrow>
              Залишити заявку
            </ButtonLink>
            <ButtonLink href={routes.instagram} target="_blank" rel="noreferrer" variant="light">
              Написати в Instagram
            </ButtonLink>
          </div>
        </div>
        <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[560px]">
          <Image src="/photos/p74.webp" alt="Корпоративні набори з червоними стрічками" fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
      </section>

      <section className="container-page flex flex-col gap-10 py-16 md:py-24">
        <SectionHeading align="center" eyebrow="Чому обирають Blagom" title="Що я роблю для вас" />
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {services.map((s) => (
            <li key={s.text} className="flex flex-col gap-4 rounded-[20px] bg-bg-lace p-6">
              <span className="flex size-10 items-center justify-center rounded-full bg-bg-page text-text-accent">
                <Icon name={s.icon} size={20} />
              </span>
              <p className="text-body-sm">{s.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-bg-cream py-16 md:py-24">
        <div className="container-page flex flex-col gap-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading eyebrow="Від заявки до доставки" title="Як ми працюємо" />
            <p className="text-script-sm inline-flex items-center gap-1.5 text-text-accent">
              плануймо свята завчасно <Sparkle size={14} />
            </p>
          </div>
          <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <li key={s.n} className="flex flex-col gap-2 border-t border-border-strong/40 pt-5">
                <span className="text-h2 text-text-accent">{s.n}</span>
                <h3 className="text-h4">{s.title}</h3>
                <p className="text-body-sm text-text-secondary">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-page pt-16 md:pt-24">
        <ul className="scroller -mx-4 gap-4 px-4 md:mx-0 md:grid md:grid-cols-4 md:gap-6 md:px-0">
          {gallery.map((g) => (
            <li key={g} className="relative aspect-square w-[70%] shrink-0 overflow-hidden rounded-[20px] md:w-auto">
              <Image src={`/photos/${g}.webp`} alt="Корпоративний набір Blagom" fill sizes="(min-width: 768px) 25vw, 70vw" className="object-cover" />
            </li>
          ))}
        </ul>
      </section>

      <section id="zaiavka" className="container-page grid scroll-mt-24 grid-cols-1 gap-10 py-16 md:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-16">
        <div className="flex flex-col gap-5">
          <SectionHeading
            eyebrow="Заявка на корпоративні набори"
            title="Розкажіть про вашу команду"
            lead="Щоб подарунки були зроблені з любов’ю й увагою до деталей, я збираю замовлення заздалегідь. Напишіть мені раніше — і я з радістю зарезервую для вас дату."
          />
          <a href={routes.instagram} target="_blank" rel="noreferrer" className="text-body-sm inline-flex items-center gap-2 text-text-accent hover:underline">
            <Icon name="instagram" size={18} /> або в директ @blagom.box
          </a>
        </div>
        <CorporateForm />
      </section>
    </>
  );
}
