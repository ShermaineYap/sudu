import { describe, expect, it } from "vitest";
import { classify, summarise, toCsv, type Entry } from "./testlog";

const e = (guess: number, lowTsp = 4, highTsp = 6, intent?: Entry["intent"]): Entry => ({
  t: "2026-12-07T12:00:00Z",
  drink: "teh-tarik",
  guess,
  lowTsp,
  highTsp,
  intent,
});

describe("classify", () => {
  it("puts guesses below, inside or above the range", () => {
    expect(classify(e(2))).toBe("under");
    expect(classify(e(4))).toBe("inside");
    expect(classify(e(6))).toBe("inside");
    expect(classify(e(7))).toBe("over");
  });
});

describe("summarise", () => {
  it("handles an empty log", () => {
    expect(summarise([]).n).toBe(0);
    expect(summarise([]).meanGap).toBeNull();
  });
  it("computes gap against the midpoint and shares", () => {
    const s = summarise([e(2, 4, 6, "yes"), e(5, 4, 6, "no"), e(8)]);
    expect(s.n).toBe(3);
    expect(s.meanGap).toBe(0); // (-3 + 0 + 3) / 3
    expect(s.underPct).toBe(33.3);
    expect(s.insidePct).toBe(33.3);
    expect(s.overPct).toBe(33.3);
    expect(s.intentAnswered).toBe(2);
    expect(s.intentYesPct).toBe(50);
  });
});

describe("toCsv", () => {
  it("writes a header and one row per entry", () => {
    const csv = toCsv([e(2, 4, 6, "maybe")]);
    expect(csv.split("\n")[0]).toBe("time,drink,guess_tsp,low_tsp,high_tsp,result,would_try_lighter");
    expect(csv).toContain("teh-tarik,2,4,6,under,maybe");
  });
});
