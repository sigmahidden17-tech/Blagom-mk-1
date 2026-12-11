import type { Metadata } from "next";
import { CartView } from "@/features/cart/components/CartView";
import { getCartCatalog } from "@/features/catalog/server/repository";

export const metadata: Metadata = { title: "Кошик", robots: { index: false } };

const UPSELLS = ["pidviska-hrybochok", "para-horlyts", "taiemnyi-santa"];

export default async function CartPage() {
  const catalog = await getCartCatalog();
  return <CartView catalog={catalog} upsellIds={UPSELLS} />;
}
