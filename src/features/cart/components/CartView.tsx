"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Counter } from "@/components/ui/Counter";
import { Icon } from "@/components/ui/Icon";
import { Sparkle } from "@/components/ui/Sparkle";
import type { ProductCardData } from "@/features/catalog/schema";
import { formatPrice } from "@/lib/money";
import { routes } from "@/lib/routes";
import { CARD_TEXT_MAX } from "../lib/cart";
import { indexCatalog, presentLine, priceBookFrom } from "../lib/present";
import { cartTotals } from "../lib/pricing";
import { useCart } from "./CartProvider";

function plural(n: number) {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return "товар";
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return "товари";
  return "товарів";
}

export function CartView({ catalog, upsellIds }: { catalog: ProductCardData[]; upsellIds: string[] }) {
  const { cart, ready, count, add, update, remove, setNote } = useCart();
  const index = useMemo(() => indexCatalog(catalog), [catalog]);
  const book = useMemo(() => priceBookFrom(index), [index]);
  const lines = cart.lines.map((l) => presentLine(l, index, book));
  const { subtotal, invalid } = cartTotals(cart.lines, book);
  const [noteOpen, setNoteOpen] = useState(false);
  const upsells = upsellIds.flatMap((id) => (index.get(id) ? [index.get(id)!] : []));

  if (!ready) {
    return <div className="container-page min-h-[50vh] py-16" aria-busy />;
  }

  if (cart.lines.length === 0) {
    return (
      <div className="container-page flex min-h-[50vh] flex-col items-center justify-center gap-6 py-20 text-center">
        <h1 className="text-h1">Кошик порожній</h1>
        <p className="text-body max-w-[440px] text-text-secondary">
          Зберіть свій бокс або оберіть готовий набір — я загорну його в крафт і додам листівку від руки.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={routes.buildBox} arrow>
            Зібрати бокс
          </ButtonLink>
          <ButtonLink href={routes.sets} variant="outline">
            Готові набори
          </ButtonLink>
        </div>
      </div>
    );
  }

  return (
    <div className="container-page grid grid-cols-1 gap-10 py-10 md:py-16 lg:grid-cols-[minmax(0,1fr)_400px] lg:items-start lg:gap-12">
      <div className="flex flex-col">
        <div className="flex items-baseline gap-4 pb-6">
          <h1 className="text-h1">Кошик</h1>
          <span className="text-body text-text-secondary">
            {count} {plural(count)}
          </span>
        </div>
        <ul className="border-t border-border-thin">
          {lines.map((l) => (
            <li key={l.key} className="flex gap-4 border-b border-border-thin py-5 md:gap-5">
              <div className="relative size-24 shrink-0 overflow-hidden rounded-[16px] bg-bg-cream md:size-32">
                <Image src={l.image} alt="" fill sizes="128px" className="object-cover" />
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 flex-col gap-1">
                    <h2 className="text-h4">
                      {l.line.kind === "product" ? (
                        <Link href={routes.product(l.line.productId)} className="hover:text-text-accent">
                          {l.title}
                        </Link>
                      ) : (
                        l.title
                      )}
                    </h2>
                    <p className="text-body-sm break-words text-text-secondary">{l.details}</p>
                  </div>
                  <p className="text-body-medium shrink-0">
                    {l.unit === null ? "—" : formatPrice(l.unit * l.line.quantity)}
                  </p>
                </div>
                {l.unit === null && (
                  <p className="text-body-sm text-red-ribbon">Цей товар більше недоступний. Видаліть його, щоб оформити замовлення.</p>
                )}
                <div className="flex items-center gap-5">
                  <Counter value={l.line.quantity} onChange={(q) => update(l.key, q)} />
                  <button
                    type="button"
                    onClick={() => remove(l.key)}
                    className="text-body-sm inline-flex items-center gap-1.5 text-text-secondary hover:text-text-primary"
                  >
                    <Icon name="trash" size={18} /> Видалити
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-6 rounded-[20px] bg-bg-lace p-5 md:px-6">
          <div className="flex items-center gap-4">
            <Icon name="pen" className="shrink-0 text-text-accent" />
            <div className="flex flex-1 flex-col">
              <p className="text-body-medium">Це подарунок?</p>
              <p className="text-body-sm text-text-secondary">Не покладу чек у коробку й підпишу листівку від руки</p>
            </div>
            <button
              type="button"
              onClick={() => setNoteOpen((v) => !v)}
              aria-expanded={noteOpen || !!cart.giftNote}
              className="text-nav shrink-0 text-text-accent hover:underline"
            >
              {cart.giftNote ? "Змінити" : "Додати текст"}
            </button>
          </div>
          {(noteOpen || cart.giftNote) && (
            <textarea
              aria-label="Текст до подарунка"
              defaultValue={cart.giftNote}
              maxLength={CARD_TEXT_MAX}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Наприклад: «З днем народження, сонечко»"
              className="text-body mt-4 min-h-24 w-full rounded-[14px] border border-border-thin bg-bg-surface px-[18px] py-3 placeholder:text-text-secondary focus:border-border-accent focus:outline-none"
            />
          )}
        </div>

        {upsells.length > 0 && (
          <section className="mt-10 flex flex-col gap-4">
            <h2 className="text-script-sm inline-flex items-center gap-1.5 text-text-accent">
              Додайте дрібничку <Sparkle size={14} />
            </h2>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {upsells.map((u) => (
                <li key={u.id} className="flex items-center gap-3 rounded-[16px] border border-border-thin p-2.5 pr-3">
                  <div className="relative size-14 shrink-0 overflow-hidden rounded-[10px]">
                    <Image src={u.image} alt="" fill sizes="56px" className="object-cover" />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <Link href={routes.product(u.id)} className="text-body-sm truncate hover:text-text-accent">
                      {u.name}
                    </Link>
                    <span className="text-body-sm text-text-accent">
                      {u.priceFrom && "від "}
                      {formatPrice(u.price)}
                    </span>
                  </div>
                  <button
                    type="button"
                    aria-label={`Додати: ${u.name}`}
                    onClick={() => add({ kind: "product", productId: u.id, packaging: "kraft", quantity: 1 })}
                    className="flex size-9 shrink-0 items-center justify-center rounded-full hover:bg-bg-cream"
                  >
                    <Icon name="plus" size={20} />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <OrderSummary subtotal={subtotal}>
        <ButtonLink
          href={routes.checkout}
          variant="dark"
          arrow
          fullWidth
          aria-disabled={invalid > 0}
          className={invalid > 0 ? "pointer-events-none opacity-50" : undefined}
        >
          Оформити замовлення
        </ButtonLink>
        <Link href={routes.sets} className="text-nav text-text-accent hover:underline">
          Продовжити покупки
        </Link>
        <p className="text-body-sm inline-flex items-center gap-2 text-text-secondary">
          <Icon name="delivery" size={20} /> Відправляю в день замовлення
        </p>
      </OrderSummary>
    </div>
  );
}

export function OrderSummary({
  subtotal,
  totalLabel = "Разом",
  children,
  top,
}: {
  subtotal: number;
  totalLabel?: string;
  children?: React.ReactNode;
  top?: React.ReactNode;
}) {
  return (
    <aside className="flex flex-col gap-4 rounded-[28px] bg-bg-cream p-6 md:p-8 lg:sticky lg:top-28" aria-label="Ваше замовлення">
      <h2 className="text-h3">Ваше замовлення</h2>
      {top}
      <dl className="text-body-sm flex flex-col gap-3">
        <div className="flex justify-between gap-4">
          <dt className="text-text-secondary">Сума</dt>
          <dd>{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-text-secondary">Пакування й листівки</dt>
          <dd>у ціні</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-text-secondary">Доставка</dt>
          <dd className="text-right">за тарифами перевізника</dd>
        </div>
      </dl>
      <div className="flex items-baseline justify-between border-t border-border-strong/40 pt-4">
        <span className="text-h4">{totalLabel}</span>
        <span className="text-h2 text-text-accent">{formatPrice(subtotal)}</span>
      </div>
      {children}
    </aside>
  );
}
