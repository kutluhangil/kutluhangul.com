/** GitHub reads shared by the sync script and the home server's screenshot job. */
import { execFileSync } from "node:child_process";
import { GITHUB_USER, type Repo } from "../client/src/lib/projects";

type GitHubRepo = Omit<Repo, "license" | "topics"> & {
  fork: boolean;
  private: boolean;
  topics?: string[];
  license: { spdx_id: string } | null;
};

/** GITHUB_TOKEN, else the GitHub CLI's login, else none (60 calls an hour is enough for the list). */
export function githubToken(): string | undefined {
  if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN;
  try {
    return execFileSync("gh", ["auth", "token"], { stdio: ["ignore", "pipe", "ignore"] }).toString().trim() || undefined;
  } catch {
    return undefined;
  }
}

const toRepo = (r: GitHubRepo): Repo => ({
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
});

/** Public, non-fork repos of the site's owner, sorted by name. */
export async function fetchRepos(token?: string): Promise<Repo[]> {
  const headers: Record<string, string> = { Accept: "application/vnd.github+json", "User-Agent": "kutluhangul.com-sync" };
  if (token) headers.Authorization = `Bearer ${token}`;

  const repos: GitHubRepo[] = [];
  for (let page = 1; ; page++) {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?type=owner&per_page=100&page=${page}`, { headers });
    if (!res.ok) throw new Error(`GitHub ${res.status} ${res.statusText}`);
    const batch = (await res.json()) as GitHubRepo[];
    repos.push(...batch);
    if (batch.length < 100) break;
  }
  return repos
    .filter((r) => !r.fork && !r.private)
    .map(toRepo)
    .sort((a, b) => a.name.localeCompare(b.name));
}
