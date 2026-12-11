"use server";

import { cartTotals } from "@/features/cart/lib/pricing";
import { getPriceBook } from "@/features/catalog/server/repository";
import { getServerEnv } from "@/lib/env.server";
import { createPublicServerClient } from "@/lib/supabase/server";
import { orderSchema, type OrderData, type PlaceOrderResult } from "../schema";

function toPayload(o: OrderData) {
  return {
    client_token: o.clientToken,
    customer: { first_name: o.firstName, last_name: o.lastName, phone: o.phone, email: o.email || null },
    delivery: { method: o.deliveryMethod, city: o.city, address: o.address },
    recipient: o.isGift ? { name: o.recipientName, phone: o.recipientPhone } : null,
    payment_method: o.paymentMethod,
    comment: o.comment || null,
    gift_note: o.giftNote || null,
    lines: o.lines.map((l) =>
      l.kind === "product"
        ? { kind: "product", product_id: l.productId, packaging: l.packaging, card_text: l.cardText || null, quantity: l.quantity }
        : { kind: "box", box_id: l.boxId, item_ids: l.itemIds, card_text: l.cardText || null, quantity: l.quantity },
    ),
  };
}

/**
 * Оформлення замовлення. Сума з браузера не приймається: ціни рахує
 * база (create_order), а повтор із тим самим clientToken не створює дубль.
 */
export async function placeOrder(input: unknown): Promise<PlaceOrderResult> {
  const parsed = orderSchema.safeParse(input);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      fieldErrors[key] ??= issue.message;
    }
    return { ok: false, message: "Перевірте, будь ласка, виділені поля", fieldErrors };
  }
  const order = parsed.data;

  if (getServerEnv().CATALOG_SOURCE === "local") {
    // Режим без бази: рахуємо суму тим самим правилом, але нічого не зберігаємо.
    const { subtotal, invalid } = cartTotals(order.lines, await getPriceBook());
    if (invalid > 0) return { ok: false, message: "Деяких товарів уже немає. Оновіть кошик" };
    return { ok: true, number: `DEMO-${order.clientToken.slice(0, 4).toUpperCase()}`, subtotal, saved: false };
  }

  const { data, error } = await createPublicServerClient().rpc("create_order", { payload: toPayload(order) });
  if (error) {
    console.error("create_order failed", error.code, error.message);
    const stale = error.code === "22023" && /unknown|box/.test(error.message);
    return {
      ok: false,
      message: stale
        ? "Деяких товарів уже немає або бокс зібраний не повністю. Оновіть кошик"
        : "Не вдалося оформити замовлення. Спробуйте ще раз або напишіть у директ @blagom.box",
    };
  }
  const result = data as { number: number; subtotal: number };
  return { ok: true, number: String(result.number), subtotal: result.subtotal, saved: true };
}
