import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Mdx from "@/components/Mdx";
import { Action, Status } from "@/components/ui";
import { CASE_SECTIONS, getProject, getProjects, splitSections } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => getProjects().map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: p.title, description: p.summary, alternates: { canonical: `/engineering/${p.slug}/` } } : {};
}

const anchor = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, "-");

export default async function CaseStudy({ params }: Props) {
  const all = getProjects();
  const { slug } = await params;
  const index = all.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const p = all[index];
  const next = all[(index + 1) % all.length];
  const sections = splitSections(p.body);

  return (
    <article>
      <header className="shell pb-14 pt-16 md:pt-24">
        <Link href="/engineering/" className="label hover:!text-accent">← Engineering</Link>
        <h1 className="mt-10 max-w-5xl text-4xl font-light leading-[1.05] tracking-tight sm:text-6xl">{p.title}</h1>
        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted">{p.summary}</p>
        <dl className="mt-12 grid grid-cols-2 gap-6 border-y border-line py-5 md:grid-cols-4">
          <div><dt className="label">Status</dt><dd className="mt-2"><Status>{p.status}</Status></dd></div>
          <div><dt className="label">Field</dt><dd className="mt-1 text-sm">{p.domain}</dd></div>
          <div><dt className="label">Year</dt><dd className="mt-1 text-sm">{p.year}</dd></div>
          <div><dt className="label">Built with</dt><dd className="mt-1 text-sm">{p.stack.join(", ")}</dd></div>
        </dl>
      </header>

      <div className="shell grid gap-10 lg:grid-cols-12">
        <nav aria-label="Report contents" className="hidden lg:col-span-3 lg:block">
          <ol className="sticky top-24 space-y-2.5 text-sm">
            {CASE_SECTIONS.map((s, i) => (
              <li key={s}><a href={`#${anchor(s)}`} className={`flex gap-3 hover:text-accent ${sections[s] || s === "Source code and resources" ? "text-muted" : "text-muted/50"}`}>
                <span className="font-mono text-xs leading-5">{String(i + 1).padStart(2, "0")}</span>{s}
              </a></li>
            ))}
          </ol>
        </nav>
        <div className="min-w-0 lg:col-span-8 lg:col-start-5">
          {CASE_SECTIONS.map((s, i) => {
            const isSource = s === "Source code and resources";
            return (
              <section key={s} id={anchor(s)} className="scroll-mt-24 border-t border-line py-10 first:border-t-0 first:pt-0">
                <p className="label">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="mb-6 mt-2 text-2xl font-light tracking-tight">{s}</h2>
                {sections[s] && <Mdx source={sections[s]} />}
                {isSource && p.links.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-8">{p.links.map((l) => <Action key={l.href} href={l.href}>{l.label}</Action>)}</div>
                )}
                {!sections[s] && !(isSource && p.links.length > 0) && <p className="text-sm text-muted/70">Not yet documented.</p>}
              </section>
            );
          })}
        </div>
      </div>

      <div className="shell mt-16">
        <Link href={`/engineering/${next.slug}/`} className="group flex flex-col gap-2 border-t border-line pt-6 sm:flex-row sm:items-baseline sm:justify-between">
          <span className="label">Next project</span>
          <span className="text-2xl font-light group-hover:text-accent sm:text-3xl">{next.title} →</span>
        </Link>
      </div>
    </article>
  );
}
