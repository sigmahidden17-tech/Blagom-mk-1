"use client";

import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { routes } from "@/lib/routes";
import { useCart } from "./CartProvider";

export function CartButton() {
  const { count, ready } = useCart();
  return (
    <Link
      href={routes.cart}
      className="relative inline-flex size-8 items-center justify-center"
      aria-label={ready && count > 0 ? `Кошик, товарів: ${count}` : "Кошик"}
    >
      <Icon name="cart" />
      {ready && count > 0 && (
        <span className="text-caption absolute -top-0.5 left-4 flex min-h-[18px] min-w-[18px] items-center justify-center rounded-full bg-bg-ribbon px-[5px] leading-4 text-text-on-dark">
          {count}
        </span>
      )}
    </Link>
  );
}
