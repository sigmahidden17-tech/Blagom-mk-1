import { getPublicEnv } from "@/lib/env";

/** Перевіряє, що Supabase відповідає з ключами з .env.local. */
export async function SupabaseStatus() {
  let ok = false;
  let detail = "";
  try {
    const env = getPublicEnv();
    const res = await fetch(`${env.NEXT_PUBLIC_SUPABASE_URL}/auth/v1/health`, {
      headers: { apikey: env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY },
      cache: "no-store",
    });
    ok = res.ok;
    detail = ok ? env.NEXT_PUBLIC_SUPABASE_URL : `HTTP ${res.status}`;
  } catch (error) {
    detail = error instanceof Error ? error.message : String(error);
  }

  return (
    <p className="text-body-sm">
      <span
        aria-hidden
        className={`mr-2 inline-block size-2.5 rounded-full ${ok ? "bg-fir" : "bg-red-ribbon"}`}
      />
      Supabase: {ok ? "підключено" : "немає зʼєднання"}
      <span className="ml-2 text-text-secondary">{detail}</span>
    </p>
  );
}
