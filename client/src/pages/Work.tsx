import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import { ArrowRight, Search } from "lucide-react";
import { PageHead, SitePage } from "@/components/site/SitePage";
import { useCaseFiles } from "@/hooks/use-projects";
import { monthYear } from "@/lib/format";
import type { CaseFile } from "@/lib/projects";

type Scope = "all" | "live" | "code";
type Sort = "recent" | "name" | "stars";

const FIRST_PAGE = 12;
const TOP_LANGUAGES = 7;

const SORTS: Record<Sort, (a: CaseFile, b: CaseFile) => number> = {
  recent: (a, b) => b.pushedAt.localeCompare(a.pushedAt),
  name: (a, b) => a.name.localeCompare(b.name),
  stars: (a, b) => b.stars - a.stars || b.pushedAt.localeCompare(a.pushedAt),
};

const matches = (f: CaseFile, q: string) =>
  !q || [f.name, f.repo, f.summary, f.language ?? "", ...f.topics].some((s) => s.toLowerCase().includes(q));

/** Every public repository, searchable. `?show=live` opens on the ones with a site. */
export default function Work() {
  const files = useCaseFiles();
  const [query, setQuery] = useState("");
  const [scope, setScope] = useState<Scope>(() => (new URLSearchParams(location.search).get("show") === "live" ? "live" : "all"));
  const [language, setLanguage] = useState<string | null>(null);
  const [sort, setSort] = useState<Sort>("recent");
  const [expanded, setExpanded] = useState(false);
  useEffect(() => {
    document.title = "Repositories · Kutluhan Gül";
  }, []);

  const q = useDeferredValue(query.trim().toLowerCase());

  const live = files.filter((f) => f.url).length;
  const languages = useMemo(() => {
    const count = new Map<string, number>();
    for (const f of files) if (f.language) count.set(f.language, (count.get(f.language) ?? 0) + 1);
    return [...count].sort((a, b) => b[1] - a[1]).slice(0, TOP_LANGUAGES);
  }, [files]);

  const shown = useMemo(
    () =>
      files
        .filter((f) => (scope === "all" ? true : scope === "live" ? f.url : !f.url))
        .filter((f) => !language || f.language === language)
        .filter((f) => matches(f, q))
        .sort(SORTS[sort]),
    [files, scope, language, q, sort],
  );
  const filtering = Boolean(q || language || scope !== "all");
  const rows = expanded || filtering ? shown : shown.slice(0, FIRST_PAGE);

  return (
    <SitePage>
      <PageHead label={`${files.length} repositories, ${live} live sites`} title="Everything I’ve built">
        Straight from GitHub. Open one for its README, its languages and the latest commits.
      </PageHead>
      <div className="site-gutter">
        {/* filters */}
        <div className="flex flex-col gap-4 border-b border-site-line pb-6">
          <label className="flex min-h-12 items-center gap-3 rounded-2xl border border-site-line bg-site-card px-4 focus-within:border-site-accent">
            <Search className="size-4 shrink-0 text-site-faint" aria-hidden />
            <span className="sr-only">Search the repositories</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, topic or language…"
              className="w-full bg-transparent py-2 text-base text-site-ink outline-none placeholder:text-site-muted/70"
            />
          </label>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Show">
              {(
                [
                  ["all", `All ${files.length}`],
                  ["live", `Live sites ${live}`],
                  ["code", `Code only ${files.length - live}`],
                ] as const
              ).map(([value, label]) => (
                <button key={value} type="button" className="site-chip" aria-pressed={scope === value} onClick={() => setScope(value)}>
                  {label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 text-sm text-site-muted" role="group" aria-label="Sort">
              <span>Sort</span>
              {(["recent", "name", "stars"] as const).map((value) => (
                <button key={value} type="button" className="site-chip capitalize" aria-pressed={sort === value} onClick={() => setSort(value)}>
                  {value}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Language">
            <button type="button" className="site-chip" aria-pressed={language === null} onClick={() => setLanguage(null)}>
              Every language
            </button>
            {languages.map(([name, n]) => (
              <button
                key={name}
                type="button"
                className="site-chip"
                aria-pressed={language === name}
                onClick={() => setLanguage(language === name ? null : name)}
              >
                {name} <span className="opacity-60">{n}</span>
              </button>
            ))}
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {shown.length} repositories shown
        </p>
        {rows.length === 0 ? (
          <p className="site-body py-16 text-center">Nothing matches that. Try another word.</p>
        ) : (
          <ol className="divide-y divide-site-line">
            {rows.map((f, i) => (
              <li key={f.slug}>
                <FileRow file={f} n={i + 1} />
              </li>
            ))}
          </ol>
        )}

        {!filtering && !expanded && shown.length > FIRST_PAGE && (
          <div className="border-t border-site-line pt-8 text-center">
            <button type="button" className="btn btn-ghost" onClick={() => setExpanded(true)}>
              Show all {shown.length}
            </button>
          </div>
        )}
      </div>
    </SitePage>
  );
}

function FileRow({ file: f, n }: { file: CaseFile; n: number }) {
  return (
    <Link
      href={`/work/${f.slug}`}
      className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 gap-y-1 py-5 sm:grid-cols-[3rem_minmax(0,1fr)_11rem_7rem_1.5rem] sm:gap-x-6"
    >
      <span className="text-sm text-site-faint tabular-nums">{String(n).padStart(2, "0")}</span>
      <span className="min-w-0">
        <span className="flex items-center gap-3">
          <span className="truncate text-lg font-bold group-hover:underline group-hover:decoration-site-line group-hover:underline-offset-4">{f.name}</span>
          {f.url && (
            <span className="inline-flex shrink-0 items-center gap-1.5 text-xs text-site-muted">
              <span className="size-1.5 rounded-full bg-site-live" aria-hidden />
              live
            </span>
          )}
        </span>
        <span className="mt-1 line-clamp-2 block text-sm leading-relaxed text-site-muted sm:line-clamp-1">{f.summary}</span>
      </span>
      <span className="col-start-2 flex items-center gap-2 text-sm text-site-muted sm:col-start-auto">
        {f.language && <span className="size-2.5 rounded-full" style={{ background: f.accent }} aria-hidden />}
        {f.language ?? "—"}
        <span className="text-site-muted/70 sm:hidden">· {monthYear(f.pushedAt)}</span>
      </span>
      <span className="hidden text-sm text-site-muted tabular-nums sm:block">{monthYear(f.pushedAt)}</span>
      <ArrowRight
        className="col-start-3 row-start-1 size-4 self-center text-site-faint transition-transform group-hover:translate-x-1 group-hover:text-site-ink sm:col-start-auto sm:row-start-auto"
        aria-hidden
      />
    </Link>
  );
}
