export function Figure({ src, alt, caption, width, height }: { src: string; alt: string; caption: string; width: number; height: number }) {
  return (
    <figure data-reveal="">
      <a href={src} className="block border border-line bg-[#f7f7f5] p-2" aria-label={`Open full image: ${alt}`}>
        <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" className="mx-auto h-auto max-h-[34rem] w-auto max-w-full" />
      </a>
      <figcaption className="mt-3 text-sm leading-relaxed text-muted">{caption}</figcaption>
    </figure>
  );
}

export function Gallery({ children }: { children: React.ReactNode }) {
  return <div className="grid items-start gap-6 sm:grid-cols-2">{children}</div>;
}

export function Video({ src, poster, caption, loop }: { src: string; poster: string; caption: string; loop?: boolean }) {
  return (
    <figure data-reveal="">
      <video src={src} poster={poster} controls preload="none" playsInline loop={loop} muted={loop} className="w-full border border-line bg-panel" />
      <figcaption className="mt-3 text-sm leading-relaxed text-muted">{caption}</figcaption>
    </figure>
  );
}
