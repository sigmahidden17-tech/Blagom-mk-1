import type { Metadata } from "next";
import { BoxBuilder } from "@/features/box-builder/components/BoxBuilder";
import { getBoxOptions } from "@/features/catalog/server/repository";

export const metadata: Metadata = {
  title: "Зібрати бокс",
  description: "Зберіть свій подарунковий бокс: коробочка, наповнення й листівка від руки. Я зберу й запакую вручну.",
};

export default async function BuildBoxPage() {
  const { bases, items } = await getBoxOptions();
  return <BoxBuilder bases={bases} items={items} />;
}
