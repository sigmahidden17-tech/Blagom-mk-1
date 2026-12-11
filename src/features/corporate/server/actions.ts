"use server";

import { getServerEnv } from "@/lib/env.server";
import { createPublicServerClient } from "@/lib/supabase/server";
import { corporateSchema, type CorporateState } from "../schema";

export async function submitCorporateRequest(_prev: CorporateState, formData: FormData): Promise<CorporateState> {
  const raw = Object.fromEntries(
    ["name", "company", "contact", "email", "quantity", "budget", "notes"].map((k) => [k, String(formData.get(k) ?? "")]),
  );
  const parsed = corporateSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const i of parsed.error.issues) fieldErrors[String(i.path[0])] ??= i.message;
    return { status: "error", message: "Перевірте, будь ласка, виділені поля", fieldErrors };
  }
  if (getServerEnv().CATALOG_SOURCE !== "local") {
    const { error } = await createPublicServerClient().rpc("submit_corporate_request", { payload: parsed.data });
    if (error) {
      console.error("submit_corporate_request failed", error.code, error.message);
      return { status: "error", message: "Не вдалося надіслати заявку. Напишіть, будь ласка, у директ @blagom.box" };
    }
  }
  return { status: "success", message: "Дякую! Я напишу вам протягом дня й надішлю презентацію ✦" };
}
