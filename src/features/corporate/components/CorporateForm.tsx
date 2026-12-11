"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/Button";
import { Field, TextArea } from "@/components/ui/Field";
import type { CorporateState } from "../schema";
import { submitCorporateRequest } from "../server/actions";

const initial: CorporateState = { status: "idle" };

export function CorporateForm() {
  const [state, action, pending] = useActionState(submitCorporateRequest, initial);
  const e = state.fieldErrors ?? {};

  if (state.status === "success") {
    return (
      <div role="status" className="flex flex-col items-start gap-3 rounded-[28px] bg-bg-cream p-8">
        <h3 className="text-h3">Заявку отримано</h3>
        <p className="text-body text-text-secondary">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={action} noValidate className="grid grid-cols-1 gap-4 rounded-[28px] bg-bg-cream p-6 md:grid-cols-2 md:p-8">
      <Field label="Ім’я" name="name" autoComplete="name" placeholder="Як до вас звертатися" error={e.name} required />
      <Field label="Компанія" name="company" autoComplete="organization" placeholder="Назва компанії" error={e.company} />
      <Field label="Телефон або Telegram" name="contact" placeholder="+380 …" error={e.contact} required />
      <Field label="Email" name="email" type="email" autoComplete="email" placeholder="name@company.ua" error={e.email} />
      <Field label="Кількість наборів" name="quantity" inputMode="numeric" placeholder="Наприклад, 25" error={e.quantity} />
      <Field label="Бюджет на один набір" name="budget" placeholder="Наприклад, 1 000–1 500 грн" error={e.budget} />
      <TextArea label="Що для вас важливо" name="notes" placeholder="Брендування, листівки, дата доставки…" className="md:col-span-2" />
      {state.status === "error" && (
        <p role="alert" className="text-body-sm text-red-ribbon md:col-span-2">
          {state.message}
        </p>
      )}
      <Button type="submit" variant="dark" arrow fullWidth disabled={pending} className="md:col-span-2">
        {pending ? "Надсилаю…" : "Надіслати заявку"}
      </Button>
    </form>
  );
}
