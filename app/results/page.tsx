"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { drinks } from "@/lib/sugar";
import { classify, load, save, summarise, toCsv, type Entry } from "@/lib/testlog";

const nameOf = (id: string) => drinks.find((d) => d.id === id)?.name ?? id;

export default function Results() {
  const [log, setLog] = useState<Entry[]>([]);
  useEffect(() => setLog(load()), []);
  const s = summarise(log);

  function download() {
    const blob = new Blob([toCsv(log)], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `sudu-test-log-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  function clearLog() {
    if (log.length && !window.confirm(`Delete all ${log.length} test entries on this phone?`)) return;
    save([]);
    setLog([]);
  }

  return (
    <main className="sudu">
      <header className="masthead">
        <Link className="wordmark" href="/?test">
          Sudu
        </Link>
        <span className="test-badge">Test results</span>
      </header>
      <section className="step">
        <h1 className="headline">Test results on this phone</h1>
        {s.n === 0 ? (
          <p className="lede">
            No tests yet. Open <Link href="/?test">Sudu in test mode</Link> and hand the phone to someone.
          </p>
        ) : (
          <>
            <dl className="stats">
              <div><dt>Testers</dt><dd>{s.n}</dd></div>
              <div><dt>Guessed too low</dt><dd>{s.underPct}%</dd></div>
              <div><dt>Guessed within range</dt><dd>{s.insidePct}%</dd></div>
              <div><dt>Average gap from midpoint</dt><dd>{s.meanGap! > 0 ? "+" : ""}{s.meanGap} tsp</dd></div>
              <div>
                <dt>Would try lighter (of {s.intentAnswered} who answered)</dt>
                <dd>{s.intentYesPct === null ? "–" : `${s.intentYesPct}%`}</dd>
              </div>
            </dl>
            <table className="log">
              <thead>
                <tr><th>Drink</th><th>Guess</th><th>Published</th><th>Result</th><th>Lighter?</th></tr>
              </thead>
              <tbody>
                {log.map((e) => (
                  <tr key={e.t}>
                    <td>{nameOf(e.drink)}</td>
                    <td>{e.guess}</td>
                    <td>{e.lowTsp === e.highTsp ? e.lowTsp : `${e.lowTsp}–${e.highTsp}`}</td>
                    <td>{classify(e)}</td>
                    <td>{e.intent ?? ""}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="test-links">
              <button className="cta" onClick={download}>Download CSV</button>
              <button className="cta cta-quiet" onClick={clearLog}>Clear all entries</button>
            </p>
          </>
        )}
      </section>
    </main>
  );
}
