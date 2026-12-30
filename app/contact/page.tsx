import type { Metadata } from "next";
import { PageHead } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact", description: `Contact ${site.name}: email, GitHub and LinkedIn.`, alternates: { canonical: "/contact/" } };

export default function Contact() {
  const links = [
    ["Email", site.email, `mailto:${site.email}`],
    ["College email", site.collegeEmail, `mailto:${site.collegeEmail}`],
    ["GitHub", "github.com/Amartya106", site.github],
    ["LinkedIn", "Amartya Mishra", site.linkedin],
  ];
  return (
    <>
      <PageHead label="Contact" title="Get in touch">
        I&rsquo;m looking for research internships and collaborators, especially in AI safety, robot learning and multi-agent systems.
      </PageHead>
      <ul className="shell">
        {links.map(([label, text, href]) => (
          <li key={label} className="border-t border-line last:border-b">
            <a href={href} rel="me noopener" className="group grid gap-2 py-8 md:grid-cols-12 md:items-baseline">
              <span className="label md:col-span-3">{label}</span>
              <span className="break-all text-xl font-light group-hover:text-accent sm:text-3xl md:col-span-8">{text}</span>
              <span aria-hidden className="hidden text-right text-muted group-hover:text-accent md:col-span-1 md:block">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
