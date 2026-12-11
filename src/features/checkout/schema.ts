import { z } from "zod";
import { CARD_TEXT_MAX, MAX_QUANTITY, packagings } from "@/features/cart/lib/cart";
import { MAX_BOX_ITEMS, MIN_BOX_ITEMS } from "@/features/cart/lib/pricing";

export const deliveryMethods = [
  { id: "np_branch", label: "Нова пошта · відділення" },
  { id: "np_locker", label: "Поштомат" },
  { id: "courier", label: "Кур’єр" },
] as const;

/** Онлайн-оплату підключимо після запуску. Поки — дві ручні опції. */
export const paymentMethods = [
  { id: "cod", label: "Накладений платіж", hint: "Оплата при отриманні на пошті" },
  { id: "invoice", label: "За реквізитами", hint: "Надішлю реквізити після підтвердження" },
] as const;

const phone = z
  .string()
  .trim()
  .regex(/^\+?[\d\s()-]{10,20}$/, "Вкажіть телефон, наприклад +380 50 123 45 67");
const optionalText = (max: number) => z.string().trim().max(max).optional().or(z.literal(""));

const lineSchema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("product"),
    productId: z.string().min(1).max(80),
    packaging: z.enum(packagings),
    cardText: optionalText(CARD_TEXT_MAX),
    quantity: z.number().int().min(1).max(MAX_QUANTITY),
  }),
  z.object({
    kind: z.literal("box"),
    boxId: z.string().min(1).max(80),
    itemIds: z.array(z.string().min(1).max(80)).min(MIN_BOX_ITEMS).max(MAX_BOX_ITEMS),
    cardText: optionalText(CARD_TEXT_MAX),
    quantity: z.number().int().min(1).max(MAX_QUANTITY),
  }),
]);

export const orderSchema = z
  .object({
    clientToken: z.uuid(),
    firstName: z.string().trim().min(1, "Вкажіть ім’я").max(100),
    lastName: z.string().trim().min(1, "Вкажіть прізвище").max(100),
    phone,
    email: z.email("Перевірте email").max(200).optional().or(z.literal("")),
    deliveryMethod: z.enum(["np_branch", "np_locker", "courier"]),
    city: z.string().trim().min(2, "Вкажіть місто").max(120),
    address: z.string().trim().min(1, "Вкажіть відділення або адресу").max(300),
    isGift: z.boolean(),
    recipientName: optionalText(100),
    recipientPhone: z.string().trim().max(30).optional().or(z.literal("")),
    paymentMethod: z.enum(["cod", "invoice"]),
    comment: optionalText(1000),
    giftNote: optionalText(CARD_TEXT_MAX),
    lines: z.array(lineSchema).min(1, "Кошик порожній").max(50),
  })
  .superRefine((v, ctx) => {
    if (!v.isGift) return;
    if (!v.recipientName) ctx.addIssue({ code: "custom", path: ["recipientName"], message: "Вкажіть ім’я отримувача" });
    if (!v.recipientPhone || !phone.safeParse(v.recipientPhone).success) {
      ctx.addIssue({ code: "custom", path: ["recipientPhone"], message: "Вкажіть телефон отримувача" });
    }
  });

export type OrderInput = z.input<typeof orderSchema>;
export type OrderData = z.output<typeof orderSchema>;

export type PlaceOrderResult =
  | { ok: true; number: string; subtotal: number; saved: boolean }
  | { ok: false; message: string; fieldErrors?: Record<string, string> };
