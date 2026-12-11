import type { Metadata } from "next";
import { Caveat, Lora, Manrope } from "next/font/google";
import { CartProvider } from "@/features/cart/components/CartProvider";
import "./globals.css";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin", "cyrillic"],
  weight: ["400"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "Blagom — подарункові бокси ручного збирання",
    template: "%s · Blagom",
  },
  description:
    "Подарунки, створені з любов’ю: зберіть свій бокс або оберіть готовий набір. Крафтова коробочка, стрічка й листівка від руки. Відправка в день замовлення.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="uk"
      className={`${lora.variable} ${manrope.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-bg-page text-text-primary">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
