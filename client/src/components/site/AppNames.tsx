import { Link } from "wouter";
import { APPS, type AppEntry } from "@/data/apps";
import { pickApp } from "@/lib/app-pick";
import { Rich, useContent, useLang } from "@/lib/i18n";
import { GITHUB_USER } from "@/lib/projects";

/** These two have no icon of their own yet; the drawings follow their screens. */
const DRAWN = new Set(["screendrop", "sesver"]);
/** Which come first: in a store, then with a site of their own, then the rest. */
const RANK = { appstore: 0, play: 0, download: 1, website: 2 };
const rank = (a: AppEntry) => (a.action ? RANK[a.action.kind] : 3);

/** The end of the page: a sentence, and every app's name under it. As in the menu, a name steps aside for its logo. */
export function AppNames() {
  const text = useContent().footer;
  const apps = [...APPS[useLang()]].sort((a, b) => rank(a) - rank(b));
  return (
    <nav aria-label={text.apps} className="app-names site-gutter">
      <p className="site-h3 mx-auto w-fit" data-solid="box">
        <Rich text={text.tryLine} />
      </p>
      <ul data-solid="box">
        {apps.map((a) => (
          <li key={a.slug}>
            <Name app={a} />
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Opens the app's store page, or the closest thing it has. */
function Name({ app }: { app: AppEntry }) {
  const text = useContent();
  const href = app.action?.href ?? (app.repo && `https://github.com/${GITHUB_USER}/${app.repo}`);
  const place = app.action ? text.apps.actions[app.action.kind] : app.repo ? "GitHub" : text.footer.tryHere;
  const label = `${app.name}, ${place}`;
  const inside = (
    <>
      <img src={`/images/apps/${app.slug}.${DRAWN.has(app.slug) ? "svg" : "webp"}`} alt="" width={20} height={20} loading="lazy" draggable={false} />
      <span aria-hidden>{app.name}</span>
    </>
  );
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
