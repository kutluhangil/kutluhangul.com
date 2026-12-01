// Live project list for the deck: GitHub's public repos, trimmed to the `Repo` shape in
// client/src/lib/projects.ts. The CDN keeps a copy for 30 minutes, so a new repo with a
// homepage reaches the site within half an hour and GitHub sees at most two calls an hour.
// Optional GITHUB_TOKEN raises GitHub's rate limit; the site works without it.

const USER = "kutluhangil";

type GitHubRepo = {
  name: string;
  description: string | null;
  homepage: string | null;
  html_url: string;
  default_branch: string;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  license: { spdx_id: string } | null;
  created_at: string;
  pushed_at: string;
  archived: boolean;
  fork: boolean;
  private: boolean;
};

export default async function handler(_req: any, res: any) {
  const headers: Record<string, string> = { Accept: "application/vnd.github+json", "User-Agent": "kutluhangul.com" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

  try {
    const repos: GitHubRepo[] = [];
    for (let page = 1; ; page++) {
      const r = await fetch(`https://api.github.com/users/${USER}/repos?type=owner&per_page=100&page=${page}`, { headers, signal: AbortSignal.timeout(8000) });
      if (!r.ok) throw new Error(`GitHub ${r.status}`);
      const batch = (await r.json()) as GitHubRepo[];
      repos.push(...batch);
      if (batch.length < 100) break;
    }

    res.setHeader("Cache-Control", "public, s-maxage=1800, stale-while-revalidate=86400");
    res.status(200).json({
      generatedAt: new Date().toISOString(),
      repos: repos
        .filter((r) => !r.fork && !r.private)
        .map((r) => ({
          name: r.name,
          description: r.description,
          homepage: r.homepage,
          html_url: r.html_url,
          default_branch: r.default_branch,
          language: r.language,
          topics: r.topics ?? [],
          stargazers_count: r.stargazers_count,
          license: r.license?.spdx_id ?? null,
          created_at: r.created_at,
          pushed_at: r.pushed_at,
          archived: r.archived,
        })),
    });
  } catch (err) {
    // the page falls back to the snapshot it was built with
    res.setHeader("Cache-Control", "no-store");
    res.status(502).json({ error: (err as Error).message });
  }
}
