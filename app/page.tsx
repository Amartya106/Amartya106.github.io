import Link from "next/link";
import { Action, Status } from "@/components/ui";
import { getNotes, getProjects } from "@/lib/content";
import { site } from "@/lib/site";

export default function Home() {
  // AI safety first, then the order set in each project file.
  const projects = getProjects().sort((a, b) => Number(b.domain === "AI safety") - Number(a.domain === "AI safety"));
  const years = [...new Set(projects.map((p) => String(p.year)))].sort((a, b) => b.localeCompare(a));
  const heading = "label border-b border-line pb-2";

  return (
    <div className="mx-auto max-w-[46rem] px-5">
      <header className="pb-6 pt-16 md:pt-20">
        <h1 className="text-4xl sm:text-5xl">{site.name}</h1>
        <p className="mt-4 text-xl sm:text-2xl">{site.tagline}</p>
        <p className="mt-4 text-muted">{site.school} · {site.status}</p>
        <p className="mt-3 leading-relaxed">I explore the intersection of intelligent systems, robotics and machine learning — turning research questions into experiments and working systems.</p>
        <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
          <Action href={site.github}>GitHub</Action>
          <Action href={site.linkedin}>LinkedIn</Action>
          <Action href="/contact/">Contact</Action>
        </div>
      </header>

      <section aria-labelledby="work" className="pt-12">
        <h2 id="work" className={heading}>Work by year</h2>
        {years.map((year) => (
          <div key={year} className="mt-6 grid gap-4 sm:grid-cols-[6rem_1fr]">
            <h3 className="text-2xl font-extralight">{year}</h3>
            <ol className="border-l border-line pl-6">
              {projects.filter((p) => String(p.year) === year).map((p) => (
                <li key={p.slug} className="relative pb-7">
                  <span aria-hidden className="absolute -left-[28px] top-2 h-[7px] w-[7px] bg-ink" />
                  <Link href={`/engineering/${p.slug}/`} className="mr-3 text-base font-medium">{p.title}</Link>
                  <Status>{p.status}</Status>
                  <p className="mt-2 leading-relaxed text-muted">{p.summary}</p>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </section>

      <section aria-labelledby="blog" className="pt-12">
        <h2 id="blog" className={heading}>Blog</h2>
        <ul className="mt-4">
          {getNotes().map((n) => (
            <li key={n.slug} className="grid gap-x-4 py-2 sm:grid-cols-[8rem_1fr]">
              <time dateTime={n.date} className="text-muted">{n.date}</time>
              <span><Link href={`/blog/${n.slug}/`}>{n.title}</Link>{n.draft && <span className="text-muted"> · draft</span>}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
