import { useState, type CSSProperties } from "react";
import { ArrowRight, Sparkles, X } from "lucide-react";
import { AppsShowcase } from "@/components/site/AppsShowcase";
import { BlackHole } from "@/components/site/BlackHole";
import { useTheme } from "@/components/theme";
import { APPS } from "@/data/apps";
import { hero, profile } from "@/data/content";
import { pickApp } from "@/lib/app-pick";

export function Hero() {
  const dark = useTheme() === "dark";

  return (
    <>
      {!dark && <Announcement />}
      <div className="hero">
        <div className="hero-art" aria-hidden>
          {!dark && <DriftingCards />}
        </div>
        <div className="hero-copy">
          {dark && (
            <a href="#apps" onClick={() => pickApp(hero.news.app)} className="hero-badge">
              <Sparkles className="size-4" aria-hidden /> {hero.news.short}
            </a>
          )}
          <h1 className="site-h1">
            I turn <em>ideas</em> into
            <br />
            shipped software
          </h1>
          <p className="site-lead max-w-[33rem] text-balance text-site-ink/80">
            {hero.intro} <span className="site-mark">{hero.marked}</span>
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-2.5">
            <a href="#apps" className="btn btn-solid">
              Try the apps
            </a>
            <a href="#contact" className="btn btn-ghost">
              Write to me
            </a>
          </div>
          <p className="text-sm text-site-ink/70">{profile.status}</p>
        </div>
        {dark && (
          <div className="hero-horizon" aria-hidden>
            <BlackHole />
          </div>
        )}
        <AppsShowcase />
      </div>
    </>
  );
}

const DISMISSED = "announcement-dismissed";

/** The green strip above the light hero. Closing it holds until the news changes. */
function Announcement() {
  const [open, setOpen] = useState(() => {
    try {
      return localStorage.getItem(DISMISSED) !== hero.news.app;
    } catch {
      return true;
    }
  });
  if (!open) return null;

  const close = () => {
    setOpen(false);
    try {
      localStorage.setItem(DISMISSED, hero.news.app);
    } catch {
      // Closed for this visit only when storage is blocked.
    }
  };

  return (
    <aside className="announcement" aria-label="News">
      <div>
        <span className="announcement-chip">New</span>
        <p className="announcement-title">
          {hero.news.title} <b>{hero.news.name}</b>
        </p>
        <p>
          {hero.news.text}{" "}
          <a href={hero.news.href} target="_blank" rel="noopener noreferrer" className="announcement-link">
            Download <ArrowRight className="inline size-4" aria-hidden />
          </a>
        </p>
      </div>
      <img src="/images/burnrate-panel.webp" alt="" width={400} height={262} />
      <button type="button" onClick={close} aria-label="Close the news" className="announcement-close">
        <X className="size-5" aria-hidden />
      </button>
    </aside>
  );
}

const CARDS = APPS.filter((a) => a.form === "phone").slice(0, 7);

/** Notes about the apps, drifting up behind the hero. Decoration only. */
function DriftingCards() {
  return (
    <div className="drift">
      {CARDS.map((a, i) => (
        <div key={a.slug} className="drift-card" style={{ "--step": i } as CSSProperties}>
          <p>{a.name}</p>
          <p>{a.platforms.join(", ")}</p>
          <p>{a.summary}</p>
        </div>
      ))}
    </div>
  );
}
