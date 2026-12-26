import { useState, type CSSProperties } from "react";
import { ArrowRight, Sparkles, X } from "lucide-react";
import { AppsShowcase } from "@/components/site/AppsShowcase";
import { BlackHole } from "@/components/site/BlackHole";
import { useTheme } from "@/components/theme";
import { APPS } from "@/data/apps";
import { pickApp } from "@/lib/app-pick";
import { Rich, useContent, useLang } from "@/lib/i18n";

export function Hero() {
  const dark = useTheme() === "dark";
  const { hero, status } = useContent();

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
            <Rich text={hero.title} />
          </h1>
          <p className="site-lead max-w-[33rem] text-balance text-site-ink/80">
            <Rich text={hero.intro} />
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-2.5">
            <a href="#apps" className="btn btn-solid">
              {hero.tryApps}
            </a>
            <a href="#contact" className="btn btn-ghost">
              {hero.write}
            </a>
          </div>
          <p className="text-sm text-site-ink/70">{status}</p>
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
  const { news } = useContent().hero;
  const [open, setOpen] = useState(() => {
    try {
      return localStorage.getItem(DISMISSED) !== news.app;
    } catch {
      return true;
    }
  });
  if (!open) return null;

  const close = () => {
    setOpen(false);
    try {
      localStorage.setItem(DISMISSED, news.app);
    } catch {
      // Closed for this visit only when storage is blocked.
    }
  };

  return (
    <aside className="announcement" aria-label={news.label}>
      <div>
        <span className="announcement-chip">{news.chip}</span>
        <p className="announcement-title">
          <Rich text={news.title} />
        </p>
        <p>
          {news.text}{" "}
          <a href={news.href} target="_blank" rel="noopener noreferrer" className="announcement-link">
            {news.action} <ArrowRight className="inline size-4" aria-hidden />
          </a>
        </p>
      </div>
      <img src="/images/burnrate-panel.webp" alt="" width={400} height={262} />
      <button type="button" onClick={close} aria-label={news.close} className="announcement-close">
        <X className="size-5" aria-hidden />
      </button>
    </aside>
  );
}

/** Notes about the apps, drifting up behind the hero. Decoration only. */
function DriftingCards() {
  const cards = APPS[useLang()].filter((a) => a.form === "phone").slice(0, 7);
  return (
    <div className="drift">
      {cards.map((a, i) => (
        <div key={a.slug} className="drift-card" style={{ "--step": i } as CSSProperties}>
          <p>{a.name}</p>
          <p>{a.platforms.join(", ")}</p>
          <p>{a.summary}</p>
        </div>
      ))}
    </div>
  );
}
