import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";

/** The frame of every page after the home one. */
export function SitePage({ children, fallZone = false }: { children: ReactNode; fallZone?: boolean }) {
  return (
    <div className="relative flex min-h-svh flex-col">
      <SiteHeader />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter />
      {fallZone && <div data-fall-zone className="fall-zone" aria-hidden />}
    </div>
  );
}

/** The opening of an inner page: label, title, a line or two of intro. */
export function PageHead({ label, title, children }: { label: ReactNode; title: ReactNode; children?: ReactNode }) {
  return (
    <header className="site-gutter pt-[clamp(48px,9svh,104px)] pb-[clamp(24px,5svh,48px)]">
      <p className="site-eyebrow">{label}</p>
      <h1 className="site-h1 mt-3">{title}</h1>
      {children && <div className="site-lead mt-5 max-w-[42rem]">{children}</div>}
    </header>
  );
}
