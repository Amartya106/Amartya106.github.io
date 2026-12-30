"use client";
import { useEffect, useState } from "react";

type Repo = { name: string; pushed_at: string; language: string | null; description: string | null; html_url?: string };

const HIDE = /^(test|Amartya106|satellite-|inter-iit)/i;
const SITE = "Amartya106.github.io";
const SNAPSHOT: Repo[] = [
  { name: "paper-implementations", pushed_at: "2026-12-29", language: "Python", description: "Research papers implemented from scratch" },
  { name: "sycophancy-eval", pushed_at: "2026-12-29", language: "Python", description: "Do LLMs give way under pressure?" },
  { name: SITE, pushed_at: "2026-11-16", language: "HTML", description: "This website" },
  { name: "safe-rl-nav", pushed_at: "2026-11-14", language: "Python", description: "Safe RL for robot navigation in MuJoCo" },
  { name: "modern-control-engineering", pushed_at: "2026-07-27", language: "MATLAB", description: "Ogata, implemented chapter by chapter" },
];

export default function GitHubFeed() {
  const [repos, setRepos] = useState(SNAPSHOT);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const ctl = new AbortController();
    fetch("https://api.github.com/users/Amartya106/repos?sort=pushed&per_page=30", { signal: ctl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((list: Repo[]) => {
        setRepos(list.filter((p) => p.name === SITE || !HIDE.test(p.name)).slice(0, 6));
        setLive(true);
      })
      .catch(() => {});
    return () => ctl.abort();
  }, []);

  return (
    <div>
      <p className="label" role="status">{live ? "Live from GitHub" : "Saved copy, 30 December 2026"}</p>
      <ul className="mt-4 border-t border-line">
        {repos.map((r) => (
          <li key={r.name} className="border-b border-line">
            <a href={r.html_url ?? `https://github.com/Amartya106/${r.name}`} rel="noopener"
              className="group grid gap-1 py-4 sm:grid-cols-12 sm:items-baseline">
              <span className="font-mono text-sm group-hover:text-accent sm:col-span-4">{r.name}</span>
              <span className="text-sm text-muted sm:col-span-6">{r.description ?? "No description"}</span>
              <span className="label sm:col-span-2 sm:text-right">{r.pushed_at.slice(0, 10)}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
