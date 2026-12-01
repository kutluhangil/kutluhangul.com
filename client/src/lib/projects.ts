import type { Project } from "@/components/ui/scroll-stacking-cards";

/**
 * GitHub is the single source of truth: every public, non-fork repo becomes a case file,
 * and a case file with a homepage becomes a card in the deck.
 * Curation (hide, order, renames) lives in `data/projects.overrides.ts`.
 */

export const GITHUB_USER = "kutluhangil";

/** Nightly screenshots from the home server (deploy/shots). Its `index.json` lists what it has. */
export const SHOTS_ORIGIN = "https://shots.kutluhangil.dev";

/** The repo fields the site keeps. `api/projects.ts` trims GitHub's response to the same shape. */
export type Repo = {
  name: string;
  description: string | null;
  homepage: string | null;
  html_url: string;
  default_branch: string;
  language: string | null;
  topics: string[];
  stargazers_count: number;
  license: string | null;
  created_at: string;
  pushed_at: string;
  archived: boolean;
};

export type RepoSnapshot = {
  generatedAt: string;
  repos: Repo[];
  /** Screenshots in `client/public/projects/`: `<slug>` desktop, `<slug>.m` phone. */
  shots: string[];
};

/** Screenshot name (`<slug>` or `<slug>.m`) → content hash, from the shots server's `index.json`. */
export type ShotIndex = Record<string, string>;

/** The per-repo detail behind a case file page (`api/repo.ts`, `public/files/<slug>.json`). */
export type RepoDetail = {
  readme: string | null;
  languages: Record<string, number>;
  commits: { sha: string; message: string; date: string; url: string }[];
};

export type CaseFile = {
  slug: string;
  repo: string;
  name: string;
  summary: string;
  /** The live site, or null for code-only repos. */
  url: string | null;
  image: string | null;
  imageMobile: string | null;
  accent: string;
  repoUrl: string;
  branch: string;
  language: string | null;
  topics: string[];
  stars: number;
  license: string | null;
  createdAt: string;
  pushedAt: string;
};

export type PortfolioProject = Project & CaseFile & { url: string; image: string };

export type ProjectOverrides = {
  /** Repo names shown nowhere. */
  hide: string[];
  /** Repo names kept out of the deck but listed in the case files. */
  offDeck: string[];
  /** Repo names shown first in the deck, in this order; the rest follow by last push. */
  featured: string[];
  /** Per-repo corrections when the GitHub data is not what the site should say. */
  edit: Record<string, Partial<Pick<Project, "name" | "url" | "summary" | "accent" | "display">>>;
  /** Extra milliseconds before the screenshot, for sites that open with a loading screen. */
  shotDelay: Record<string, number>;
  /** Repo names whose WebGL scene the GPU-less home server cannot draw: they keep the shot made on the Mac. */
  localShotsOnly: string[];
};

/** Deep tones per language, dark enough to carry the white arrow on the visit button. */
const LANGUAGE_ACCENT: Record<string, string> = {
  TypeScript: "#1F57C3",
  JavaScript: "#8A6D00",
  HTML: "#B23A1C",
  CSS: "#563D7C",
  Swift: "#C8411F",
  Dart: "#00796F",
  Go: "#00728F",
  Rust: "#8C4A1E",
  Python: "#2B5A8A",
  Kotlin: "#6E4FC4",
  Vue: "#1D6B45",
  GLSL: "#3E5F82",
  Shell: "#3F5A2E",
};
const FALLBACK_ACCENT = "#1F1B16";
export const accentFor = (language: string | null) => LANGUAGE_ACCENT[language ?? ""] ?? FALLBACK_ACCENT;

const NON_SITE_HOSTS = ["github.com", "play.google.com", "apps.apple.com"];

