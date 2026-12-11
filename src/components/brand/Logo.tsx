import Image from "next/image";

type LogoVariant = "full" | "horizontal" | "sun";
type LogoColor = "ochre" | "cream" | "wood";

/** Розміри з компонента «Логотип» у Figma (Blagom.Shop 2, 5:174). */
const SIZES: Record<LogoVariant, { width: number; height: number }> = {
  full: { width: 160, height: 198 },
  horizontal: { width: 196, height: 39 },
  sun: { width: 64, height: 52 },
};

/** Мінімальна ширина з брендбука: повний 160, без підпису 90, знак 40. */
const MIN_WIDTH: Record<LogoVariant, number> = {
  full: 160,
  horizontal: 90,
  sun: 40,
};

type LogoProps = {
  variant?: LogoVariant;
  /** Охра на крафті має слабкий контраст: на крафті беріть wood або cream. */
  color?: LogoColor;
  /** Бажана ширина в px; не менша за мінімум із брендбука. */
  width?: number;
  className?: string;
  priority?: boolean;
};

/**
 * Логотип Blagom. Слово «blagom» показуємо тільки цим компонентом,
 * ніколи не набираємо текстом.
 */
export function Logo({
  variant = "horizontal",
  color = "ochre",
  width,
  className,
  priority,
}: LogoProps) {
  const base = SIZES[variant];
  const w = Math.max(width ?? base.width, MIN_WIDTH[variant]);
  const h = Math.round((w * base.height) / base.width);

  return (
    <Image
      src={`/brand/logo-${variant}-${color}.svg`}
      alt="Blagom"
      width={w}
      height={h}
      className={className}
      priority={priority}
      unoptimized
    />
  );
}
