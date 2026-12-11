import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Icon } from "@/components/ui/Icon";
import { CartButton } from "@/features/cart/components/CartButton";
import { mainNav, routes } from "@/lib/routes";
import { MobileMenu } from "./MobileMenu";

/** Хедер (7:33, мобільний 24:1030). */
export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-border-thin bg-bg-page">
      <div className="mx-auto flex h-[60px] max-w-[1920px] items-center px-4 lg:h-[84px] lg:px-12">
        <div className="flex flex-1 items-center">
          <div className="lg:hidden">
            <MobileMenu />
          </div>
          <nav aria-label="Каталог" className="hidden lg:block">
            <ul className="text-nav flex gap-8">
              {mainNav.left.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-text-accent">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <Link href={routes.home} aria-label="Blagom — на головну" className="shrink-0">
          <Logo variant="horizontal" color="ochre" width={196} priority className="hidden lg:block" />
          <Logo variant="horizontal" color="ochre" width={153} priority className="lg:hidden" />
        </Link>

        <div className="flex flex-1 items-center justify-end gap-3.5 lg:gap-7">
          <nav aria-label="Про магазин" className="hidden lg:block">
            <ul className="text-nav flex gap-7">
              {mainNav.right.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-text-accent">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link href={`${routes.sets}?search=1`} aria-label="Пошук" className="p-1">
            <Icon name="search" />
          </Link>
          <CartButton />
        </div>
      </div>
    </header>
  );
}
