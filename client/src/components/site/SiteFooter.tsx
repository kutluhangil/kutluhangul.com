import { Link } from "wouter";
import { Presence } from "@/components/site/Presence";
import { profile } from "@/data/content";

const COLUMNS = [
  {
    title: "Work",
    links: [
      { label: "Apps", href: "/#apps" },
      { label: "Sites", href: "/#work" },
      { label: "Repositories", href: "/work" },
    ],
  },
  {
    title: "Me",
    links: [
      { label: "About", href: "/about" },
      { label: "Notes", href: "/blog" },
      { label: "Now", href: "/now" },
      { label: "Uses", href: "/uses" },
    ],
  },
  {
    title: "Elsewhere",
    links: [
      { label: "GitHub", href: profile.github },
      { label: "LinkedIn", href: profile.linkedin },
      { label: "Résumé (PDF)", href: profile.cv },
      { label: "Email", href: `mailto:${profile.email}` },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="site-gutter pt-10 pb-12">
      <div className="grid gap-10 border-t border-site-line pt-10 md:grid-cols-[1fr_auto]">
        <div className="flex flex-col items-start gap-2 text-sm text-site-muted">
          <p className="font-display text-xl font-semibold text-site-ink">{profile.name}</p>
          <p>{profile.location.split(" · ")[0]}</p>
          <Presence />
          <p className="md:mt-auto">© {new Date().getFullYear()}</p>
        </div>
        <div className="grid grid-cols-2 gap-x-14 gap-y-8 sm:grid-cols-3">
          {COLUMNS.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <p className="font-semibold">{c.title}</p>
              <ul className="mt-2 text-[15px] text-site-muted">
                {c.links.map((l) => (
                  <li key={l.label}>
                    {l.href.startsWith("/") && !l.href.endsWith(".pdf") ? (
                      <Link href={l.href} className="inline-block py-1.5 transition-colors hover:text-site-ink">
                        {l.label}
                      </Link>
                    ) : (
                      <a href={l.href} target={l.href.startsWith("mailto") ? undefined : "_blank"} rel="noopener noreferrer" className="inline-block py-1.5 transition-colors hover:text-site-ink">
                        {l.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
    </footer>
  );
}
