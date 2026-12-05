import { DAILY_LIMIT_GRAMS, formatTspRange, meta, sortedBySugar, spoonCounts, toTeaspoons } from "@/lib/sugar";
import type { Drink, SourceKind } from "@/lib/sugar";
import "./v1.css";

const KIND_LABEL: Record<SourceKind, string> = {
  label: "nutrition label",
  government: "government",
  "media-estimate": "media estimate",
};

function Spoons({ drink }: { drink: Drink }) {
  const { sure, maybe } = spoonCounts(drink);
  if (sure + maybe === 0) return <span className="none">no sugar</span>;
  return (
    <span className="spoons" aria-hidden="true">
      {Array.from({ length: sure }, (_, i) => (
        <span key={`s${i}`} className="spoon sure">●</span>
      ))}
      {Array.from({ length: maybe }, (_, i) => (
        <span key={`m${i}`} className="spoon maybe">○</span>
      ))}
    </span>
  );
}

export default function V1() {
  const list = sortedBySugar();
  return (
    <main className="v1">
      <header>
        <p className="kicker">Sudu</p>
        <h1>How many teaspoons of sugar are in your mamak drink?</h1>
        <p className="lede">
          Sourced estimates for {list.length} everyday drinks. Each dot is one teaspoon. Full dots go up to the lowest
          published figure; hollow dots show how much higher other sources go.
        </p>
      </header>

      <ol className="drinks">
        {list.map((d) => (
          <li key={d.id} className="drink">
            <div className="row">
              <div>
                <h2>{d.name}</h2>
                <p className="desc">{d.description}</p>
              </div>
              <p className="amount">{formatTspRange(d)}</p>
            </div>
            <Spoons drink={d} />
            <details>
              <summary>
                {d.sources.length} sources · {d.gramsLow === d.gramsHigh ? `${d.gramsLow} g` : `${d.gramsLow} to ${d.gramsHigh} g`}
              </summary>
              {d.note && <p className="note">{d.note}</p>}
              <ul className="sources">
                {d.sources.map((s) => (
                  <li key={s.url + s.value}>
                    <a href={s.url} target="_blank" rel="noreferrer">
                      {s.label}
                    </a>
                    : {s.value} <span className={`kind ${s.kind}`}>{KIND_LABEL[s.kind]}</span>
                  </li>
                ))}
              </ul>
            </details>
          </li>
        ))}
      </ol>

      <footer>
        <p>
          <strong>For scale:</strong> Malaysia&apos;s health ministry material advises under {DAILY_LIMIT_GRAMS} g (
          {toTeaspoons(DAILY_LIMIT_GRAMS)} tsp) of free sugar a day, citing WHO (
          <a href="https://jknperak.moh.gov.my/hsr/v2/images/artikel/BUKU%20FACT%20SHEET%20GULA.pdf" target="_blank" rel="noreferrer">
            JKN Perak fact sheet
          </a>
          ).
        </p>
        <p>
          <strong>How these numbers work:</strong> {meta.caveat} One teaspoon is counted as {meta.gramsPerTeaspoon} g.
        </p>
        <p className="small">Built for the Peninsula Innovation Hackathon, December 2026. Dataset is open in the repo.</p>
      </footer>
    </main>
  );
}
