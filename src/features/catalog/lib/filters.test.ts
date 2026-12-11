import { describe, expect, it } from "vitest";
import { seedProducts } from "../data/seed";
import { toCardData } from "../schema";
import { filterProducts } from "./filters";

const sets = seedProducts.filter((p) => p.kind === "set").map(toCardData);

describe("фільтри каталогу", () => {
  it("«Усі» повертає всі набори в порядку популярності", () => {
    expect(filterProducts(sets, {})).toHaveLength(12);
    expect(filterProducts(sets, {})[0].id).toBe("rizdvianyi-nabir");
  });

  it("фільтрує за тегом і ціною", () => {
    expect(filterProducts(sets, { filter: "couple" }).map((p) => p.id)).toEqual(["winter-together", "mulled-wine"]);
    expect(filterProducts(sets, { filter: "under-1000" }).every((p) => p.price <= 100000)).toBe(true);
  });

  it("шукає без урахування регістру й апострофа", () => {
    expect(filterProducts(sets, { query: "ШКАРПЕТКИ" }).length).toBeGreaterThan(0);
    expect(filterProducts(sets, { query: "трав'яний" })).toHaveLength(0);
  });

  it("сортує за ціною", () => {
    const asc = filterProducts(sets, { sort: "price-asc" });
    expect(asc[0].price).toBeLessThanOrEqual(asc[asc.length - 1].price);
  });
});
