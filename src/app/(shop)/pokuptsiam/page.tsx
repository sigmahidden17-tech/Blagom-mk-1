import type { Metadata } from "next";
import { Accordion } from "@/components/ui/Accordion";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Покупцям: доставка, пакування, питання",
  description: "Як ми доставляємо й пакуємо подарункові бокси Blagom, як оплатити замовлення та відповіді на часті питання.",
};

const faq = [
  {
    title: "Як швидко ви відправляєте?",
    content: "Зазвичай у день підтвердження замовлення, у передсвятковий період — протягом 1–2 робочих днів. Для корпоративних наборів строк залежить від тиражу.",
  },
  {
    title: "Чи можна змінити наповнення готового набору?",
    content: "Так, напишіть у коментарі до замовлення або в директ — підкажу, що можна замінити.",
  },
  {
    title: "Чи можна надіслати подарунок одразу отримувачу?",
    content: "Так. На оформленні позначте «Подарунок для іншої людини» — я не покладу чек у коробку й підпишу листівку від руки.",
  },
  {
    title: "Як оплатити?",
    content: "Поки що накладеним платежем або за реквізитами після підтвердження. Онлайн-оплата карткою з’явиться згодом.",
  },
];

export default function HelpPage() {
  return (
    <div className="container-page flex max-w-[960px] flex-col gap-16 py-14 md:py-20">
      <SectionHeading as="h1" eyebrow="Покупцям" title="Доставка, пакування й відповіді на питання" />

      <section id="delivery" className="flex scroll-mt-28 flex-col gap-4">
        <h2 className="text-h2">Доставка й оплата</h2>
        <ul className="text-body flex flex-col gap-3 text-text-secondary">
          <li>Відправляю Новою поштою по Україні: у відділення, поштомат або кур’єром.</li>
          <li>Вартість доставки — за тарифами перевізника, її сплачує отримувач.</li>
          <li>Після оформлення я напишу або зателефоную, щоб підтвердити замовлення.</li>
          <li>Оплата: накладений платіж або переказ за реквізитами після підтвердження.</li>
        </ul>
      </section>

      <section id="packing" className="flex scroll-mt-28 flex-col gap-4">
        <h2 className="text-h2">Як я пакую</h2>
        <p className="text-body text-text-secondary">
          Кожен бокс збираю вручну: крафтова коробочка, стрічка, сургучна печатка й листівка, підписана від руки.
          Пакування й листівка вже в ціні. За бажанням — дерев’яна скринька, яку можна залишити собі.
        </p>
      </section>

      <section id="faq" className="flex scroll-mt-28 flex-col gap-4">
        <h2 className="text-h2">Питання й відповіді</h2>
        <Accordion items={faq} />
      </section>

      <section id="contacts" className="flex scroll-mt-28 flex-col gap-4">
        <h2 className="text-h2">Контакти</h2>
        <a href={routes.instagram} target="_blank" rel="noreferrer" className="text-body-medium inline-flex items-center gap-2 text-text-accent hover:underline">
          <Icon name="instagram" /> @blagom.box — відповідаю в директ щодня
        </a>
      </section>
    </div>
  );
}
