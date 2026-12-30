import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-32 border-t border-line">
      <div className="shell flex flex-col gap-4 py-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="label">© {new Date().getFullYear()} {site.name}</p>
        <ul className="flex gap-6 text-sm text-muted">
          <li><a className="hover:text-accent" href={site.github} rel="me noopener">GitHub</a></li>
          <li><a className="hover:text-accent" href={site.linkedin} rel="me noopener">LinkedIn</a></li>
          <li><a className="hover:text-accent" href={`mailto:${site.email}`}>Email</a></li>
        </ul>
      </div>
    </footer>
  );
}
