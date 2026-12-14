import type { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { NotebookFooter } from "@/components/notebook/NotebookFooter";
import { profile } from "@/data/content";

const LINKS = [
  { label: "Work", href: "/#work" },
  { label: "Files", href: "/#files" },
  { label: "Notes", href: "/blog" },
  { label: "Now", href: "/now" },
  { label: "Uses", href: "/uses" },
  { label: "Contact", href: "/#contact" },
];

/** The frame of every page after the home one: a ruled top bar, the page, the footer. */
export function NotebookPage({ children }: { children: ReactNode }) {
  const [location] = useLocation();

  return (
    <div className="notebook portfolio-page flex min-h-svh flex-col">
      <header className="nb-sheet nb-page-gutter">
        <nav aria-label="Main" className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3 border-b border-nb-rule py-6">
          <Link href="/" className="nb-focus text-lg font-bold tracking-[-0.01em]">
            {profile.name}
          </Link>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {LINKS.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  aria-current={location === l.href ? "page" : undefined}
                  className="nb-focus text-nb-muted underline-offset-[6px] transition-colors hover:text-nb-ink hover:underline aria-[current=page]:font-bold aria-[current=page]:text-nb-ink aria-[current=page]:underline"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main id="main" className="nb-sheet flex-1">
        {children}
      </main>
      <NotebookFooter />
    </div>
  );
}

/** The opening of an inner page: label, title, a line or two of intro. */
export function PageHead({ label, title, children }: { label: ReactNode; title: ReactNode; children?: ReactNode }) {
  return (
    <header className="nb-page-gutter pt-[clamp(48px,10svh,120px)] pb-[clamp(24px,5svh,56px)]">
      <p className="nb-label">{label}</p>
      <h1 className="mt-5 max-w-[20ch] text-[clamp(2.4rem,1rem+5vw,5.5rem)] leading-[1.02] font-bold tracking-[-0.03em]">{title}</h1>
      {children && <div className="nb-body mt-6 max-w-[44rem]">{children}</div>}
    </header>
  );
}
