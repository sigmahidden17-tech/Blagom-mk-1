import { AnnounceBar } from "@/components/layout/AnnounceBar";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="text-button sr-only z-50 rounded-full bg-bg-wood px-6 py-3 text-text-on-dark focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        До змісту
      </a>
      <AnnounceBar />
      <Header />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
    </>
  );
}
