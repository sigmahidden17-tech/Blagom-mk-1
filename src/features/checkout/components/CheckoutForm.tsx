"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState, useTransition } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Field, TextArea } from "@/components/ui/Field";
import { Icon } from "@/components/ui/Icon";
import { useCart } from "@/features/cart/components/CartProvider";
import { OrderSummary } from "@/features/cart/components/CartView";
import { indexCatalog, presentLine, priceBookFrom } from "@/features/cart/lib/present";
import { cartTotals } from "@/features/cart/lib/pricing";
import type { ProductCardData } from "@/features/catalog/schema";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/money";
import { routes } from "@/lib/routes";
import { deliveryMethods, paymentMethods, type PlaceOrderResult } from "../schema";
import { placeOrder } from "../server/actions";

type Form = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  deliveryMethod: (typeof deliveryMethods)[number]["id"];
  city: string;
  address: string;
  isGift: boolean;
  recipientName: string;
  recipientPhone: string;
  paymentMethod: (typeof paymentMethods)[number]["id"];
  comment: string;
};

const initial: Form = {
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  deliveryMethod: "np_branch",
  city: "",
  address: "",
  isGift: false,
  recipientName: "",
  recipientPhone: "",
  paymentMethod: "cod",
  comment: "",
};

function Section({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-5" aria-labelledby={`checkout-${n}`}>
      <h2 id={`checkout-${n}`} className="text-h3 flex items-center gap-3">
        <span className="text-body-sm flex size-7 items-center justify-center rounded-full bg-bg-accent font-sans text-text-on-dark">
          {n}
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

export function CheckoutForm({ catalog }: { catalog: ProductCardData[] }) {
  const { cart, ready, clear } = useCart();
  const index = useMemo(() => indexCatalog(catalog), [catalog]);
  const book = useMemo(() => priceBookFrom(index), [index]);
  const [form, setForm] = useState<Form>(initial);
  // Ключ ідемпотентності: створюється при першому надсиланні й не змінюється
  // при повторних кліках, тож дубль замовлення не з’явиться.
  const tokenRef = useRef<string | null>(null);
  const [result, setResult] = useState<PlaceOrderResult | null>(null);
  const [pending, startTransition] = useTransition();
  const set = <K extends keyof Form>(key: K, value: Form[K]) => setForm((f) => ({ ...f, [key]: value }));
  const errors = result && !result.ok ? (result.fieldErrors ?? {}) : {};

  const lines = cart.lines.map((l) => presentLine(l, index, book));
  const { subtotal, invalid } = cartTotals(cart.lines, book);

  if (result?.ok) {
    return (
      <div className="container-page flex min-h-[60vh] flex-col items-center justify-center gap-6 py-16 text-center">
        <span className="flex size-16 items-center justify-center rounded-full bg-bg-cream text-text-accent">
          <Icon name="gift" size={32} />
        </span>
        <h1 className="text-h1">Дякую за замовлення!</h1>
        <p className="text-lead max-w-[560px] text-text-secondary">
          Номер замовлення <strong className="text-text-primary">№{result.number}</strong> на{" "}
          {formatPrice(result.subtotal)}. Я напишу або зателефоную, щоб підтвердити деталі й оплату, і відправлю
          подарунок у день підтвердження.
        </p>
        {!result.saved && (
          <p className="text-body-sm rounded-[14px] bg-bg-cream px-4 py-2 text-text-secondary">
            Демо-режим: замовлення не збережене в базі (CATALOG_SOURCE=local).
          </p>
        )}
        <ButtonLink href={routes.home} variant="dark" arrow>
          На головну
        </ButtonLink>
      </div>
    );
  }

  if (!ready) return <div className="container-page min-h-[60vh]" aria-busy />;

  if (cart.lines.length === 0) {
    return (
      <div className="container-page flex min-h-[60vh] flex-col items-center justify-center gap-6 text-center">
        <h1 className="text-h1">Кошик порожній</h1>
        <ButtonLink href={routes.sets} arrow>
          До наборів
        </ButtonLink>
      </div>
    );
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    tokenRef.current ??= crypto.randomUUID();
    const clientToken = tokenRef.current;
    startTransition(async () => {
      const res = await placeOrder({ ...form, clientToken, giftNote: cart.giftNote ?? "", lines: cart.lines });
      setResult(res);
      if (res.ok) {
        clear();
        window.scrollTo({ top: 0 });
      }
    });
  }

  return (
    <form
      onSubmit={submit}
      noValidate
      className="container-page grid grid-cols-1 gap-10 py-10 md:py-14 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-start lg:gap-16"
    >
      <div className="flex flex-col gap-10">
        <h1 className="text-h1">Оформлення замовлення</h1>

        <Section n={1} title="Контакти">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Field label="Ім’я" name="firstName" autoComplete="given-name" placeholder="Ваше ім’я" value={form.firstName} onChange={(e) => set("firstName", e.target.value)} error={errors.firstName} required />
            <Field label="Прізвище" name="lastName" autoComplete="family-name" placeholder="Ваше прізвище" value={form.lastName} onChange={(e) => set("lastName", e.target.value)} error={errors.lastName} required />
            <Field label="Телефон" name="phone" type="tel" autoComplete="tel" placeholder="+380 …" value={form.phone} onChange={(e) => set("phone", e.target.value)} error={errors.phone} required />
            <Field label="Email" name="email" type="email" autoComplete="email" placeholder="для підтвердження замовлення" value={form.email} onChange={(e) => set("email", e.target.value)} error={errors.email} />
          </div>
        </Section>

        <Section n={2} title="Доставка">
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Спосіб доставки">
            {deliveryMethods.map((d) => (
              <Chip key={d.id} role="radio" aria-checked={form.deliveryMethod === d.id} active={form.deliveryMethod === d.id} onClick={() => set("deliveryMethod", d.id)}>
                {d.label}
              </Chip>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Field label="Місто" name="city" autoComplete="address-level2" placeholder="Почніть вводити назву" value={form.city} onChange={(e) => set("city", e.target.value)} error={errors.city} required />
            <Field
              label={form.deliveryMethod === "courier" ? "Адреса" : form.deliveryMethod === "np_locker" ? "Поштомат" : "Відділення"}
              name="address"
              placeholder={form.deliveryMethod === "courier" ? "Вулиця, будинок, квартира" : "Номер або адреса"}
              value={form.address}
              onChange={(e) => set("address", e.target.value)}
              error={errors.address}
              required
            />
          </div>
        </Section>

        <Section n={3} title="Отримувач">
          <label className="text-body flex cursor-pointer items-center gap-3">
            <input
              type="checkbox"
              checked={form.isGift}
              onChange={(e) => set("isGift", e.target.checked)}
              className="size-5 accent-ochre"
            />
            Подарунок для іншої людини — надішлю напряму їй
          </label>
          {form.isGift && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Field label="Ім’я отримувача" name="recipientName" placeholder="Кому даруєте" value={form.recipientName} onChange={(e) => set("recipientName", e.target.value)} error={errors.recipientName} />
              <Field label="Телефон отримувача" name="recipientPhone" type="tel" placeholder="+380 …" value={form.recipientPhone} onChange={(e) => set("recipientPhone", e.target.value)} error={errors.recipientPhone} />
            </div>
          )}
        </Section>

        <Section n={4} title="Оплата">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Спосіб оплати">
            {paymentMethods.map((p) => (
              <button
                key={p.id}
                type="button"
                role="radio"
                aria-checked={form.paymentMethod === p.id}
                onClick={() => set("paymentMethod", p.id)}
                className={cn(
                  "flex flex-col items-start gap-1 rounded-[16px] border-2 px-4 py-3 text-left transition-colors",
                  form.paymentMethod === p.id ? "border-border-accent bg-bg-lace" : "border-border-thin hover:border-border-strong",
                )}
              >
                <span className="text-body-medium">{p.label}</span>
                <span className="text-body-sm text-text-secondary">{p.hint}</span>
              </button>
            ))}
          </div>
          <p className="text-body-sm text-text-secondary">
            Після оформлення я зв’яжуся з вами, щоб підтвердити замовлення. Онлайн-оплата карткою з’явиться згодом.
          </p>
          <p className="text-body-sm text-text-secondary">
            Оформлюючи замовлення, ви погоджуєтеся з умовами{" "}
            <Link href={routes.offer} target="_blank" className="text-text-accent underline">
              публічної оферти
            </Link>
            .
          </p>
          <TextArea label="Коментар до замовлення" name="comment" placeholder="Побажання щодо пакування чи дати відправки" value={form.comment} onChange={(e) => set("comment", e.target.value)} />
        </Section>
      </div>

      <OrderSummary
        subtotal={subtotal}
        totalLabel="До сплати"
        top={
          <ul className="flex flex-col gap-4 border-b border-border-strong/20 pb-4">
            {lines.map((l) => (
              <li key={l.key} className="flex items-center gap-3">
                <div className="relative size-14 shrink-0 overflow-hidden rounded-[12px]">
                  <Image src={l.image} alt="" fill sizes="56px" className="object-cover" />
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="text-body-sm font-medium">{l.title}</span>
                  <span className="text-caption truncate text-text-secondary">
                    {l.line.quantity} шт · {l.details}
                  </span>
                </div>
                <span className="text-body-sm shrink-0">{l.unit === null ? "—" : formatPrice(l.unit * l.line.quantity)}</span>
              </li>
            ))}
          </ul>
        }
      >
        {result && !result.ok && (
          <p role="alert" className="text-body-sm rounded-[12px] bg-bg-page px-4 py-3 text-red-ribbon">
            {result.message}
          </p>
        )}
        <Button type="submit" arrow fullWidth disabled={pending || invalid > 0}>
          {pending ? "Оформлюю…" : "Підтвердити замовлення"}
        </Button>
        <p className="text-caption text-text-secondary">
          Натискаючи кнопку, ви погоджуєтеся на обробку контактних даних для виконання замовлення.
        </p>
      </OrderSummary>
    </form>
  );
}
