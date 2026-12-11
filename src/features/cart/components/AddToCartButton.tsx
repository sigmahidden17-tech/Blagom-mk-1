"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { useCart } from "./CartProvider";

/** Кругла кнопка «+» на картці товару (7:24). Додає з крафтовою коробочкою. */
export function AddToCartIconButton({
  productId,
  productName,
  variant = "dark",
}: {
  productId: string;
  productName: string;
  variant?: "dark" | "ghost";
}) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        add({ kind: "product", productId, packaging: "kraft", quantity: 1 });
        setAdded(true);
        window.setTimeout(() => setAdded(false), 1500);
      }}
      aria-label={`Додати в кошик: ${productName}`}
      className={cn(
        "relative z-10 flex size-11 shrink-0 items-center justify-center rounded-full transition-colors",
        variant === "dark"
          ? added
            ? "bg-fir text-text-on-dark"
            : "bg-bg-wood text-text-on-dark hover:bg-dark-wood"
          : "text-text-primary hover:bg-bg-cream",
      )}
    >
      <Icon name={added ? "check" : "plus"} size={20} />
    </button>
  );
}
