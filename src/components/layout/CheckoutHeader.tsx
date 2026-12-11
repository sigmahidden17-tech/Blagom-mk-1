import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Icon } from "@/components/ui/Icon";
import { routes } from "@/lib/routes";

/** Спрощена шапка оформлення (07 Оформлення): без меню, щоб не відволікати. */
export function CheckoutHeader() {
  return (
    <header className="border-b border-border-thin">
      <div className="container-page flex h-[60px] items-center justify-between lg:h-[84px]">
        <Link href={routes.cart} className="text-nav inline-flex flex-1 items-center gap-2 hover:text-text-accent">
          <Icon name="arrow-left" size={20} /> <span className="hidden sm:inline">До кошика</span>
        </Link>
        <Link href={routes.home} aria-label="Blagom — на головну">
          <Logo variant="horizontal" width={153} priority />
        </Link>
        <p className="text-body-sm inline-flex flex-1 items-center justify-end gap-2 text-text-secondary">
          <Icon name="lock" size={18} /> <span className="hidden sm:inline">Безпечне оформлення</span>
        </p>
      </div>
    </header>
  );
}
