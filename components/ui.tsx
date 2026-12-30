import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function SectionHead({ index, title, children }: { index: string; title: string; children?: React.ReactNode }) {
  return (
    <div data-reveal="" className="grid gap-4 border-t border-line pt-6 md:grid-cols-12">
      <p className="label md:col-span-3">{index}</p>
      <div className="md:col-span-9">
        <h2 className="text-3xl font-light tracking-tight sm:text-4xl">{title}</h2>
        {children && <p className="mt-4 max-w-2xl text-muted">{children}</p>}
      </div>
    </div>
  );
}

export function PageHead({ label, title, children }: { label: string; title: string; children: React.ReactNode }) {
  return (
    <header className="shell grid gap-6 pb-16 pt-20 md:grid-cols-12 md:pt-28">
      <p className="label md:col-span-3 md:pt-4">{label}</p>
      <div className="md:col-span-9">
        <h1 className="max-w-4xl text-4xl font-light leading-[1.08] tracking-tight sm:text-6xl">{title}</h1>
        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted">{children}</p>
      </div>
    </header>
  );
}

export function Action({ href, children }: { href: string; children: React.ReactNode }) {
  const inner = (<>{children}<ArrowUpRight size={14} aria-hidden /></>);
  return href.startsWith("/") || href.startsWith("#")
    ? <Link href={href} className="action">{inner}</Link>
    : <a href={href} className="action" rel="noopener">{inner}</a>;
}

export function Status({ children }: { children: string }) {
  const live = children === "in progress";
  const done = children === "result" || children === "pilot result";
  return (
    <span className="label inline-flex items-center gap-2 whitespace-nowrap">
      {live ? <span className="status-dot" aria-hidden />
        : <span aria-hidden className={`h-1.5 w-1.5 ${done ? "bg-accent" : "border border-muted"}`} />}
      {children}
    </span>
  );
}
