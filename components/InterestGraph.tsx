"use client";
import Link from "next/link";
import { useState } from "react";
import type { Graph } from "@/lib/graph";

export default function InterestGraph({ graph }: { graph: Graph }) {
  const [active, setActive] = useState<string>("safety");
  const node = graph.nodes.find((n) => n.id === active)!;
  const linked = new Set(graph.edges.flatMap(([a, b]) => (a === active ? [b] : b === active ? [a] : [])));
  const at = (id: string) => graph.nodes.find((n) => n.id === id)!;
  const works = graph.nodes.filter((n) => linked.has(n.id));

  return (
    <div>
      <svg viewBox="0 0 1100 660" className="hidden w-full md:block" role="group" aria-label="Map of research interests, projects and notes">
        {graph.edges.map(([a, b]) => {
          const on = a === active || b === active;
          return <line key={a + b} x1={at(a).x} y1={at(a).y} x2={at(b).x} y2={at(b).y}
            stroke={on ? "#ffffff" : "#f2f2f2"} strokeOpacity={on ? 0.75 : 0.09} strokeWidth={1} />;
        })}
        {graph.nodes.map((n) => {
          const on = n.id === active || linked.has(n.id);
          const interest = n.kind === "interest";
          const anchor = interest ? "middle" : n.x > 550 ? "start" : "end";
          return (
            <g key={n.id} tabIndex={0} role="button" aria-pressed={n.id === active} aria-label={`${n.label}, ${n.kind}`}
              onMouseEnter={() => setActive(n.id)} onFocus={() => setActive(n.id)} onClick={() => setActive(n.id)}
              className="cursor-pointer outline-none [&:focus-visible>circle:first-child]:stroke-[#ffffff]">
              <circle cx={n.x} cy={n.y} r={18} fill="transparent" stroke="transparent" />
              {n.kind === "note"
                ? <rect x={n.x - 4} y={n.y - 4} width={8} height={8} fill="#000000" stroke={on ? "#ffffff" : "#8c8c8c"} />
                : <circle cx={n.x} cy={n.y} r={n.id === "safety" ? 9 : interest ? 5 : 4}
                    fill={on ? "#ffffff" : interest ? "#f2f2f2" : "#000000"} stroke={on ? "#ffffff" : "#8c8c8c"} />}
              <text x={interest ? n.x : n.x + (n.x > 550 ? 14 : -14)} y={interest ? n.y - 17 : n.y + 4} textAnchor={anchor}
                fill={on ? "#f2f2f2" : "#8c8c8c"} fontSize={interest ? 15 : 12}
                style={{ paintOrder: "stroke", stroke: "#000000", strokeWidth: 5 }}
                className={interest ? "font-sans" : "font-mono"}>{n.label}</text>
            </g>
          );
        })}
      </svg>

      <div className="flex flex-wrap gap-2 md:hidden" role="group" aria-label="Choose an interest">
        {graph.nodes.filter((n) => n.kind === "interest").map((n) => (
          <button key={n.id} type="button" aria-pressed={n.id === active} onClick={() => setActive(n.id)}
            className={`border px-3 py-2 text-sm ${n.id === active ? "border-accent text-accent" : "border-line text-muted"}`}>{n.label}</button>
        ))}
      </div>

      <div className="mt-6 grid gap-4 border-t border-line pt-6 md:grid-cols-12" aria-live="polite">
        <p className="label md:col-span-3">{node.kind}</p>
        <div className="md:col-span-5">
          <p className="text-xl font-light">{node.title}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{node.note}</p>
        </div>
        <ul className="space-y-2 text-sm md:col-span-4">
          {node.href && <li><Link className="link text-accent" href={node.href}>Open this {node.kind}</Link></li>}
          {works.length === 0 && <li className="text-muted">No project or note yet.</li>}
          {works.map((w) => (
            <li key={w.id}>{w.href ? <Link className="link" href={w.href}>{w.title}</Link> : <button type="button" className="link" onClick={() => setActive(w.id)}>{w.title}</button>}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
