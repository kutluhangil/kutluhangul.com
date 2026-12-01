// One repo's case file detail: README, language mix and the latest commits, in the `RepoDetail`
// shape of client/src/lib/projects.ts. The CDN keeps each answer for an hour (and serves the old
// one for a week while it refreshes), so GitHub sees a handful of calls a day per repo.
// Self-contained on purpose: Vercel's Node runtime does not resolve the client's path aliases.

const USER = "kutluhangil";
const README_LIMIT = 60_000;
const SAFE_NAME = /^(?!\.{1,2}$)[A-Za-z0-9._-]{1,100}$/;

type Commit = { sha: string; html_url: string; commit: { message: string; author: { date: string } | null } };

export type RepoDetail = {
  readme: string | null;
  languages: Record<string, number>;
  commits: { sha: string; message: string; date: string; url: string }[];
};

export class NotFound extends Error {}

export async function fetchRepoDetail(name: string, token?: string): Promise<RepoDetail> {
  if (!SAFE_NAME.test(name)) throw new NotFound(name);
  const base = `https://api.github.com/repos/${USER}/${encodeURIComponent(name)}`;
  const headers: Record<string, string> = { Accept: "application/vnd.github+json", "User-Agent": "kutluhangul.com" };
  if (token) headers.Authorization = `Bearer ${token}`;

  const get = async (path: string, accept?: string) => {
    const res = await fetch(`${base}${path}`, { headers: accept ? { ...headers, Accept: accept } : headers, signal: AbortSignal.timeout(8000) });
    if (res.status === 404) return null;
    if (res.status === 409) return null; // empty repository
    if (!res.ok) throw new Error(`GitHub ${res.status}`);
    return res;
  };

  const [readme, languages, commits] = await Promise.all([
    get("/readme", "application/vnd.github.raw+json"),
    get("/languages"),
    get("/commits?per_page=6"),
  ]);
  if (!languages) throw new NotFound(name);

  return {
    readme: readme ? (await readme.text()).slice(0, README_LIMIT) : null,
    languages: (await languages.json()) as Record<string, number>,
    commits: commits
      ? ((await commits.json()) as Commit[]).map((c) => ({
          sha: c.sha.slice(0, 7),
          message: c.commit.message.split("\n")[0],
          date: c.commit.author?.date ?? "",
          url: c.html_url,
        }))
      : [],
  };
}

export default async function handler(req: any, res: any) {
  const name = typeof req.query?.name === "string" ? req.query.name : "";
  try {
    const detail = await fetchRepoDetail(name, process.env.GITHUB_TOKEN);
    res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=604800");
    res.status(200).json(detail);
  } catch (err) {
    res.setHeader("Cache-Control", "no-store");
    if (err instanceof NotFound) res.status(404).json({ error: "not found" });
    else res.status(502).json({ error: (err as Error).message }); // the page falls back to the built copy
  }
}
