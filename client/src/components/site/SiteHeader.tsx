import { useEffect, useState } from "react";
import { AppWindow, Github, Globe, House, Linkedin, Mail, Menu, NotebookPen, UserRound, X, type LucideIcon } from "lucide-react";
import { Link, useLocation } from "wouter";
import { ThemeToggle } from "@/components/theme";
import { profile } from "@/data/profile";
import { rememberLanguage, useContent, useLang, useOtherLanguage, type Lang } from "@/lib/i18n";

const LINKS = [
  { key: "home", href: "/", icon: House },
  { key: "apps", href: "/#apps", icon: AppWindow },
  { key: "sites", href: "/#work", icon: Globe },
  { key: "repos", href: "/work", icon: Github },
  { key: "about", href: "/about", icon: UserRound },
  { key: "notes", href: "/blog", icon: NotebookPen },
  { key: "contact", href: "/#contact", icon: Mail },
] as const;

export function SiteHeader() {
  const { nav } = useContent();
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
      <button type="button" className="site-icon-button site-menu-button" aria-expanded={open} aria-controls="site-nav" aria-label={open ? nav.closeMenu : nav.openMenu} onClick={() => setOpen(!open)}>
        {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
      </button>
      <nav id="site-nav" aria-label={nav.label} className="site-nav" data-open={open || undefined} onClick={() => setOpen(false)}>
        {LINKS.map((l) => (
          <NavLink key={l.key} label={nav[l.key]} href={l.href} icon={l.icon} current={location === l.href} home={location === "/"} />
        ))}
      </nav>
      <div className="site-header-actions">
        <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="site-icon-button">
          <Github className="size-[18px]" aria-hidden />
        </a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="site-icon-button">
          <Linkedin className="size-[18px]" aria-hidden />
        </a>
        <LanguageSwitch />
        <ThemeToggle />
        <a href={profile.cv} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
          {nav.resume}
        </a>
      </div>
    </header>
  );
}

/** The word, and an icon that draws itself beside it when the link is pointed at. */
function NavLink({ label, href, icon: Icon, current, home }: { label: string; href: string; icon: LucideIcon; current: boolean; home: boolean }) {
  const inside = (
    <>
      <Icon aria-hidden />
      <span>{label}</span>
    </>
  );
  // on the home page a section link is a plain anchor, so the browser scrolls to it
  if (home && href.startsWith("/#")) return <a href={href.slice(1)}>{inside}</a>;
  return (
    <Link href={href} aria-current={current ? "page" : undefined} onClick={() => current && window.scrollTo({ top: 0 })}>
      {inside}
    </Link>
  );
}

const LANGUAGES: { lang: Lang; name: string }[] = [
  { lang: "tr", name: "Türkçe" },
  { lang: "en", name: "English" },
];

function LanguageSwitch() {
  const { nav } = useContent();
  const lang = useLang();
  const { other, href } = useOtherLanguage();
  return (
    <div role="group" aria-label={nav.language} className="lang-switch" data-lang={lang}>
      {LANGUAGES.map((l) =>
        l.lang === other ? (
          <Link key={l.lang} href={href} lang={l.lang} hrefLang={l.lang} aria-label={l.name} onClick={() => rememberLanguage(l.lang)}>
            {l.lang.toUpperCase()}
          </Link>
        ) : (
          <span key={l.lang} aria-current="true">
            {l.lang.toUpperCase()}
          </span>
        ),
      )}
    </div>
  );
}
