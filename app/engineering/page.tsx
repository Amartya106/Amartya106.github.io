import type { Metadata } from "next";
import Link from "next/link";
import GitHubFeed from "@/components/GitHubFeed";
import { PageHead, SectionHead, Status } from "@/components/ui";
import { getProjects } from "@/lib/content";

export const metadata: Metadata = { title: "Engineering", description: "Engineering projects: computer vision, robot learning, embedded control, flight control, SLAM and safe reinforcement learning.", alternates: { canonical: "/engineering/" } };

export default function Engineering() {
  return (
    <>
      <PageHead label="Engineering" title="Projects">
        Each entry says how far it got. Where there are numbers, the case study says how they were measured.
      </PageHead>
      <ul className="shell">
        {getProjects().map((p, i) => (
          <li key={p.slug} data-reveal="" className="border-t border-line last:border-b">
            <Link href={`/engineering/${p.slug}/`} className="group grid gap-4 py-9 transition-colors md:grid-cols-12">
              <span className="label md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
              <span className="md:col-span-2"><Status>{p.status}</Status></span>
              <span className="md:col-span-5">
                <span className="block text-2xl font-light tracking-tight transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent sm:text-3xl">{p.title}</span>
                <span className="mt-3 block text-muted">{p.summary}</span>
              </span>
              <span className="font-mono text-xs leading-6 text-muted md:col-span-4 md:text-right">{p.stack.join(" · ")}</span>
            </Link>
          </li>
        ))}
      </ul>
      <section className="shell pt-32">
        <SectionHead index="Repositories" title="Recently pushed" />
        <div className="mt-10"><GitHubFeed /></div>
      </section>
    </>
  );
}
