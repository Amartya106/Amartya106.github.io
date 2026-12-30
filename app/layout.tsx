import type { Metadata, Viewport } from "next";
import "@fontsource/jetbrains-mono/200.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "katex/dist/katex.min.css";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import RevealInit from "@/components/RevealInit";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — AI safety, robot learning and engineering`, template: `%s — ${site.name}` },
  description: "Electrical Engineering undergraduate at IIT (BHU) working on AI safety, robot learning and embodied systems: experiments, engineering and notes.",
  authors: [{ name: site.name }],
  openGraph: { type: "website", siteName: site.name, locale: "en" },
};
export const viewport: Viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <a href="#main" className="sr-only z-50 bg-accent px-3 py-2 text-bg focus:not-sr-only focus:fixed focus:left-3 focus:top-3">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <RevealInit />
      </body>
    </html>
  );
}
