import { z } from "zod";

/**
 * Публічні змінні (потрапляють у браузер). Секрети сюди не додаємо:
 * для них буде окрема серверна схема в env.server.ts.
 */
const publicSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.url(),
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: z.string().min(1),
});

export type PublicEnv = z.infer<typeof publicSchema>;

let cached: PublicEnv | undefined;

/** Перевіряє змінні при першому зверненні й дає зрозумілу помилку, якщо чогось бракує. */
export function getPublicEnv(): PublicEnv {
  if (cached) return cached;
  const parsed = publicSchema.safeParse({
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  });
  if (!parsed.success) {
    const missing = parsed.error.issues.map((i) => i.path.join(".")).join(", ");
    throw new Error(
      `Не налаштовані змінні оточення: ${missing}. Скопіюйте .env.example у .env.local і заповніть значення.`,
    );
  }
  cached = parsed.data;
  return cached;
}
