import { describe, expect, it } from "vitest";
import { drinks, formatTspRange, sortedBySugar, spoonCounts, toTeaspoons } from "./sugar";

describe("toTeaspoons", () => {
  it("converts at 5 g per teaspoon, rounded to the nearest half", () => {
    expect(toTeaspoons(0)).toBe(0);
    expect(toTeaspoons(26)).toBe(5);
    expect(toTeaspoons(27.5)).toBe(5.5);
    expect(toTeaspoons(46)).toBe(9);
  });
  it("rejects negative and non-finite input", () => {
    expect(() => toTeaspoons(-1)).toThrow();
    expect(() => toTeaspoons(Number.NaN)).toThrow();
  });
});

describe("formatTspRange", () => {
  it("shows a range or a single value", () => {
    expect(formatTspRange({ gramsLow: 20, gramsHigh: 30 })).toBe("4 to 6 tsp");
    expect(formatTspRange({ gramsLow: 0, gramsHigh: 0 })).toBe("0 tsp");
    expect(formatTspRange({ gramsLow: 14, gramsHigh: 18 })).toBe("3 to 3.5 tsp");
  });
});

describe("spoonCounts", () => {
  it("splits sure and maybe spoons", () => {
    expect(spoonCounts({ gramsLow: 20, gramsHigh: 30 })).toEqual({ sure: 4, maybe: 2 });
    expect(spoonCounts({ gramsLow: 0, gramsHigh: 0 })).toEqual({ sure: 0, maybe: 0 });
    expect(spoonCounts({ gramsLow: 14, gramsHigh: 18 })).toEqual({ sure: 3, maybe: 1 });
  });
});

describe("dataset", () => {
  it("has unique ids", () => {
    const ids = drinks.map((d) => d.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it.each(drinks.map((d) => [d.id, d] as const))("%s has a valid range and at least two sources", (_id, d) => {
    expect(d.gramsLow).toBeGreaterThanOrEqual(0);
    expect(d.gramsHigh).toBeGreaterThanOrEqual(d.gramsLow);
    expect(d.sources.length).toBeGreaterThanOrEqual(2);
    for (const s of d.sources) expect(s.url).toMatch(/^https:\/\//);
  });
  it("sorts sweetest first", () => {
    const sorted = sortedBySugar();
    expect(sorted[0].id).toBe("milo-dinosaur");
    expect(sorted.at(-1)!.gramsHigh).toBe(0);
  });
});
