"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/lib/site";

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg">
      <nav aria-label="Primary" className="shell flex h-16 items-center justify-between">
        <Link href="/" className="text-sm font-medium tracking-tight">
          {site.name}<span className="ml-1 text-accent" aria-hidden>/</span>
        </Link>
        <ul className="hidden items-center gap-8 md:flex">
          {nav.map((item) => {
            const active = path.startsWith(item.href);
            return (
              <li key={item.href}>
                <Link href={item.href} aria-current={active ? "page" : undefined}
                  className={`relative py-1 text-sm transition-colors hover:text-ink ${active ? "text-ink" : "text-muted"}`}>
                  {item.label}
                  {active && <span className="absolute -bottom-[1.30rem] left-0 right-0 h-px bg-accent" />}
                </Link>
              </li>
            );
          })}
        </ul>
        <button type="button" className="-mr-2 p-2 md:hidden" aria-expanded={open} aria-controls="mobile-menu"
          onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      {open && (
        <ul id="mobile-menu" className="absolute inset-x-0 top-16 h-[calc(100dvh-4rem)] border-t border-line bg-bg px-5 py-6 md:hidden">
          {nav.map((item, i) => (
            <li key={item.href} className="border-b border-line">
              <Link href={item.href} onClick={() => setOpen(false)} className="flex items-baseline justify-between py-5 text-2xl font-light">
                {item.label}<span className="label">0{i + 1}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
