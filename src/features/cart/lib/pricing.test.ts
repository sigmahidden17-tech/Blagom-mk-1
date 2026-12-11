import { describe, expect, it } from "vitest";
import { cartTotals, unitPrice, WOOD_PACKAGING_SURCHARGE, type PriceBook } from "./pricing";

const book: PriceBook = new Map([
  ["set", { kind: "set", price: 125000 }],
  ["box", { kind: "box_base", price: 15000 }],
  ["i1", { kind: "box_item", price: 35000 }],
  ["i2", { kind: "box_item", price: 15000 }],
  ["i3", { kind: "box_item", price: 20000 }],
]);

describe("ціни", () => {
  it("рахує набір і доплату за скриньку", () => {
    expect(unitPrice({ kind: "product", productId: "set", packaging: "kraft", quantity: 1 }, book)).toBe(125000);
    expect(unitPrice({ kind: "product", productId: "set", packaging: "wood", quantity: 1 }, book)).toBe(
      125000 + WOOD_PACKAGING_SURCHARGE,
    );
  });

  it("рахує бокс як коробочку плюс наповнення", () => {
    expect(unitPrice({ kind: "box", boxId: "box", itemIds: ["i1", "i2", "i3"], quantity: 1 }, book)).toBe(85000);
  });

  it("не приймає бокс із менш ніж трьома позиціями, дублями чи чужими товарами", () => {
    expect(unitPrice({ kind: "box", boxId: "box", itemIds: ["i1", "i2"], quantity: 1 }, book)).toBeNull();
    expect(unitPrice({ kind: "box", boxId: "box", itemIds: ["i1", "i1", "i2"], quantity: 1 }, book)).toBeNull();
    expect(unitPrice({ kind: "box", boxId: "box", itemIds: ["i1", "i2", "set"], quantity: 1 }, book)).toBeNull();
    expect(unitPrice({ kind: "product", productId: "i1", packaging: "kraft", quantity: 1 }, book)).toBeNull();
  });

  it("сумує кошик і рахує недійсні рядки", () => {
    const totals = cartTotals(
      [
        { kind: "product", productId: "set", packaging: "kraft", quantity: 2 },
        { kind: "product", productId: "missing", packaging: "kraft", quantity: 1 },
      ],
      book,
    );
    expect(totals).toEqual({ subtotal: 250000, invalid: 1 });
  });
});
