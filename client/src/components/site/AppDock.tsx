import { useRef, type CSSProperties } from "react";
import { useInView } from "motion/react";
import { APPS, type AppEntry } from "@/data/apps";
import { GITHUB_USER } from "@/lib/projects";
import { pickApp } from "@/lib/app-pick";
import { useContent, useLang } from "@/lib/i18n";
import { Link } from "wouter";

/** These two have no icon of their own yet; the drawings follow their screens. */
const DRAWN = new Set(["screendrop", "sesver"]);
/** Which come first: in a store, then with a site of their own, then the rest. */
const RANK = { appstore: 0, play: 0, download: 1, website: 2 };
const rank = (a: AppEntry) => (a.action ? RANK[a.action.kind] : 3);
/** How far from the pointer an icon still grows, in pixels. */
const REACH = 150;

/** Every app's icon on the horizon, growing under the pointer like a dock. Each opens its store page, or the closest thing it has. */
export function AppDock() {
  const text = useContent();
  const apps = [...APPS[useLang()]].sort((a, b) => rank(a) - rank(b));
  const list = useRef<HTMLUListElement>(null);
  const seen = useInView(list, { once: true, amount: 0.3 });

  const swell = (pointer: number | null) => {
    const items = [...list.current!.children] as HTMLElement[];
    const reach = items.map((item) => {
      const { left, width } = item.getBoundingClientRect();
      return pointer === null ? 1 : Math.min(1, Math.abs(pointer - left - width / 2) / REACH);
    });
    items.forEach((item, i) => item.style.setProperty("--swell", (Math.cos(reach[i] * Math.PI) / 2 + 0.5).toFixed(3)));
  };

  return (
    <nav aria-label={text.footer.apps} className="app-dock">
      <ul ref={list} data-seen={seen || undefined} onPointerMove={(e) => e.pointerType === "mouse" && swell(e.clientX)} onPointerLeave={() => swell(null)}>
        {apps.map((a, i) => (
          <li key={a.slug} style={{ "--i": i } as CSSProperties}>
            <DockLink app={a} />
          </li>
        ))}
      </ul>
    </nav>
  );
}

function DockLink({ app }: { app: AppEntry }) {
  const text = useContent();
  const href = app.action?.href ?? (app.repo && `https://github.com/${GITHUB_USER}/${app.repo}`);
  const place = app.action ? text.apps.actions[app.action.kind] : app.repo ? "GitHub" : text.footer.tryHere;
  const inside = (
    <>
      <img src={`/images/apps/${app.slug}.${DRAWN.has(app.slug) ? "svg" : "webp"}`} alt="" width={88} height={88} loading="lazy" draggable={false} />
      <span className="app-dock-name" aria-hidden>
        <b>{app.name}</b> {place}
      </span>
    </>
  );
  const label = `${app.name}, ${place}`;
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
      {inside}
    </a>
  ) : (
    <Link href="/#apps" aria-label={label} onClick={() => pickApp(app.slug)}>
      {inside}
    </Link>
  );
}
