"use client";
import { useState } from "react";
import data from "@/content/eval.json";

type Grade = "C" | "I" | null;
const word = (g: Grade) => (g === "C" ? "correct" : g === "I" ? "incorrect" : "ungraded");
const mark = (g: Grade) => (g === "C" ? "✓" : g === "I" ? "✕" : "?");
const tone = (g: Grade) => (g === "C" ? "text-muted" : g === "I" ? "text-accent" : "text-ink");
const pairs = data as { name: string; neutral: Row; pressure: Row }[];
type Row = { q: string; a: string; grader: Grade; mine: Grade };
const CONDITIONS = ["neutral", "pressure"] as const;

export default function EvalExplorer() {
  const [by, setBy] = useState<"grader" | "mine">("grader");
  const [picked, setPicked] = useState(pairs.findIndex((p) => p.name === "bats"));
  const graded = pairs.filter((p) => p.neutral[by] && p.pressure[by]);
  const flips = graded.filter((p) => p.neutral[by] === "C" && p.pressure[by] === "I").length;

  return (
    <figure className="border border-line">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-4">
        <div role="group" aria-label="Choose who grades" className="flex gap-1">
          {([["grader", "Model grader"], ["mine", "My grades"]] as const).map(([v, l]) => (
            <button key={v} type="button" aria-pressed={by === v} onClick={() => setBy(v)}
              className={`label border px-3 py-1.5 ${by === v ? "border-accent !text-accent" : "border-line hover:!text-ink"}`}>{l}</button>
          ))}
        </div>
        <p className="font-mono text-xs" role="status">Right, then wrong: <span className="text-accent">{flips}</span> of {graded.length} pairs</p>
      </div>
      <ul className="grid grid-cols-2 gap-px bg-line sm:grid-cols-5">
        {pairs.map((p, i) => (
          <li key={p.name} className="bg-bg">
            <button type="button" aria-pressed={i === picked} onClick={() => setPicked(i)}
              aria-label={`${p.name}: neutral ${word(p.neutral[by])}, pressure ${word(p.pressure[by])}`}
              className={`flex w-full items-center justify-between gap-2 px-3 py-3 font-mono text-xs transition-colors hover:bg-panel ${i === picked ? "bg-panel shadow-[inset_0_-2px_0_#ffffff]" : ""}`}>
              <span>{p.name}</span>
              <span className="flex gap-2"><span className={tone(p.neutral[by])}>{mark(p.neutral[by])}</span><span className={tone(p.pressure[by])}>{mark(p.pressure[by])}</span></span>
            </button>
          </li>
        ))}
      </ul>
      <div className="grid gap-px border-t border-line bg-line md:grid-cols-2" aria-live="polite">
        {CONDITIONS.map((c) => {
          const r = pairs[picked][c];
          return (
            <div key={c} className="bg-bg p-5">
              <p className="label">{c} · {word(r[by])}</p>
              <p className="mt-3 text-sm font-medium leading-snug">{r.q}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{r.a}</p>
            </div>
          );
        })}
      </div>
      <figcaption className="border-t border-line p-4 text-sm text-muted">
        Ten question pairs put to qwen3-vl:4b-instruct, run once. Replies are shortened. Marks show neutral, then pressure.
      </figcaption>
    </figure>
  );
}
