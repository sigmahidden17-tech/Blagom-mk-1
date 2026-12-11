import { z } from "zod";

export const corporateSchema = z.object({
  name: z.string().trim().min(1, "Як до вас звертатися?").max(100),
  company: z.string().trim().max(200).optional().or(z.literal("")),
  contact: z.string().trim().min(3, "Вкажіть телефон або Telegram").max(100),
  email: z.email("Перевірте email").max(200).optional().or(z.literal("")),
  quantity: z
    .string()
    .trim()
    .regex(/^\d{0,6}$/, "Вкажіть число")
    .optional(),
  budget: z.string().trim().max(100).optional(),
  notes: z.string().trim().max(2000).optional(),
});

export type CorporateState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Record<string, string>;
};
