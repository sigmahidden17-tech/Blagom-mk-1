import { Logo } from "@/components/brand/Logo";

export function Quote() {
  return (
    <section className="container-page flex flex-col items-center gap-8 py-16 text-center md:py-24 lg:py-[120px]">
      <Logo variant="sun" color="ochre" width={56} />
      <blockquote className="text-quote max-w-[880px] text-balance">
        «Хотілося створити подарунок, який не про речі. А про відчуття — тихі, глибокі, теплі. Про тепло рук,
        які створювали кожен предмет всередині вручну, з великою ніжністю»
      </blockquote>
      <p className="text-script-sm text-text-accent">з любов’ю і теплом, Blagom</p>
    </section>
  );
}
