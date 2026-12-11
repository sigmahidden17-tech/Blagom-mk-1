"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Icon } from "@/components/ui/Icon";
import { Sparkle } from "@/components/ui/Sparkle";
import { useCart } from "@/features/cart/components/CartProvider";
import { CARD_TEXT_MAX } from "@/features/cart/lib/cart";
import { MAX_BOX_ITEMS, MIN_BOX_ITEMS } from "@/features/cart/lib/pricing";
import type { BoxGroup, ProductCardData } from "@/features/catalog/schema";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/money";
import { routes } from "@/lib/routes";

export const builderSteps = [
  { n: 1, title: "Коробочка", hint: "Крафтова коробочка або дерев’яна скринька" },
  { n: 2, title: "Наповнення", hint: `Обирайте від ${MIN_BOX_ITEMS} позицій` },
  { n: 3, title: "Листівка", hint: "Напишу ваш текст від руки на крафтовій листівці" },
  { n: 4, title: "Перевірка", hint: "Подивіться бокс цілком перед оформленням" },
] as const;

type Step = (typeof builderSteps)[number]["n"];

const groups: { id: BoxGroup | "all"; label: string }[] = [
  { id: "all", label: "Усе" },
  { id: "candles", label: "Свічки" },
  { id: "treats", label: "Чай і смаколики" },
  { id: "mugs", label: "Горнятка" },
  { id: "cozy", label: "Затишок" },
  { id: "jewelry", label: "Прикраси" },
];

export function Stepper({ current }: { current: Step }) {
  return (
    <ol className="flex w-full max-w-[720px] items-center gap-2 md:gap-3">
      {builderSteps.map((s, i) => {
        const done = s.n < current;
        const active = s.n === current;
        return (
          <li key={s.n} className="flex flex-1 items-center gap-2 last:flex-none md:gap-3">
            <span className="flex items-center gap-2">
              <span
                className={cn(
                  "text-body-sm flex size-8 shrink-0 items-center justify-center rounded-full border",
                  done && "border-bg-page bg-bg-page text-text-primary",
                  active && "border-bg-accent bg-bg-accent text-text-on-dark",
                  !done && !active && "border-border-on-dark text-text-on-dark/80",
                )}
                aria-current={active ? "step" : undefined}
              >
                {done ? <Icon name="check" size={16} /> : s.n}
              </span>
              <span className={cn("text-body-sm hidden md:inline", active || done ? "text-text-on-dark" : "text-text-on-dark/70")}>
                {s.title}
              </span>
            </span>
            {i < builderSteps.length - 1 && <span aria-hidden className="h-px flex-1 bg-border-on-dark" />}
          </li>
        );
      })}
    </ol>
  );
}

function BuilderHero({ children }: { children: React.ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-bg-wood text-text-on-dark">
      <Image src="/photos/p10.webp" alt="" fill priority sizes="100vw" className="-z-20 object-cover opacity-40" />
      <div className="absolute inset-0 -z-10 bg-cocoa-deep/60" />
      <div className="container-page flex flex-col items-center gap-4 py-12 text-center md:py-16">
        <p className="text-script-sm inline-flex items-center gap-1.5 text-text-honey">
          крок за кроком <Sparkle size={14} />
        </p>
        <h1 className="text-h1">Зберіть свій бокс</h1>
        <p className="text-body max-w-[560px] opacity-85">
          Оберіть коробочку, покладіть усе, що любить людина, і додайте листівку. Я зберу й запакую вручну.
        </p>
        <div className="mt-4 flex w-full justify-center">{children}</div>
      </div>
    </section>
  );
}

