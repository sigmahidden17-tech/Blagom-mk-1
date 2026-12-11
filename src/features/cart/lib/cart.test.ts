import { describe, expect, it } from "vitest";
import {
  addLine,
  countItems,
  emptyCart,
  lineKey,
  parseCart,
  removeLine,
  setGiftNote,
  setQuantity,
  type CartLine,
} from "./cart";

const winter: CartLine = { kind: "product", productId: "winter-together", packaging: "kraft", quantity: 1 };

describe("кошик", () => {
  it("зливає однакові товари з однаковими опціями", () => {
    const cart = addLine(addLine(emptyCart, winter), { ...winter, quantity: 2 });
    expect(cart.lines).toHaveLength(1);
    expect(countItems(cart)).toBe(3);
  });

  it("різне пакування чи листівка — окремі рядки", () => {
    let cart = addLine(emptyCart, winter);
    cart = addLine(cart, { ...winter, packaging: "wood" });
    cart = addLine(cart, { ...winter, cardText: "Люблю" });
    expect(cart.lines).toHaveLength(3);
  });

  it("порядок наповнення боксу не впливає на ключ", () => {
    const a: CartLine = { kind: "box", boxId: "box-kraft", itemIds: ["a", "b", "c"], quantity: 1 };
    const b: CartLine = { ...a, itemIds: ["c", "a", "b"] };
    expect(lineKey(a)).toBe(lineKey(b));
  });

  it("обмежує кількість і видаляє рядок при нулі", () => {
    let cart = addLine(emptyCart, winter);
    cart = setQuantity(cart, lineKey(winter), 500);
    expect(cart.lines[0].quantity).toBe(99);
    cart = setQuantity(cart, lineKey(winter), 0);
    expect(cart.lines).toHaveLength(0);
    expect(removeLine(addLine(emptyCart, winter), lineKey(winter)).lines).toHaveLength(0);
  });

  it("зберігає й прибирає побажання до подарунка", () => {
    const withNote = setGiftNote(emptyCart, "З днем народження");
    expect(withNote.giftNote).toBe("З днем народження");
    expect(setGiftNote(withNote, "  ").giftNote).toBeUndefined();
  });

  it("відкидає зіпсовані дані з localStorage", () => {
    expect(parseCart("not json")).toEqual(emptyCart);
    expect(parseCart(JSON.stringify({ lines: [{ kind: "product", productId: 1 }] }))).toEqual({ lines: [] });
    expect(parseCart(JSON.stringify({ lines: [winter] })).lines).toHaveLength(1);
  });
});
