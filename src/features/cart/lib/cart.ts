/**
 * Чиста логіка кошика. На клієнті зберігаємо лише id, кількість і
 * вибрані опції. Ціни й назви підтягує сервер.
 */
export const packagings = ["kraft", "wood"] as const;
export type Packaging = (typeof packagings)[number];

export const CARD_TEXT_MAX = 300;
export const MAX_QUANTITY = 99;

export type ProductLine = {
  kind: "product";
  productId: string;
  packaging: Packaging;
  cardText?: string;
  quantity: number;
};

export type BoxLine = {
  kind: "box";
  boxId: string;
  itemIds: string[];
  cardText?: string;
  quantity: number;
};

export type CartLine = ProductLine | BoxLine;

export type Cart = { lines: CartLine[]; giftNote?: string };

export const emptyCart: Cart = { lines: [] };

/** Однакові товари з однаковими опціями зливаються в один рядок. */
export function lineKey(line: CartLine): string {
  const card = (line.cardText ?? "").trim();
  return line.kind === "product"
    ? `p:${line.productId}:${line.packaging}:${card}`
    : `b:${line.boxId}:${[...line.itemIds].sort().join(",")}:${card}`;
}

export function addLine(cart: Cart, line: CartLine): Cart {
  const key = lineKey(line);
  const existing = cart.lines.find((l) => lineKey(l) === key);
  if (existing) {
    return setQuantity(cart, key, existing.quantity + line.quantity);
  }
  const q = clampQuantity(line.quantity);
  if (q === 0) return cart;
  return { ...cart, lines: [...cart.lines, { ...line, quantity: q }] };
}

function clampQuantity(quantity: number): number {
  return Math.max(0, Math.min(MAX_QUANTITY, Math.floor(quantity)));
}

export function setQuantity(cart: Cart, key: string, quantity: number): Cart {
  const q = clampQuantity(quantity);
  if (q === 0) return removeLine(cart, key);
  return {
    ...cart,
    lines: cart.lines.map((l) => (lineKey(l) === key ? { ...l, quantity: q } : l)),
  };
}

export function removeLine(cart: Cart, key: string): Cart {
  return { ...cart, lines: cart.lines.filter((l) => lineKey(l) !== key) };
}

export function setGiftNote(cart: Cart, note: string): Cart {
  const value = note.slice(0, CARD_TEXT_MAX);
  return value.trim() ? { ...cart, giftNote: value } : { lines: cart.lines };
}

export function countItems(cart: Cart): number {
  return cart.lines.reduce((sum, l) => sum + l.quantity, 0);
}

function isLine(l: unknown): l is CartLine {
  if (!l || typeof l !== "object") return false;
  const line = l as Record<string, unknown>;
  if (!Number.isInteger(line.quantity) || (line.quantity as number) <= 0) return false;
  if (line.cardText !== undefined && typeof line.cardText !== "string") return false;
  if (line.kind === "product") {
    return typeof line.productId === "string" && packagings.includes(line.packaging as Packaging);
  }
  if (line.kind === "box") {
    return (
      typeof line.boxId === "string" &&
      Array.isArray(line.itemIds) &&
      line.itemIds.every((id) => typeof id === "string")
    );
  }
  return false;
}

/** Захист від зіпсованих або застарілих даних у localStorage. */
export function parseCart(raw: string | null): Cart {
  if (!raw) return emptyCart;
  try {
    const data = JSON.parse(raw) as { lines?: unknown; giftNote?: unknown };
    if (!Array.isArray(data?.lines)) return emptyCart;
    const lines = data.lines.filter(isLine).map((l) => ({
      ...l,
      quantity: Math.min(MAX_QUANTITY, l.quantity),
    }));
    return typeof data.giftNote === "string" && data.giftNote.trim()
      ? { lines, giftNote: data.giftNote.slice(0, CARD_TEXT_MAX) }
      : { lines };
  } catch {
    return emptyCart;
  }
}
