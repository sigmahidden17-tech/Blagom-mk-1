import type { Metadata } from "next";
import { getCartCatalog } from "@/features/catalog/server/repository";
import { CheckoutForm } from "@/features/checkout/components/CheckoutForm";

export const metadata: Metadata = { title: "Оформлення замовлення", robots: { index: false } };

export default async function CheckoutPage() {
  const catalog = await getCartCatalog();
  return <CheckoutForm catalog={catalog} />;
}