export function BoxBuilder({ bases, items }: { bases: ProductCardData[]; items: ProductCardData[] }) {
  const { add } = useCart();
  const [step, setStep] = useState<Step>(1);
  const [boxId, setBoxId] = useState(bases[0]?.id ?? "");
  const [selected, setSelected] = useState<string[]>([]);
  const [group, setGroup] = useState<BoxGroup | "all">("all");
  const [cardText, setCardText] = useState("");
  const [added, setAdded] = useState(false);

  const box = bases.find((b) => b.id === boxId);
  const chosen = items.filter((i) => selected.includes(i.id));
  const total = (box?.price ?? 0) + chosen.reduce((s, i) => s + i.price, 0);
  const enough = selected.length >= MIN_BOX_ITEMS;
  const canOpen = (n: Step) => n === 1 || (n === 2 && !!box) || (n >= 3 && !!box && enough);

  function toggle(id: string) {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length >= MAX_BOX_ITEMS ? prev : [...prev, id],
    );
  }

  function next() {
    if (step < 4) setStep((step + 1) as Step);
    else {
      add({ kind: "box", boxId, itemIds: selected, cardText: cardText.trim() || undefined, quantity: 1 });
      setAdded(true);
    }
  }

  const nextLabel =
    step === 1 ? "Далі: наповнення" : step === 2 ? "Далі: листівка" : step === 3 ? "Далі: перевірка" : "Додати в кошик";

  if (added) {
    return (
      <>
      <BuilderHero>
        <Stepper current={5 as Step} />
      </BuilderHero>
      <div className="container-page flex flex-col items-center gap-6 py-20 text-center">
        <span className="flex size-16 items-center justify-center rounded-full bg-bg-cream text-text-accent">
          <Icon name="gift" size={32} />
        </span>
        <h2 className="text-h2">Бокс у кошику ✦</h2>
        <p className="text-body max-w-[480px] text-text-secondary">
          Я зберу його вручну й запакую так, як ви уявляли. Можна оформити замовлення або зібрати ще один.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={routes.cart} arrow>
            Перейти в кошик
          </ButtonLink>
          <Button
            variant="outline"
            onClick={() => {
              setAdded(false);
              setSelected([]);
              setCardText("");
              setStep(1);
            }}
          >
            Зібрати ще один
          </Button>
        </div>
      </div>
      </>
    );
  }

  return (
    <>
      <BuilderHero>
        <Stepper current={step} />
      </BuilderHero>
      <div className="container-page grid grid-cols-1 gap-8 py-10 md:py-14 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start lg:gap-10">
        <div className="flex flex-col gap-4">
          {builderSteps.map((s) => {
            if (s.n === step) {
              return (
                <section key={s.n} aria-labelledby={`step-${s.n}`} className="flex flex-col gap-6 rounded-[28px] bg-bg-lace p-5 md:p-8">
                  <div className="flex flex-col gap-2">
                    <p className="text-label text-text-accent">
                      Крок {s.n} / 4 · {s.title}
                    </p>
                    <h2 id={`step-${s.n}`} className="text-h2">
                      {s.n === 1 && "Оберіть коробочку"}
                      {s.n === 2 && "Що покладемо всередину?"}
                      {s.n === 3 && "Що написати в листівці?"}
                      {s.n === 4 && "Перевірте свій бокс"}
                    </h2>
                    <p className="text-body-sm text-text-secondary">
                      {s.n === 1 && "Подарункове пакування й листівка вже в ціні"}
                      {s.n === 2 && `Обирайте від ${MIN_BOX_ITEMS} позицій. Я підкажу, що гарно поєднується`}
                      {s.n === 3 && "Напишу ваш текст від руки. Можна залишити поле порожнім"}
                      {s.n === 4 && "Якщо все гаразд, додайте бокс у кошик"}
                    </p>
                  </div>

                  {s.n === 1 && (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {bases.map((b) => (
                        <label
                          key={b.id}
                          className={cn(
                            "flex cursor-pointer items-center gap-4 rounded-[20px] border-2 bg-bg-page p-3 transition-colors",
                            boxId === b.id ? "border-border-accent" : "border-transparent hover:border-border-thin",
                          )}
                        >
                          <input type="radio" name="box" value={b.id} checked={boxId === b.id} onChange={() => setBoxId(b.id)} className="sr-only" />
                          <span className="relative size-20 shrink-0 overflow-hidden rounded-[14px]">
                            <Image src={b.image} alt="" fill sizes="80px" className="object-cover" />
                          </span>
                          <span className="flex flex-col gap-1">
                            <span className="text-body-medium">{b.name}</span>
                            <span className="text-body-sm text-text-secondary">{b.short}</span>
                            <span className="text-body-sm text-text-accent">{formatPrice(b.price)}</span>
                          </span>
                        </label>
                      ))}
                    </div>
                  )}

                  {s.n === 2 && (
                    <>
                      <div className="scroller -mx-5 gap-2 px-5 md:mx-0 md:flex-wrap md:px-0" role="group" aria-label="Групи наповнення">
                        {groups.map((g) => (
                          <Chip key={g.id} active={group === g.id} onClick={() => setGroup(g.id)}>
                            {g.label}
                          </Chip>
                        ))}
                      </div>
                      <ul className="grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-3 md:gap-x-4">
                        {items
                          .filter((i) => group === "all" || i.boxGroup === group)
                          .map((i) => {
                            const on = selected.includes(i.id);
                            return (
                              <li key={i.id} className="flex flex-col gap-3">
                                <button
                                  type="button"
                                  onClick={() => toggle(i.id)}
                                  aria-pressed={on}
                                  aria-label={`${on ? "Прибрати" : "Додати"}: ${i.name}`}
                                  className={cn(
                                    "relative aspect-[11/10] overflow-hidden rounded-[16px] border-2 transition-colors",
                                    on ? "border-border-accent" : "border-transparent",
                                  )}
                                >
                                  <Image src={i.image} alt="" fill sizes="(min-width: 768px) 220px, 45vw" className="object-cover" />
                                  {on && (
                                    <span className="absolute top-2 right-2 flex size-7 items-center justify-center rounded-full bg-bg-accent text-text-on-dark">
                                      <Icon name="check" size={16} />
                                    </span>
                                  )}
                                </button>
                                <div className="flex items-start justify-between gap-2">
                                  <div className="flex flex-col">
                                    <span className="text-body-sm font-medium">{i.name}</span>
                                    <span className="text-body-sm text-text-accent">{formatPrice(i.price)}</span>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => toggle(i.id)}
                                    aria-hidden
                                    tabIndex={-1}
                                    className={cn(
                                      "flex size-9 shrink-0 items-center justify-center rounded-full border transition-colors",
                                      on ? "border-bg-wood bg-bg-wood text-text-on-dark" : "border-border-strong",
                                    )}
                                  >
                                    <Icon name={on ? "minus" : "plus"} size={18} />
                                  </button>
                                </div>
                              </li>
                            );
                          })}
                      </ul>
                      <p className="text-body-sm text-text-secondary" aria-live="polite">
                        Обрано {selected.length} з {MAX_BOX_ITEMS}
                        {!enough && ` · додайте ще ${MIN_BOX_ITEMS - selected.length}`}
                      </p>
                    </>
                  )}

                  {s.n === 3 && (
                    <div className="flex flex-col gap-2">
                      <label htmlFor="box-card" className="text-body-sm text-text-secondary">
                        Текст листівки
                      </label>
                      <textarea
                        id="box-card"
                        value={cardText}
                        maxLength={CARD_TEXT_MAX}
                        onChange={(e) => setCardText(e.target.value)}
                        placeholder="Наприклад: «Давай ще трохи посидимо разом» ✦"
                        className="text-body min-h-36 rounded-[14px] border border-border-thin bg-bg-surface px-[18px] py-3.5 placeholder:text-text-secondary focus:border-border-accent focus:outline-none"
                      />
                      <p className="text-caption text-text-secondary">
                        {cardText.length} / {CARD_TEXT_MAX}
                      </p>
                    </div>
                  )}

                  {s.n === 4 && (
                    <div className="flex flex-col gap-4">
                      <ul className="grid grid-cols-3 gap-3 md:grid-cols-4">
                        {[box, ...chosen].filter(Boolean).map((p) => (
                          <li key={p!.id} className="relative aspect-square overflow-hidden rounded-[14px]">
                            <Image src={p!.image} alt={p!.name} fill sizes="160px" className="object-cover" />
                          </li>
                        ))}
                      </ul>
                      <p className="text-body-sm">
                        <span className="text-text-secondary">Листівка: </span>
                        {cardText.trim() ? `«${cardText.trim()}»` : "без тексту"}
                      </p>
                    </div>
                  )}

                  <div className="flex flex-col gap-3 sm:flex-row lg:hidden">
                    <Button onClick={next} disabled={step === 2 && !enough} arrow>
                      {nextLabel}
                    </Button>
                  </div>
                </section>
              );
            }

            const done = s.n < step;
            const summary =
              s.n === 1 ? box?.name : s.n === 2 ? `${selected.length} позицій` : s.n === 3 ? cardText.trim() || "без тексту" : "";
            return (
              <button
                key={s.n}
                type="button"
                disabled={!canOpen(s.n)}
                onClick={() => setStep(s.n)}
                className="flex items-center gap-4 rounded-[20px] border border-border-thin bg-bg-page p-4 text-left transition-colors enabled:hover:border-border-strong disabled:opacity-60 md:px-6"
              >
                {done && s.n === 1 && box ? (
                  <span className="relative size-12 shrink-0 overflow-hidden rounded-[10px]">
                    <Image src={box.image} alt="" fill sizes="48px" className="object-cover" />
                  </span>
                ) : (
                  <span className="text-h3 w-8 shrink-0 text-center text-text-accent">{done ? <Icon name="check" /> : s.n}</span>
                )}
                <span className="flex min-w-0 flex-1 flex-col">
                  {done ? (
                    <>
                      <span className="text-caption text-text-secondary">
                        Крок {s.n} · {s.title}
                      </span>
                      <span className="text-h4 truncate">{summary}</span>
                    </>
                  ) : (
                    <>
                      <span className="text-h4">{s.title}</span>
                      <span className="text-caption text-text-secondary">{s.hint}</span>
                    </>
                  )}
                </span>
                {done ? (
                  <span className="text-nav text-text-accent">Змінити</span>
                ) : (
                  <Icon name="chevron-down" size={20} />
                )}
              </button>
            );
          })}
        </div>

        <aside className="flex flex-col gap-5 rounded-[28px] bg-bg-cream p-6 lg:sticky lg:top-28" aria-label="Ваш бокс">
          <h2 className="text-h3">Ваш бокс</h2>
          <div className="relative aspect-[3/2] overflow-hidden rounded-[18px]">
            <Image src={chosen.at(-1)?.image ?? box?.image ?? "/photos/p10.webp"} alt="" fill sizes="340px" className="object-cover" />
          </div>
          <ul className="text-body-sm flex flex-col gap-2">
            {box && (
              <li className="flex justify-between gap-3">
                <span>{box.name}</span>
                <span className="shrink-0 text-text-secondary">{formatPrice(box.price)}</span>
              </li>
            )}
            {chosen.map((i) => (
              <li key={i.id} className="flex justify-between gap-3">
                <span>{i.name}</span>
                <span className="shrink-0 text-text-secondary">{formatPrice(i.price)}</span>
              </li>
            ))}
            <li className="flex justify-between gap-3">
              <span>Листівка й пакування</span>
              <span className="shrink-0 text-text-secondary">у ціні</span>
            </li>
          </ul>
          <div className="flex items-baseline justify-between border-t border-border-strong/40 pt-4">
            <span className="text-h4">Разом</span>
            <span className="text-h2 text-text-accent">{formatPrice(total)}</span>
          </div>
          <Button onClick={next} disabled={step === 2 && !enough} arrow className="hidden lg:inline-flex">
            {nextLabel}
          </Button>
          <p className="text-body-sm text-text-secondary">
            Хочете, щоб я підібрала наповнення під бюджет? Напишіть у директ{" "}
            <Link href={routes.instagram} target="_blank" className="text-text-accent underline-offset-2 hover:underline">
              @blagom.box
            </Link>
          </p>
        </aside>
      </div>
    </>
  );
}
