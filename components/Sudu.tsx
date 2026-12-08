"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Glass } from "./Glass";
import { DAILY_LIMIT_GRAMS, drinks, meta, toTeaspoons, type Drink } from "@/lib/sugar";
import { classify, load, save, type Entry, type Intent } from "@/lib/testlog";

const LIMIT_TSP = toTeaspoons(DAILY_LIMIT_GRAMS);
const MAX_GUESS = 12;

const KIND_LABEL = { label: "nutrition label", government: "government", "media-estimate": "media estimate" } as const;

/** Drinks people actually order as their "usual" (the no-sugar ones are answers, not questions). */
const MENU = drinks.filter((d) => d.gramsHigh > 0);

const norm = (s: string) => s.toLowerCase().replace(/\bais\b/g, "").replace(/\s+/g, " ").trim();

/** A lighter phrase plus its estimate, when the dataset has that exact drink. */
function lighterOptions(d: Drink) {
  return d.lighter.map((phrase) => {
    const match = drinks.find((x) => norm(x.name) === norm(phrase));
    return { phrase, match };
  });
}

function fmt(n: number) {
  return Number.isInteger(n) ? String(n) : n.toFixed(1);
}

function rangeText(lo: number, hi: number) {
  return lo === hi ? `${fmt(lo)}` : `${fmt(lo)} to ${fmt(hi)}`;
}

type Step = { name: "pick" } | { name: "guess"; drink: Drink } | { name: "reveal"; drink: Drink; guess: number };

export function Sudu() {
  const testMode = useSearchParams().has("test");
  const [step, setStep] = useState<Step>({ name: "pick" });
  const [guess, setGuess] = useState(3);
  const [perWeek, setPerWeek] = useState(7);
  const [intent, setIntent] = useState<Intent | null>(null);

  function choose(d: Drink) {
    setGuess(3);
    setStep({ name: "guess", drink: d });
    window.scrollTo({ top: 0 });
  }

  function reveal(d: Drink) {
    setIntent(null);
    setStep({ name: "reveal", drink: d, guess });
    window.scrollTo({ top: 0 });
    if (testMode) {
      const entry: Entry = {
        t: new Date().toISOString(),
        drink: d.id,
        guess,
        lowTsp: toTeaspoons(d.gramsLow),
        highTsp: toTeaspoons(d.gramsHigh),
      };
      save([...load(), entry]);
    }
  }

  function answer(i: Intent) {
    setIntent(i);
    const log = load();
    if (log.length) {
      log[log.length - 1] = { ...log[log.length - 1], intent: i };
      save(log);
    }
  }

  function restart() {
    setStep({ name: "pick" });
    window.scrollTo({ top: 0 });
  }

  return (
    <main className="sudu">
      <header className="masthead">
        <button className="wordmark" onClick={restart} aria-label="Sudu, start again">
          Sudu
        </button>
        {testMode && <span className="test-badge">Test mode</span>}
      </header>

      {step.name === "pick" && <Pick onChoose={choose} />}
      {step.name === "guess" && (
        <Guess drink={step.drink} guess={guess} setGuess={setGuess} onReveal={() => reveal(step.drink)} onBack={restart} />
      )}
      {step.name === "reveal" && (
        <Reveal
          drink={step.drink}
          guess={step.guess}
          perWeek={perWeek}
          setPerWeek={setPerWeek}
          testMode={testMode}
          intent={intent}
          onAnswer={answer}
          onRestart={restart}
        />
      )}

      <footer className="foot">
        <p>
          Estimates from published sources, not measurements, and not medical advice. One teaspoon is counted as{" "}
          {meta.gramsPerTeaspoon} g.{" "}
          <a href="https://github.com/ShermaineYap/sudu" target="_blank" rel="noreferrer">
            Dataset and code
          </a>
          . <Link href="/v1/">See version 1</Link>.
        </p>
      </footer>
    </main>
  );
}

