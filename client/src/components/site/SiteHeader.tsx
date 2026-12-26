import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import { ThemeToggle } from "@/components/theme";
import { profile } from "@/data/content";

const LINKS = [
  { label: "Apps", href: "/#apps" },
  { label: "Sites", href: "/#work" },
  { label: "Repos", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Notes", href: "/blog" },
  { label: "Contact", href: "/#contact" },
];

export function SiteHeader() {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [location]);
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className="site-header">
      <Link href="/" className="site-logo" aria-label={`${profile.name}, home`}>
        <span aria-hidden>K</span>
        <span className="max-sm:sr-only">{profile.name}</span>
      </Link>
      <nav id="site-nav" aria-label="Main" className="site-nav" data-open={open || undefined} onClick={() => setOpen(false)}>
        {LINKS.map((l) => (
          <SectionLink key={l.label} {...l} current={location === l.href} home={location === "/"} />
        ))}
      </nav>
      <div className="site-header-actions">
        <ThemeToggle />
        <a href={profile.cv} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
          Résumé
        </a>
        <button type="button" className="site-icon-button site-menu-button" aria-expanded={open} aria-controls="site-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
        </button>
      </div>
    </header>
  );
}

/** On the home page a section link is a plain anchor, so the browser scrolls to it. */
function SectionLink({ label, href, current, home }: { label: string; href: string; current: boolean; home: boolean }) {
  if (home && href.startsWith("/#")) return <a href={href.slice(1)}>{label}</a>;
  return (
    <Link href={href} aria-current={current ? "page" : undefined}>
      {label}
    </Link>
  );
}
