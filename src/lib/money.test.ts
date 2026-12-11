import { describe, expect, it } from "vitest";
import { formatPrice, toKopecks } from "./money";

describe("money", () => {
  it("переводить гривні в копійки без похибок float", () => {
    expect(toKopecks(19.99)).toBe(1999);
    expect(toKopecks(1870)).toBe(187000);
  });

  it("форматує ціну як у постах бренду", () => {
    expect(formatPrice(187000)).toBe("1 870 грн");
    expect(formatPrice(35000)).toBe("350 грн");
    expect(formatPrice(1999)).toBe("19,99 грн");
  });

  it("не приймає дробові копійки", () => {
    expect(() => formatPrice(10.5)).toThrow();
  });
});
