import "server-only";
import { z } from "zod";

/**
 * Серверні змінні. Секретів тут поки немає: замовлення пишуться через
 * RPC-функції з публічним ключем, а права обмежує база (RLS + SECURITY DEFINER).
 */
const serverSchema = z.object({
  /** local: каталог і замовлення без бази, для розробки без мережі. */
  CATALOG_SOURCE: z.enum(["supabase", "local"]).default("supabase"),
});

export type ServerEnv = z.infer<typeof serverSchema>;

export function getServerEnv(): ServerEnv {
  return serverSchema.parse({ CATALOG_SOURCE: process.env.CATALOG_SOURCE || undefined });
}
