import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Icon } from "@/components/ui/Icon";
import { Sparkle } from "@/components/ui/Sparkle";
import { routes } from "@/lib/routes";

const columns = [
  {
    title: "Магазин",
    links: [
      { href: routes.buildBox, label: "Зібрати бокс" },
      { href: routes.sets, label: "Готові набори" },
      { href: `${routes.sets}?tag=christmas`, label: "Новорічні набори" },
      { href: `${routes.accessories}#prykrasy`, label: "Прикраси" },
      { href: `${routes.accessories}#shopery`, label: "Шопери" },
    ],
  },
  {
    title: "Покупцям",
    links: [
      { href: `${routes.help}#delivery`, label: "Доставка й оплата" },
      { href: `${routes.help}#packing`, label: "Як ми пакуємо" },
      { href: `${routes.help}#faq`, label: "Питання й відповіді" },
      { href: routes.offer, label: "Публічна оферта" },
    ],
  },
  {
    title: "Blagom",
    links: [
      { href: routes.about, label: "Про нас" },
      { href: routes.corporate, label: "Корпоративним" },
      { href: `${routes.help}#contacts`, label: "Контакти" },
    ],
  },
];

/** Футер (7:60, мобільний 24:1052). */
export function Footer() {
  return (
    <footer className="bg-bg-wood text-text-on-dark">
      <div className="container-page flex flex-col gap-12 pb-10 pt-14 lg:gap-16 lg:pt-[88px]">
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-16">
          <div className="flex flex-1 flex-col gap-5">
            <Logo variant="full" color="cream" width={120} />
            <p className="text-script inline-flex items-center gap-2 text-text-honey">
              з любов’ю і теплом <Sparkle size={20} />
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4 lg:flex lg:gap-16">
            {columns.map((col) => (
              <div key={col.title} className="flex flex-col gap-3.5 lg:w-[180px]">
                <p className="text-label text-text-honey">{col.title}</p>
                <ul className="flex flex-col gap-3.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} className="text-body hover:text-text-honey">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="col-span-2 flex flex-col gap-3.5 md:col-span-1 lg:w-[240px]">
              <p className="text-label text-text-honey">Ми в Instagram</p>
              <a
                href={routes.instagram}
                target="_blank"
                rel="noreferrer"
                className="text-body-medium inline-flex items-center gap-2.5 hover:text-text-honey"
              >
                <Icon name="instagram" /> @blagom.box
              </a>
              <p className="text-body-sm opacity-70">
                Щодня показуємо, як збираємо бокси, і відповідаємо в директ
              </p>
            </div>
          </div>
        </div>
        <div className="text-caption flex flex-col gap-2 border-t border-border-on-dark pt-6 opacity-60 md:flex-row md:justify-between">
          <p>© 2026 · box for you</p>
          <p>Оплата при отриманні або за реквізитами після підтвердження замовлення</p>
        </div>
      </div>
    </footer>
  );
}
