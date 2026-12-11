"use client";

import { useActionState } from "react";
import { cn } from "@/lib/cn";
import { subscribe, type SubscribeState } from "../server/actions";

const initial: SubscribeState = { status: "idle" };

/** Блок «Приєднуйтесь до кола Blagom» на бордовій картці. */
export function NewsletterForm() {
  const [state, action, pending] = useActionState(subscribe, initial);
  return (
    <section className="container-page py-12 md:py-16">
      <div className="flex flex-col gap-6 rounded-[28px] bg-bg-ribbon px-6 py-10 text-text-on-dark md:px-12 lg:flex-row lg:items-center lg:justify-between lg:px-16 lg:py-14">
        <div className="flex max-w-[560px] flex-col gap-3">
          <h2 className="text-h2">Приєднуйтесь до кола Blagom</h2>
          <p className="text-body opacity-85">
            Першими дізнавайтеся про нові набори та обмежені серії прикрас. Без спаму, лише тепло ✦
          </p>
        </div>
        <form action={action} className="flex w-full flex-col gap-2 lg:max-w-[460px]">
          <div className="flex h-14 items-center gap-2 rounded-full bg-bg-page p-1.5 pl-5">
            <label htmlFor="newsletter-email" className="sr-only">
              Ваш email
            </label>
            <input
              id="newsletter-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="Ваш email"
              className="text-body min-w-0 flex-1 bg-transparent text-text-primary placeholder:text-text-secondary focus:outline-none"
            />
            <button
              type="submit"
              disabled={pending}
              className="text-button h-full shrink-0 rounded-full bg-bg-wood px-5 text-text-on-dark transition-colors hover:bg-dark-wood disabled:opacity-60"
            >
              {pending ? "Надсилаю…" : "Підписатися"}
            </button>
          </div>
          <p
            role="status"
            className={cn("text-body-sm min-h-5 pl-5", state.status === "error" ? "text-gold-light" : "opacity-85")}
          >
            {state.message}
          </p>
        </form>
      </div>
    </section>
  );
}
