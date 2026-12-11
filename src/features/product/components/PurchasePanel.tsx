"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Counter } from "@/components/ui/Counter";
import { Icon } from "@/components/ui/Icon";
import { useCart } from "@/features/cart/components/CartProvider";
import { CARD_TEXT_MAX, type Packaging } from "@/features/cart/lib/cart";
import { WOOD_PACKAGING_SURCHARGE } from "@/features/cart/lib/pricing";
import { formatPrice, type Kopecks } from "@/lib/money";

/** Пакування, текст листівки, кількість і «Додати в кошик · ціна». */
export function PurchasePanel({ productId, price, withPackaging }: { productId: string; price: Kopecks; withPackaging: boolean }) {
  const { add } = useCart();
  const [packaging, setPackaging] = useState<Packaging>("kraft");
  const [cardText, setCardText] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const unit = price + (packaging === "wood" ? WOOD_PACKAGING_SURCHARGE : 0);

  return (
    <div className="flex flex-col gap-6">
      {withPackaging && (
        <fieldset className="flex flex-col gap-3">
          <legend className="text-body-medium mb-3">Пакування</legend>
          <div className="flex flex-wrap gap-2">
            <Chip active={packaging === "kraft"} onClick={() => setPackaging("kraft")}>
              Крафтова коробочка
            </Chip>
            <Chip active={packaging === "wood"} onClick={() => setPackaging("wood")}>
              Дерев’яна скринька +{formatPrice(WOOD_PACKAGING_SURCHARGE)}
            </Chip>
          </div>
        </fieldset>
      )}
      <div className="flex flex-col gap-2">
        <label htmlFor="card-text" className="text-body-sm text-text-secondary">
          Текст для листівки — напишу від руки
        </label>
        <input
          id="card-text"
          value={cardText}
          maxLength={CARD_TEXT_MAX}
          onChange={(e) => setCardText(e.target.value)}
          placeholder="Наприклад: «Давай ще трохи посидимо разом» ✦"
          className="text-body h-[52px] w-full rounded-[14px] border border-border-thin bg-bg-surface px-[18px] placeholder:text-text-secondary focus:border-border-accent focus:outline-none"
        />
      </div>
      <div className="flex gap-3">
        <Counter value={quantity} onChange={setQuantity} className="h-14 shrink-0" />
        <Button
          className="min-w-0 flex-1"
          variant={added ? "primary" : "dark"}
          onClick={() => {
            add({ kind: "product", productId, packaging, cardText: cardText.trim() || undefined, quantity });
            setAdded(true);
            window.setTimeout(() => setAdded(false), 2000);
          }}
        >
          {added ? (
            <>
              Додано в кошик <Icon name="check" size={20} />
            </>
          ) : (
            <>Додати в кошик · {formatPrice(unit * quantity)}</>
          )}
        </Button>
      </div>
    </div>
  );
}