export const slugify = (name: string) =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** "PriceSpawn-Showcase" → "PriceSpawn", "silicon-duel" → "Silicon Duel". Domains stay as they are. */
const prettyName = (repo: string) => {
  if (repo.includes(".")) return repo;
  const words = repo.replace(/-(Showcase|Releases)$/i, "").replace(/[-_]+/g, " ").trim();
  // all-lowercase repo names ("silicon-duel") read better title-cased; mixed case is kept as written
  return words === words.toLowerCase() ? words.replace(/\b\w/g, (c) => c.toUpperCase()) : words;
};

export const siteUrl = (homepage: string | null): string | null => {
  if (!homepage) return null;
  try {
    const url = new URL(homepage.trim());
    if (!/^https?:$/.test(url.protocol)) return null;
    if (NON_SITE_HOSTS.some((h) => url.hostname === h || url.hostname.endsWith(`.${h}`))) return null;
    return url.href;
  } catch {
    return null;
  }
};

const sameSite = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "").toLowerCase();

/** Screenshot service for sites that have no screenshot of their own yet. */
export const remoteShot = (url: string) =>
  `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url&viewport.width=1440&viewport.height=810`;

/** Home server first (fresh every night), then the copy shipped with the build. */
function shotFor(name: string, local: Set<string>, served: ShotIndex | undefined): string | null {
  const version = served?.[name];
  if (version) return `${SHOTS_ORIGIN}/${name}.webp?v=${version}`;
  return local.has(name) ? `/projects/${name}.webp` : null;
}

/** Every visible repo as a case file, most recently pushed first. */
export function toCaseFiles(
  repos: Repo[],
  shots: string[],
  overrides: ProjectOverrides,
  served?: ShotIndex,
): CaseFile[] {
  const hidden = new Set(overrides.hide);
  const local = new Set(shots);
  const macOnly = new Set(overrides.localShotsOnly);

  return repos
    .filter((r) => !r.archived && !hidden.has(r.name))
    .sort((a, b) => b.pushed_at.localeCompare(a.pushed_at))
    .map((repo) => {
      const edit = overrides.edit[repo.name] ?? {};
      const slug = slugify(repo.name);
      const url = edit.url ?? siteUrl(repo.homepage);
      return {
        slug,
        repo: repo.name,
        name: edit.name ?? prettyName(repo.name),
        summary: edit.summary ?? repo.description ?? `${prettyName(repo.name)}, built in the open.`,
        url,
        image: url ? (shotFor(slug, local, macOnly.has(repo.name) ? undefined : served) ?? remoteShot(url)) : null,
        imageMobile: url ? shotFor(`${slug}.m`, local, macOnly.has(repo.name) ? undefined : served) : null,
        accent: edit.accent ?? accentFor(repo.language),
        repoUrl: repo.html_url,
        branch: repo.default_branch,
        language: repo.language,
        topics: repo.topics,
        stars: repo.stargazers_count,
        license: repo.license,
        createdAt: repo.created_at,
        pushedAt: repo.pushed_at,
      };
    });
}

/** The deck: case files with a live site, one card per site, featured first. */
export function toProjects(files: CaseFile[], overrides: ProjectOverrides): PortfolioProject[] {
  const offDeck = new Set(overrides.offDeck);
  const rank = (name: string) => {
    const at = overrides.featured.indexOf(name);
    return at === -1 ? Number.POSITIVE_INFINITY : at;
  };

  const seen = new Set<string>();
  return files
    .filter((f): f is CaseFile & { url: string; image: string } => f.url !== null && !offDeck.has(f.repo))
    // featured first, then the most recently pushed; showcase repos lose a tie to the app they show
    .sort(
      (a, b) =>
        rank(a.repo) - rank(b.repo) ||
        Number(/-Showcase$/i.test(a.repo)) - Number(/-Showcase$/i.test(b.repo)) ||
        b.pushedAt.localeCompare(a.pushedAt),
    )
    .filter((f) => {
      const key = sameSite(f.url);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .map((f) => ({ ...f, display: overrides.edit[f.repo]?.display }));
}
