import type { Metadata } from "next";
import Link from "next/link";
import InterestGraph from "@/components/InterestGraph";
import { PageHead, SectionHead, Status } from "@/components/ui";
import { getProjects } from "@/lib/content";
import { buildGraph } from "@/lib/graph";
import { interests, questions } from "@/lib/site";

export const metadata: Metadata = { title: "Research", description: "Research interests and investigations: AI safety first, with robot learning, world models and vision-language-action models.", alternates: { canonical: "/research/" } };

export default function Research() {
  const safety = getProjects().filter((p) => p.domain === "AI safety");
  return (
    <>
      <PageHead label="Research" title="Research interests">
        AI safety comes first. The other interests are where I want to apply it: agents that act in the physical world.
      </PageHead>

      <section className="shell">
        <SectionHead index="Primary" title="AI safety">{interests[0].note}</SectionHead>
        <ul className="mt-10 border-t border-line">
          {safety.map((p) => (
            <li key={p.slug} data-reveal="" className="border-b border-line">
              <Link href={`/engineering/${p.slug}/`} className="group grid gap-3 py-8 md:grid-cols-12">
                <span className="md:col-span-3"><Status>{p.status}</Status></span>
                <span className="text-2xl font-light group-hover:text-accent md:col-span-4">{p.title}</span>
                <span className="text-muted md:col-span-5">{p.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="shell pt-32">
        <SectionHead index="Secondary" title="Where it leads">Interests, with an honest note on how far each has got.</SectionHead>
        {[1, 2].map((tier) => (
          <dl key={tier} className={`grid gap-px border border-line bg-line ${tier === 1 ? "mt-10 md:grid-cols-3" : "-mt-px sm:grid-cols-2 lg:grid-cols-5"}`}>
            {interests.filter((i) => i.tier === tier).map((i) => (
              <div key={i.id} className="bg-bg p-6 sm:last:odd:col-span-2 md:last:odd:col-span-1">
                <dt className={tier === 1 ? "text-2xl font-light" : "text-base"}>{i.label}</dt>
                <dd className="mt-3 text-sm leading-relaxed text-muted">{i.note}{(i.id === "world-models" || i.id === "vla") && " No project yet."}</dd>
              </div>
            ))}
          </dl>
        ))}
      </section>

      <section className="shell pt-32">
        <SectionHead index="Map" title="How the work connects">Choose an interest, project or note. Circles are interests and projects; squares are notes.</SectionHead>
        <div className="mt-10"><InterestGraph graph={buildGraph()} /></div>
      </section>

      <section className="shell pt-32">
        <SectionHead index="Open" title="Questions I want to work on">These are not completed contributions.</SectionHead>
        <ol className="mt-10">
          {questions.map((q) => <li key={q} className="border-b border-line py-6 text-xl font-light md:ml-[25%]">{q}</li>)}
        </ol>
      </section>
    </>
  );
}
