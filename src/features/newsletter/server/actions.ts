"use server";

import { z } from "zod";
import { getServerEnv } from "@/lib/env.server";
import { createPublicServerClient } from "@/lib/supabase/server";

export type SubscribeState = { status: "idle" | "success" | "error"; message?: string };

const schema = z.object({ email: z.email().max(200) });

export async function subscribe(_prev: SubscribeState, formData: FormData): Promise<SubscribeState> {
  const parsed = schema.safeParse({ email: String(formData.get("email") ?? "").trim() });
  if (!parsed.success) return { status: "error", message: "Перевірте email" };

  if (getServerEnv().CATALOG_SOURCE !== "local") {
    const { error } = await createPublicServerClient().rpc("subscribe_newsletter", { p_email: parsed.data.email });
    if (error) return { status: "error", message: "Не вдалося підписатися. Спробуйте ще раз" };
  }
  return { status: "success", message: "Дякую! Ви в колі Blagom ✦" };
}
