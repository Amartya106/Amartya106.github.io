# amartya106.github.io

Personal site of Amartya Mishra: a researcher's workshop. Next.js (App Router, static export), TypeScript,
Tailwind CSS, MDX, KaTeX and Mermaid.

## Run it

```bash
npm install
npm run dev                      # http://localhost:3000
npm run build && npm run preview # the exported site, http://localhost:8000
npm run lint && npm run typecheck && npm run check:links
```

Node 18.18 or newer.

## Change things

| What | Where |
|---|---|
| Name, contacts, status, interests, open questions | `lib/site.ts` |
| A case study | `content/projects/<slug>.mdx` |
| A blog post | `content/blog/<slug>.mdx` (remove `draft: true` when you are happy with it) |
| Colours and type | `tailwind.config.ts`, `app/globals.css` |
| Media | `public/media/` |

Case studies use `## ` headings from the list in `lib/content.ts`; a missing one renders as
"Not yet documented". Inside MDX you can use `<Figure>`, `<Gallery>`, `<Video>`, `<Diagram chart={`...`}>`,
`$$maths$$` and fenced code.

To add a short label for a new note in the research map, edit `NOTE_LABELS` in `lib/graph.ts`.

## Deploy

`.github/workflows/pages.yml` builds and publishes on a push to `main`. It needs
**Settings → Pages → Source → GitHub Actions**.
