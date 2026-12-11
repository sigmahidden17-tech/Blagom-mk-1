/**
 * Гроші зберігаємо цілими копійками (integer), без float.
 * 1 870 грн = 187000 копійок.
 */
export type Kopecks = number;

export function toKopecks(uah: number): Kopecks {
  return Math.round(uah * 100);
}

const formatter = new Intl.NumberFormat("uk-UA", {
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});

/** 187000 → «1 870 грн» (як у постах бренду). */
export function formatPrice(amount: Kopecks): string {
  if (!Number.isInteger(amount)) {
    throw new Error(`Сума має бути цілою кількістю копійок, отримано ${amount}`);
  }
  // Intl ставить нерозривний пробіл (U+00A0) між тисячами — це і потрібно.
  return `${formatter.format(amount / 100)} грн`;
}
