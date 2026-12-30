"use client";
import { useEffect, useId, useRef, useState } from "react";

/** Mermaid is large, so it is fetched only on pages that draw a diagram, and only when one is near. */
export default function Diagram({ chart, caption }: { chart: string; caption: string }) {
  const id = "m" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const ref = useRef<HTMLDivElement>(null);
  const [svg, setSvg] = useState("");
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    const io = new IntersectionObserver(async (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      try {
        const mermaid = (await import("mermaid")).default;
        mermaid.initialize({
          startOnLoad: false, theme: "base", securityLevel: "strict",
          themeVariables: {
            background: "#000000", primaryColor: "#0e0e0e", primaryTextColor: "#f2f2f2", primaryBorderColor: "#4a4c53",
            lineColor: "#8c8c8c", clusterBkg: "#0a0a0a", clusterBorder: "#2e3036", fontSize: "13px", fontFamily: "JetBrains Mono, monospace",
          },
        });
        const { svg } = await mermaid.render(id, chart);
        if (alive) setSvg(svg);
      } catch {
        if (alive) setFailed(true);
      }
    }, { rootMargin: "300px" });
    if (ref.current) io.observe(ref.current);
    return () => { alive = false; io.disconnect(); };
  }, [chart, id]);

  return (
    <figure>
      <div ref={ref} className="min-h-40 overflow-x-auto border border-line p-4 [&_svg]:mx-auto [&_svg]:h-auto">
        {svg ? <div role="img" aria-label={caption} dangerouslySetInnerHTML={{ __html: svg }} />
          : <pre className="!border-0 !bg-transparent !p-0 text-xs text-muted">{failed ? chart : "Drawing diagram…"}</pre>}
      </div>
      <figcaption className="mt-3 text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}
