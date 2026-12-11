import "server-only";
import { createClient } from "@supabase/supabase-js";
import { getPublicEnv } from "@/lib/env";
import type { Database } from "./database.types";

/**
 * Клієнт Supabase для серверного коду з публічним ключем.
 * Доступ обмежує RLS: анонім читає каталог і створює замовлення.
 * Кабінету покупця немає, тож cookie-сесії поки не потрібні.
 */
export function createPublicServerClient() {
  const env = getPublicEnv();
  return createClient<Database>(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    { auth: { persistSession: false, autoRefreshToken: false } },
  );
}
