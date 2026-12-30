"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Fades in [data-reveal] blocks as they arrive. Without JavaScript nothing is ever hidden. */
export default function RevealInit() {
  const path = usePathname();
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-reveal="in"])'));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        (e.target as HTMLElement).dataset.reveal = "in";
        io.unobserve(e.target);
      }),
      { rootMargin: "0px 0px -6% 0px" },
    );
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < innerHeight) el.dataset.reveal = "in";
      else io.observe(el);
    });
    document.documentElement.classList.add("js");
    return () => io.disconnect();
  }, [path]);
  return null;
}