function Pick({ onChoose }: { onChoose: (d: Drink) => void }) {
  return (
    <section className="step">
      <h1 className="headline">What&apos;s your usual order?</h1>
      <p className="lede">Pick the drink you have most often. Then guess how much sugar is in it.</p>
      <ul className="menu" aria-label="Drinks">
        {MENU.map((d) => (
          <li key={d.id}>
            <button className="menu-item" onClick={() => onChoose(d)}>
              <span className="menu-name">{d.name}</span>
              <span className="menu-desc">{d.description}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Guess({
  drink,
  guess,
  setGuess,
  onReveal,
  onBack,
}: {
  drink: Drink;
  guess: number;
  setGuess: (n: number) => void;
  onReveal: () => void;
  onBack: () => void;
}) {
  const step = (delta: number) => setGuess(Math.min(MAX_GUESS, Math.max(0, guess + delta)));
  return (
    <section className="step">
      <button className="back" onClick={onBack}>
        Change drink
      </button>
      <h1 className="headline">
        How many teaspoons of sugar are in one {drink.name.toLowerCase().startsWith("milo") ? drink.name : drink.name.toLowerCase()}?
      </h1>
      <div className="guess-row">
        <Glass solid={guess} label="Your guess" caption={`${fmt(guess)} tsp`} tone="guess" />
        <div className="dial">
          <output className="dial-number" htmlFor="guess" aria-live="polite">
            {fmt(guess)}
          </output>
          <span className="dial-unit">{guess === 1 ? "teaspoon" : "teaspoons"}</span>
          <div className="steppers">
            <button onClick={() => step(-0.5)} aria-label="Half a teaspoon less" disabled={guess <= 0}>
              −
            </button>
            <button onClick={() => step(0.5)} aria-label="Half a teaspoon more" disabled={guess >= MAX_GUESS}>
              +
            </button>
          </div>
        </div>
      </div>
      <label className="sr-only" htmlFor="guess">
        Your guess in teaspoons
      </label>
      <input
        id="guess"
        className="slider"
        type="range"
        min={0}
        max={MAX_GUESS}
        step={0.5}
        value={guess}
        onChange={(e) => setGuess(Number(e.target.value))}
      />
      <button className="cta" onClick={onReveal}>
        Show me
      </button>
    </section>
  );
}

function Reveal({
  drink,
  guess,
  perWeek,
  setPerWeek,
  testMode,
  intent,
  onAnswer,
  onRestart,
}: {
  drink: Drink;
  guess: number;
  perWeek: number;
  setPerWeek: (n: number) => void;
  testMode: boolean;
  intent: Intent | null;
  onAnswer: (i: Intent) => void;
  onRestart: () => void;
}) {
  const lo = toTeaspoons(drink.gramsLow);
  const hi = toTeaspoons(drink.gramsHigh);
  const verdict = classify({ t: "", drink: drink.id, guess, lowTsp: lo, highTsp: hi });
  const headline =
    verdict === "under" ? "More than you thought." : verdict === "inside" ? "Good guess." : "Less than you thought. Still a lot.";
  const pctLo = Math.round((drink.gramsLow / DAILY_LIMIT_GRAMS) * 100);
  const pctHi = Math.round((drink.gramsHigh / DAILY_LIMIT_GRAMS) * 100);
  const options = useMemo(() => lighterOptions(drink), [drink]);
  const zeroAlt = options.find((o) => o.match && o.match.gramsHigh === 0);

  return (
    <section className="step">
      <h1 className="headline">{headline}</h1>
      <p className="lede">
        Published figures for {drink.name.toLowerCase().startsWith("milo") ? drink.name : drink.name.toLowerCase()} range
        from <strong>{rangeText(lo, hi)} teaspoons</strong> a glass. You guessed {fmt(guess)}.
      </p>

      <div className="glasses">
        <Glass solid={guess} label="Your guess" caption={`${fmt(guess)} tsp`} limit={LIMIT_TSP} tone="guess" />
        <Glass solid={lo} outline={hi - Math.ceil(lo) > 0 ? hi - Math.ceil(lo) : 0} label="Published" caption={`${rangeText(lo, hi)} tsp`} limit={LIMIT_TSP} />
      </div>
      <p className="limit-note">
        The dashed line is {fmt(LIMIT_TSP)} teaspoons, the most free sugar a day that Ministry of Health material advises.
        This one glass is {pctLo === pctHi ? `${pctLo}%` : `${pctLo} to ${pctHi}%`} of it.
      </p>

      {options.length > 0 && (
        <div className="say">
          <h2 className="subhead">Next time, say this</h2>
          <ul className="phrases">
            {options.map(({ phrase, match }) => (
              <li key={phrase} className="phrase">
                <span className="phrase-text">&ldquo;{phrase}&rdquo;</span>
                <span className="phrase-note">
                  {match
                    ? match.gramsHigh === 0
                      ? "No sugar added."
                      : `${rangeText(toTeaspoons(match.gramsLow), toTeaspoons(match.gramsHigh))} teaspoons.`
                    : "Less sugar. How much less depends on the stall; it hasn't been measured."}
                </span>
              </li>
            ))}
          </ul>

          {zeroAlt && (
            <div className="week">
              <p className="week-q">How many do you drink a week?</p>
              <div className="chips" role="group" aria-label="Drinks per week">
                {[1, 3, 7, 14].map((n) => (
                  <button key={n} className="chip" aria-pressed={perWeek === n} onClick={() => setPerWeek(n)}>
                    {n}
                  </button>
                ))}
              </div>
              <p className="week-a">
                Switching to {zeroAlt.match!.name} would cut{" "}
                <strong>
                  {rangeText(lo * perWeek, hi * perWeek)} teaspoons
                </strong>{" "}
                of sugar a week.
              </p>
            </div>
          )}
        </div>
      )}

      {testMode && (
        <div className="test-q">
          <p className="week-q">Would you order a lighter version next time?</p>
          <div className="chips" role="group" aria-label="Would you try a lighter order">
            {(["yes", "maybe", "no"] as const).map((i) => (
              <button key={i} className="chip" aria-pressed={intent === i} onClick={() => onAnswer(i)}>
                {i === "yes" ? "Yes" : i === "maybe" ? "Maybe" : "No"}
              </button>
            ))}
          </div>
          <p className="test-links">
            <button className="cta" onClick={onRestart} disabled={!intent}>
              Next tester
            </button>
            <Link href="/results/">Results so far</Link>
          </p>
        </div>
      )}

      <details className="sources">
        <summary>Where these numbers come from ({drink.sources.length} sources)</summary>
        {drink.note && <p>{drink.note}</p>}
        <ul>
          {drink.sources.map((s) => (
            <li key={s.url + s.value}>
              <a href={s.url} target="_blank" rel="noreferrer">
                {s.label}
              </a>
              : {s.value} <span className={`kind kind-${s.kind}`}>{KIND_LABEL[s.kind]}</span>
            </li>
          ))}
        </ul>
        <p>{meta.caveat}</p>
      </details>

      {!testMode && (
        <button className="cta cta-quiet" onClick={onRestart}>
          Try another drink
        </button>
      )}
    </section>
  );
}
