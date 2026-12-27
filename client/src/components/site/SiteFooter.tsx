import { ArrowUp, ArrowUpRight, FileText, Github, Linkedin, Mail, type LucideIcon } from "lucide-react";
import { Link } from "wouter";
import { AppNames } from "@/components/site/AppNames";
import { Presence } from "@/components/site/Presence";
import { profile } from "@/data/profile";
import { useCaseFiles } from "@/hooks/use-projects";
import { useContent } from "@/lib/i18n";

/** The ways out of the site as four tiles, the pages in it as one line, and the apps by name. */
export function SiteFooter() {
  const { footer: text, nav, location } = useContent();
  const repos = useCaseFiles().length;

  const pages = [
    { label: nav.apps, href: "/#apps" },
    { label: nav.sites, href: "/#work" },
    { label: nav.repos, href: "/work" },
    { label: nav.about, href: "/about" },
    { label: nav.notes, href: "/blog" },
    { label: text.now, href: "/now" },
    { label: text.uses, href: "/uses" },
  ];

  return (
    <footer className="site-footer">
      <div className="site-gutter">
        <h2 className="site-h3 w-fit" data-solid="box">{text.elsewhere}</h2>
        <ul className="footer-tiles">
          <Tile icon={Github} title="GitHub" note={text.github(repos)} href={profile.github} />
          <Tile icon={Linkedin} title="LinkedIn" note={text.linkedin} href={profile.linkedin} />
          <Tile icon={Mail} title={text.email} note={profile.email} href={`mailto:${profile.email}`} />
          <Tile icon={FileText} title={text.resume} note={text.resumeNote} href={profile.cv} />
        </ul>

        <div className="footer-row" data-solid="box">
          <nav aria-label={text.pages}>
            {pages.map((p) => (
              <Link key={p.href} href={p.href}>
                {p.label}
              </Link>
            ))}
          </nav>
          <button type="button" onClick={() => window.scrollTo({ top: 0 })} className="site-icon-button shrink-0 border border-site-line" aria-label={text.top}>
            <ArrowUp className="size-[18px]" aria-hidden />
          </button>
        </div>

        <div className="footer-base" data-solid="box">
          <p>
            © {new Date().getFullYear()} {profile.name}, {location}
          </p>
          <Presence />
        </div>
      </div>
      <AppNames />
    </footer>
  );
}

function Tile({ icon: Icon, title, note, href }: { icon: LucideIcon; title: string; note: string; href: string }) {
  const mail = href.startsWith("mailto");
  return (
    <li data-solid="box">
      <a href={href} target={mail ? undefined : "_blank"} rel={mail ? undefined : "noopener noreferrer"} className="footer-tile">
        <span className="footer-tile-icon">
          <Icon className="size-5" aria-hidden />
        </span>
        <span className="min-w-0">
          <b className="block font-semibold">{title}</b>
          <span className="block truncate text-sm text-site-muted">{note}</span>
        </span>
        <ArrowUpRight className="footer-tile-arrow size-4" aria-hidden />
      </a>
    </li>
  );
}
