import { useEffect, type ReactNode } from "react";
import { Link, useParams } from "wouter";
import { ArrowLeft, ArrowRight, ArrowUpRight, Star } from "lucide-react";
import { SitePage } from "@/components/site/SitePage";
import { Readme } from "@/components/site/Readme";
import { useCaseFiles, useRepoDetail } from "@/hooks/use-projects";
import { dayMonthYear, host, monthYear } from "@/lib/format";
import { accentFor, GITHUB_USER, type CaseFile as File, type RepoDetail } from "@/lib/projects";

/** /work/:slug — one repository, opened up: what it is, what it runs on, its README and latest commits. */
export default function CaseFile() {
  const { slug } = useParams<{ slug: string }>();
  const files = useCaseFiles();
  const at = files.findIndex((f) => f.slug === slug);
  const file = files[at];
  const detail = useRepoDetail(file);

  useEffect(() => {
    document.title = file ? `${file.name} · Kutluhan Gül` : "Repository · Kutluhan Gül";
  }, [file]);

  if (!file) {
    return (
      <SitePage>
        <div className="site-gutter py-[clamp(64px,16svh,180px)]">
          <p className="site-eyebrow">Repository</p>
          <h1 className="site-h1 mt-3 break-words">No such file.</h1>
          <p className="site-body mt-6">
            Nothing here goes by “{slug}”.{" "}
            <Link href="/work" className="site-link">
              Back to the repositories
            </Link>
          </p>
        </div>
      </SitePage>
    );
  }

  const prev = files[at - 1];
  const next = files[at + 1];

  return (
    <SitePage>
      <article className="site-gutter pb-[clamp(64px,12svh,140px)]">
        <Link href="/work" className="mt-10 inline-flex items-center gap-2 text-sm text-site-muted hover:text-site-ink">
          <ArrowLeft className="size-4" aria-hidden /> All repositories
        </Link>

        <header className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-end">
          <div>
            <p className="site-eyebrow">
              {file.language ?? "Repository"}
            </p>
            <h1 className="site-h1 mt-3 break-words">{file.name}</h1>
            <p className="site-body mt-6 max-w-[38rem] text-site-ink/80">{file.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {file.url && (
                <a href={file.url} target="_blank" rel="noopener noreferrer" className="btn btn-solid" style={{ background: file.accent }}>
                  Visit {host(file.url)} <ArrowUpRight className="size-4" aria-hidden />
                </a>
              )}
              <a href={file.repoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                Source on GitHub <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </div>
          </div>
          {file.image && (
            <a href={file.url ?? file.repoUrl} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-[20px] shadow-[0_40px_80px_-40px_rgba(10,12,20,0.55)]">
              <picture>
                {file.imageMobile && <source media="(max-width: 639px)" srcSet={file.imageMobile} />}
                <img src={file.image} alt={`The ${host(file.url ?? "")} homepage`} className="block aspect-[16/9] w-full object-cover object-top max-sm:aspect-[4/5]" />
              </picture>
            </a>
          )}
        </header>

        <div className="mt-[clamp(48px,9svh,96px)] grid gap-14 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-20">
          <aside className="space-y-10 lg:sticky lg:top-8 lg:self-start">
            <Facts file={file} />
            <Languages detail={detail.data} />
            <Commits detail={detail.data} />
          </aside>

          <section aria-label="README" className="min-w-0 border-t border-site-line pt-8 lg:border-t-0 lg:pt-0">
            <p className="site-eyebrow mb-6">README.md</p>
            {detail.isPending ? (
              <p className="site-body animate-pulse">Opening the file…</p>
            ) : detail.data?.readme ? (
              <Readme markdown={detail.data.readme} repo={file.repo} branch={file.branch} />
            ) : (
              <p className="site-body">
                This repository has no README yet. The{" "}
                <a href={file.repoUrl} className="site-link" target="_blank" rel="noopener noreferrer">
                  source
                </a>{" "}
                says the rest.
              </p>
            )}
          </section>
        </div>

        <nav aria-label="More repositories" className="mt-[clamp(56px,10svh,120px)] grid gap-4 border-t border-site-line pt-8 sm:grid-cols-2">
          {prev ? <Neighbour file={prev} dir="prev" /> : <span />}
          {next && <Neighbour file={next} dir="next" />}
        </nav>
      </article>
    </SitePage>
  );
}

function Facts({ file }: { file: File }) {
  const rows: [string, ReactNode][] = [
    ["Repository", <a href={file.repoUrl} target="_blank" rel="noopener noreferrer" className="site-link break-all">{`${GITHUB_USER}/${file.repo}`}</a>],
    [
      "Status",
      file.url ? (
        <span className="inline-flex items-center gap-2">
          <span className="size-2 rounded-full bg-site-live" aria-hidden /> Live at{" "}
          <a href={file.url} target="_blank" rel="noopener noreferrer" className="site-link break-all">
            {host(file.url)}
          </a>
        </span>
      ) : (
        "Code only"
      ),
    ],
    ["Started", dayMonthYear(file.createdAt)],
    ["Last push", dayMonthYear(file.pushedAt)],
    ["License", file.license && file.license !== "NOASSERTION" ? file.license : "None stated"],
    [
      "Stars",
      <span className="inline-flex items-center gap-1.5">
        <Star className="size-3.5" aria-hidden /> {file.stars}
      </span>,
    ],
  ];

  return (
    <div>
      <p className="site-eyebrow mb-4">The facts</p>
      <dl className="divide-y divide-site-line border-y border-site-line text-sm">
        {rows.map(([k, v]) => (
          <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-3 py-3">
            <dt className="text-site-faint">{k}</dt>
            <dd className="min-w-0 text-site-ink">{v}</dd>
          </div>
        ))}
      </dl>
      {file.topics.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Topics">
          {file.topics.map((t) => (
            <li key={t} className="rounded-full border border-site-line px-3 py-1 text-xs text-site-muted">
              {t}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Languages({ detail }: { detail?: RepoDetail }) {
  const entries = Object.entries(detail?.languages ?? {});
  const total = entries.reduce((sum, [, bytes]) => sum + bytes, 0);
  if (!total) return null;

  const parts = entries
    .map(([name, bytes]) => ({ name, share: (bytes / total) * 100 }))
    .filter((p) => p.share >= 0.5)
    .slice(0, 6);

  return (
    <div>
      <p className="site-eyebrow mb-4">Built with</p>
      <div className="flex h-2.5 overflow-hidden rounded-full bg-site-line" aria-hidden>
        {parts.map((p) => (
          <span key={p.name} style={{ width: `${p.share}%`, background: accentFor(p.name) }} />
        ))}
      </div>
      <ul className="mt-4 space-y-2 text-sm">
        {parts.map((p) => (
          <li key={p.name} className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-2">
              <span className="size-2.5 rounded-full" style={{ background: accentFor(p.name) }} aria-hidden />
              {p.name}
            </span>
            <span className="text-site-muted tabular-nums">{p.share.toFixed(1)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Commits({ detail }: { detail?: RepoDetail }) {
  if (!detail?.commits.length) return null;
  return (
    <div>
      <p className="site-eyebrow mb-4">Latest commits</p>
      <ol className="space-y-4 text-sm">
        {detail.commits.map((c) => (
          <li key={c.sha}>
            <a href={c.url} target="_blank" rel="noopener noreferrer" className="group block">
              <span className="line-clamp-2 text-site-ink group-hover:underline group-hover:underline-offset-4">{c.message}</span>
              <span className="mt-1 block text-xs text-site-muted">
                <code>{c.sha}</code> · {c.date ? monthYear(c.date) : ""}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Neighbour({ file, dir }: { file: File; dir: "prev" | "next" }) {
  return (
    <Link
      href={`/work/${file.slug}`}
      className={`group block rounded-2xl border border-site-line p-5 transition-colors hover:border-site-ink ${dir === "next" ? "sm:text-right" : ""}`}
    >
      <span className="site-eyebrow flex items-center gap-2 sm:inline-flex">
        {dir === "prev" ? <ArrowLeft className="size-3.5" aria-hidden /> : null}
        {dir === "prev" ? "Newer" : "Older"}
        {dir === "next" ? <ArrowRight className="size-3.5" aria-hidden /> : null}
      </span>
      <span className="mt-2 block text-lg font-semibold">{file.name}</span>
    </Link>
  );
}
