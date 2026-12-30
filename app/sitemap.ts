import type { MetadataRoute } from "next";
import { getNotes, getProjects } from "@/lib/content";
import { nav, site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...nav.map((n) => n.href), ...getProjects().map((p) => `/engineering/${p.slug}/`), ...getNotes().map((n) => `/blog/${n.slug}/`)];
  return paths.map((p) => ({ url: site.url + p }));
}
