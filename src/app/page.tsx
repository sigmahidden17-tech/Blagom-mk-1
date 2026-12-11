import Link from "next/link";
import { Logo } from "@/components/brand/Logo";

/** Тимчасова головна: справжню зверстаємо на етапі 3. */
export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-8 px-5 py-24 text-center">
      <Logo variant="full" color="ochre" priority />
      <p className="text-script text-text-accent">with love and warmth</p>
      <p className="text-lead max-w-md text-text-secondary">
        Сайт у розробці. Поки можна подивитися стайлгайд з кольорами, шрифтами й логотипами.
      </p>
      <Link
        href="/styleguide"
        className="text-button rounded-full bg-bg-wood px-8 py-4 text-text-on-dark transition-colors hover:bg-bg-accent-hover"
      >
        Відкрити стайлгайд
      </Link>
    </main>
  );
}
