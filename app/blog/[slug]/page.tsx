import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Mdx from "@/components/Mdx";
import { getNote, getNotes } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => getNotes().map((n) => ({ slug: n.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const n = getNote((await params).slug);
  return n ? { title: n.title, description: n.summary, alternates: { canonical: `/blog/${n.slug}/` } } : {};
}

export default async function NotePage({ params }: Props) {
  const n = getNote((await params).slug);
  if (!n) notFound();
  return (
    <article className="mx-auto max-w-[44rem] px-5 pt-16 md:pt-24">
      <Link href="/blog/" className="label hover:!text-accent">← Blog</Link>
      <p className="label mt-12">{n.kind} · <time dateTime={n.date}>{n.date}</time>{n.draft && " · draft"}</p>
      <h1 className="mt-5 text-4xl font-light leading-[1.1] tracking-tight sm:text-5xl">{n.title}</h1>
      <p className="mb-12 mt-6 border-b border-line pb-10 text-lg leading-relaxed text-muted">{n.summary}</p>
      <Mdx source={n.body} />
    </article>
  );
}
