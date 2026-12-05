/** On-device test log: each tester's guess vs the published range. Pure functions, no storage. */

export type Intent = "yes" | "maybe" | "no";

export interface Entry {
  t: string; // ISO time
  drink: string; // drink id
  guess: number; // teaspoons
  lowTsp: number;
  highTsp: number;
  intent?: Intent;
}

export interface Summary {
  n: number;
  meanGap: number | null; // guess minus range midpoint, teaspoons
  underPct: number | null; // % whose guess was below the low end
  insidePct: number | null; // % whose guess fell inside the range
  overPct: number | null;
  intentYesPct: number | null; // of those who answered
  intentAnswered: number;
}

const round1 = (x: number) => Math.round(x * 10) / 10;

export function classify(e: Entry): "under" | "inside" | "over" {
  if (e.guess < e.lowTsp) return "under";
  if (e.guess > e.highTsp) return "over";
  return "inside";
}

export function summarise(entries: Entry[]): Summary {
  const n = entries.length;
  const answered = entries.filter((e) => e.intent);
  if (n === 0) {
    return { n, meanGap: null, underPct: null, insidePct: null, overPct: null, intentYesPct: null, intentAnswered: 0 };
  }
  const gaps = entries.map((e) => e.guess - (e.lowTsp + e.highTsp) / 2);
  const pct = (k: string) => round1((100 * entries.filter((e) => classify(e) === k).length) / n);
  return {
    n,
    meanGap: round1(gaps.reduce((a, b) => a + b, 0) / n),
    underPct: pct("under"),
    insidePct: pct("inside"),
    overPct: pct("over"),
    intentYesPct: answered.length ? round1((100 * answered.filter((e) => e.intent === "yes").length) / answered.length) : null,
    intentAnswered: answered.length,
  };
}

export function toCsv(entries: Entry[]): string {
  const head = "time,drink,guess_tsp,low_tsp,high_tsp,result,would_try_lighter";
  const rows = entries.map((e) => [e.t, e.drink, e.guess, e.lowTsp, e.highTsp, classify(e), e.intent ?? ""].join(","));
  return [head, ...rows].join("\n") + "\n";
}

export const STORAGE_KEY = "sudu-test-log-v1";

export function load(): Entry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function save(entries: Entry[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    /* storage unavailable: the test log is a convenience, not required */
  }
}
