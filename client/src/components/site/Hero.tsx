import type { CSSProperties } from "react";
import { Sparkles } from "lucide-react";
import { AnnouncementBanner } from "@/components/site/AnnouncementBanner";
import { AppsShowcase } from "@/components/site/AppsShowcase";
import { BlackHole } from "@/components/site/BlackHole";
import { HeroTitle } from "@/components/site/HeroTitle";
import { useTheme } from "@/components/theme";
import { APPS } from "@/data/apps";
import { pickApp } from "@/lib/app-pick";
import { Rich, useContent, useLang } from "@/lib/i18n";

export function Hero() {
  const dark = useTheme() === "dark";
  const { hero, status } = useContent();

  return (
    <>
      {!dark && <AnnouncementBanner />}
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
          <HeroTitle />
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
