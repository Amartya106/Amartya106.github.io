import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/ui";
import { getNotes } from "@/lib/content";

export const metadata: Metadata = { title: "Blog", description: "Research notes, experiment logs and technical explanations.", alternates: { canonical: "/blog/" } };

export default function Blog() {
  return (
    <>
      <PageHead label="Blog" title="Notes">
        Experiment logs, explanations and questions still being explored. A note marked draft may change.
      </PageHead>
      <ul className="shell">
        {getNotes().map((n) => (
          <li key={n.slug} data-reveal="" className="border-t border-line last:border-b">
            <Link href={`/blog/${n.slug}/`} className="group grid gap-3 py-9 md:grid-cols-12">
              <span className="label md:col-span-3"><time dateTime={n.date}>{n.date}</time><span className="mt-1 block">{n.kind}{n.draft && " · draft"}</span></span>
              <span className="md:col-span-8">
                <span className="block text-2xl font-light leading-snug group-hover:text-accent sm:text-3xl">{n.title}</span>
                <span className="mt-3 block text-muted">{n.summary}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
