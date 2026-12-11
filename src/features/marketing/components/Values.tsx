import { Icon, type IconName } from "@/components/ui/Icon";

const values: { icon: IconName; title: string; text: string }[] = [
  { icon: "delivery", title: "Відправка в день замовлення", text: "Новою поштою по Україні" },
  { icon: "pen", title: "Ручна робота", text: "Збираю й пакую кожен бокс сама" },
  { icon: "gift", title: "Під ваш бюджет", text: "Підберу наповнення, якщо напишете в директ" },
];

export function Values() {
  return (
    <section className="border-t border-border-thin">
      <ul className="container-page grid gap-6 py-10 md:grid-cols-3 md:py-12">
        {values.map((v) => (
          <li key={v.title} className="flex items-start gap-4">
            <Icon name={v.icon} className="mt-0.5 shrink-0 text-text-accent" />
            <span className="flex flex-col">
              <span className="text-h4">{v.title}</span>
              <span className="text-body-sm text-text-secondary">{v.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
