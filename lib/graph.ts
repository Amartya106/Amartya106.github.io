import { getNotes, getProjects } from "./content";
import { interests } from "./site";

export type GraphNode = { id: string; kind: "interest" | "project" | "note"; label: string; title: string; note: string; href?: string; x: number; y: number };
export type Graph = { nodes: GraphNode[]; edges: [string, string][] };

const NOTE_LABELS: Record<string, string> = {
  "sycophancy-log": "Eval log",
  "open-questions": "Open questions",
  "safe-rl-formulations": "Three kinds of safety",
  "rotor-allocation": "Rotor allocation",
};

/** Interests sit on an inner ring around AI safety; projects and notes on the outer ring, nearest what they touch. */
export function buildGraph(): Graph {
  const cx = 550, cy = 330;
  const ring = interests.filter((i) => i.id !== "safety");
  const angle = new Map<string, number>(ring.map((i, k) => [i.id, (k / ring.length) * Math.PI * 2 - Math.PI / 2 + 0.2]));

  const nodes: GraphNode[] = interests.map((i) => ({
    id: i.id, kind: "interest", label: i.label, title: i.label, note: i.note,
    x: i.id === "safety" ? cx : cx + Math.cos(angle.get(i.id)!) * 215,
    y: i.id === "safety" ? cy : cy + Math.sin(angle.get(i.id)!) * 160,
  }));

  const works = [
    ...getProjects().map((p) => ({ id: `p:${p.slug}`, kind: "project" as const, label: p.short, title: p.title, note: p.summary, href: `/engineering/${p.slug}/`, interests: p.interests })),
    ...getNotes().map((n) => ({ id: `n:${n.slug}`, kind: "note" as const, label: NOTE_LABELS[n.slug] ?? n.title, title: n.title, note: n.summary, href: `/blog/${n.slug}/`, interests: n.interests })),
  ];
  const mean = (ids: string[]) => {
    const a = ids.filter((id) => angle.has(id)).map((id) => angle.get(id)!);
    if (!a.length) return Math.PI / 2;
    return Math.atan2(a.reduce((s, t) => s + Math.sin(t), 0), a.reduce((s, t) => s + Math.cos(t), 0));
  };
  const start = -Math.PI / 2;
  const norm = (t: number) => (((t - start) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
  works.sort((a, b) => norm(mean(a.interests)) - norm(mean(b.interests)));
  works.forEach((w, k) => {
    const t = start + ((k + 0.5) / works.length) * Math.PI * 2;
    nodes.push({ id: w.id, kind: w.kind, label: w.label, title: w.title, note: w.note, href: w.href, x: cx + Math.cos(t) * 350, y: cy + Math.sin(t) * 295 });
  });

  return { nodes, edges: works.flatMap((w) => w.interests.map((i) => [w.id, i] as [string, string])) };
}
