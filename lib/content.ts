import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { InterestId } from "./site";

export type Project = {
  slug: string;
  title: string;
  short: string;
  summary: string;
  domain: string;
  status: "result" | "pilot result" | "in progress" | "method only";
  year: string;
  stack: string[];
  interests: InterestId[];
  order: number;
  links: { label: string; href: string }[];
  body: string;
};

export type Note = {
  slug: string;
  title: string;
  summary: string;
  kind: string;
  date: string;
  draft: boolean;
  interests: InterestId[];
  body: string;
};

function load<T>(dir: string): T[] {
  const root = path.join(process.cwd(), "content", dir);
  return fs
    .readdirSync(root)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => {
      const { data, content } = matter(fs.readFileSync(path.join(root, f), "utf8"));
      return { ...data, slug: f.replace(/\.mdx$/, ""), body: content } as T;
    });
}

export const getProjects = () => load<Project>("projects").sort((a, b) => a.order - b.order);
export const getNotes = () => load<Note>("blog").sort((a, b) => b.date.localeCompare(a.date));

export function getProject(slug: string) {
  return getProjects().find((p) => p.slug === slug);
}
export function getNote(slug: string) {
  return getNotes().find((n) => n.slug === slug);
}

/** The ten parts of every case study, in order. A project supplies the ones it has. */
export const CASE_SECTIONS = [
  "Overview and motivation",
  "Problem formulation",
  "Hypothesis and approach",
  "System architecture",
  "Technical methodology",
  "Experimental setup",
  "Results and visualizations",
  "Failure analysis and lessons learned",
  "Future directions",
  "Source code and resources",
] as const;

export function splitSections(body: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const chunk of body.split(/^## /m).slice(1)) {
    const nl = chunk.indexOf("\n");
    const title = chunk.slice(0, nl).trim();
    if (!(CASE_SECTIONS as readonly string[]).includes(title)) throw new Error(`Unknown case study section: ${title}`);
    out[title] = chunk.slice(nl + 1).trim();
  }
  return out;
}
