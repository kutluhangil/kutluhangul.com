import { profile } from "@/data/content";
import { Presence } from "@/components/notebook/Presence";

const LINKS = [
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "CV (PDF)", href: profile.cv },
  { label: "Email", href: `mailto:${profile.email}` },
];

export function NotebookFooter() {
  return (
    <footer className="nb-sheet nb-page-gutter pt-[clamp(56px,10svh,120px)] pb-10">
      <div className="flex flex-wrap items-center justify-between gap-6 border-t border-nb-rule pt-6 text-sm text-nb-muted">
        <ul className="flex flex-wrap gap-x-8 gap-y-2">
          {LINKS.map((l) => (
            <li key={l.label}>
              <a href={l.href} target={l.href.startsWith("http") || l.href.endsWith(".pdf") ? "_blank" : undefined} rel="noopener noreferrer" className="nb-focus underline-offset-4 hover:text-nb-ink hover:underline">
                {l.label} ↗
              </a>
            </li>
          ))}
        </ul>
        <Presence />
        <p>
          © {new Date().getFullYear()} {profile.name} · {profile.location.split(" · ")[0]}
        </p>
      </div>
    </footer>
  );
}
