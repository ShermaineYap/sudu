import data from "@/data/drinks.json";

export type SourceKind = "label" | "government" | "media-estimate";

export interface Source {
  label: string;
  url: string;
  value: string;
  kind: SourceKind;
}

export interface Drink {
  id: string;
  name: string;
  description: string;
  gramsLow: number;
  gramsHigh: number;
  note?: string;
  lighter: string[];
  sources: Source[];
}

export const GRAMS_PER_TSP: number = data.meta.gramsPerTeaspoon;
export const DAILY_LIMIT_GRAMS = 37.5;

export const drinks: Drink[] = data.drinks as Drink[];
export const meta = data.meta;

/** Grams to teaspoons, rounded to the nearest half teaspoon. */
export function toTeaspoons(grams: number, gramsPerTsp: number = GRAMS_PER_TSP): number {
  if (grams < 0 || !Number.isFinite(grams)) throw new Error(`invalid grams: ${grams}`);
  return Math.round((grams / gramsPerTsp) * 2) / 2;
}

/** "4 to 6 tsp", "5 tsp" or "0 tsp". */
export function formatTspRange(drink: Pick<Drink, "gramsLow" | "gramsHigh">): string {
  const lo = toTeaspoons(drink.gramsLow);
  const hi = toTeaspoons(drink.gramsHigh);
  return lo === hi ? `${fmt(lo)} tsp` : `${fmt(lo)} to ${fmt(hi)} tsp`;
}

function fmt(n: number): string {
  return Number.isInteger(n) ? String(n) : n.toFixed(1);
}

/**
 * Spoons to draw: `sure` spoons for the low end, `maybe` spoons for the gap up to the high end.
 * Half spoons round up so a 2.5 tsp drink still shows three spoons.
 */
export function spoonCounts(drink: Pick<Drink, "gramsLow" | "gramsHigh">): { sure: number; maybe: number } {
  const sure = Math.ceil(toTeaspoons(drink.gramsLow));
  const total = Math.ceil(toTeaspoons(drink.gramsHigh));
  return { sure, maybe: Math.max(0, total - sure) };
}

/** Drinks sorted from most to least sugar (by the high end, then low end). */
export function sortedBySugar(list: Drink[] = drinks): Drink[] {
  return [...list].sort((a, b) => b.gramsHigh - a.gramsHigh || b.gramsLow - a.gramsLow);
}
