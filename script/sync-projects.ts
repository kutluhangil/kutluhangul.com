/**
 * Pulls the public repos from GitHub into `client/src/data/projects.snapshot.json` (first paint and
 * offline fallback), writes each repo's case file detail to `client/public/files/<slug>.json` when
 * a GitHub token is at hand, rewrites the sitemap, and with --snap screenshots the live sites into `client/public/projects`.
 * The home server re-shoots every site nightly (deploy/shots); the copies here are the fallback.
 *
 *   tsx script/sync-projects.ts            refresh snapshot + details
 *   tsx script/sync-projects.ts --snap     + screenshot sites that are new or pushed since their last shot
 *   tsx script/sync-projects.ts --snap --force   + re-shoot every site
 *   tsx script/sync-projects.ts --snap --only=Iteron,Pokedex   + re-shoot just these repos
 *   tsx script/sync-projects.ts --soft     never fail (used by `npm run build`)
 */
import { readFile, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { toCaseFiles, toProjects, type CaseFile, type RepoSnapshot } from "../client/src/lib/projects";
import { projectOverrides } from "../client/src/data/projects.overrides";
import { fetchRepoDetail } from "../api/repo";
import { fetchRepos, githubToken } from "./github";
import { shootSites } from "./shots";

const ROOT = path.resolve(import.meta.dirname, "..");
const SNAPSHOT = path.join(ROOT, "client/src/data/projects.snapshot.json");
const SHOTS = path.join(ROOT, "client/public/projects");
const FILES = path.join(ROOT, "client/public/files");
const SITEMAP = path.join(ROOT, "client/public/sitemap.xml");
const ORIGIN = "https://www.kutluhangul.com";

const args = new Set(process.argv.slice(2));
const SOFT = args.has("--soft");
const FORCE = args.has("--force");
const ONLY = new Set(
  process.argv
    .find((a) => a.startsWith("--only="))
    ?.slice("--only=".length)
    .split(",")
    .filter(Boolean) ?? [],
);

const mtime = (file: string) => stat(file).then((s) => s.mtimeMs, () => null);

/** Due when missing, older than the last push, forced, or named with --only. */
async function due(file: string, f: CaseFile) {
  if (ONLY.size) return ONLY.has(f.repo);
  const age = await mtime(file);
  return FORCE || age === null || Date.parse(f.pushedAt) > age;
}

async function localShots(): Promise<string[]> {
  const files = await readdir(SHOTS).catch(() => [] as string[]);
  return files.filter((f) => f.endsWith(".webp")).map((f) => f.replace(/\.webp$/, "")).sort();
}

async function writeDetails(files: CaseFile[], token: string) {
  const todo = [];
  for (const f of files) if (await due(path.join(FILES, `${f.slug}.json`), f)) todo.push(f);
  console.log(`details: ${todo.length} of ${files.length} due`);

  const queue = [...todo];
  const worker = async () => {
    for (let f = queue.shift(); f; f = queue.shift()) {
      try {
        const detail = await fetchRepoDetail(f.repo, token);
        await writeFile(path.join(FILES, `${f.slug}.json`), JSON.stringify(detail));
      } catch (err) {
        console.warn(`  ✗ ${f.slug}: ${(err as Error).message}`);
      }
    }
  };
  await Promise.all(Array.from({ length: 6 }, worker));
}

async function snap(files: CaseFile[]) {
  const sites = toProjects(files, projectOverrides);
  const jobs = [];
  for (const p of sites) if (await due(path.join(SHOTS, `${p.slug}.m.webp`), p)) jobs.push(p);
  console.log(`screenshots: ${jobs.length} of ${sites.length} due`);
  if (jobs.length === 0) return;
  const failed = await shootSites(jobs, SHOTS, projectOverrides.shotDelay);
  if (failed.length) console.warn(`failed: ${failed.join(", ")} (they fall back to the remote screenshot service)`);
}

/** The pages plus one case file per repo, in both languages, so search engines find every file. */
async function writeSitemap(files: CaseFile[]) {
  const today = new Date().toISOString().slice(0, 10);
  const pages = [
    { loc: "/", lastmod: today, priority: "1.0" },
    { loc: "/blog", lastmod: today, priority: "0.6" },
    { loc: "/work", lastmod: today, priority: "0.8" },
    { loc: "/about", lastmod: today, priority: "0.8" },
    { loc: "/now", lastmod: today, priority: "0.5" },
    { loc: "/uses", lastmod: today, priority: "0.5" },
    ...files.map((f) => ({ loc: `/work/${f.slug}`, lastmod: f.pushedAt.slice(0, 10), priority: f.url ? "0.7" : "0.5" })),
  ];
  const urls = pages.flatMap(({ loc, lastmod, priority }) => {
    const address = { en: `${ORIGIN}${loc}`, tr: `${ORIGIN}/tr${loc === "/" ? "" : loc}` };
    const alternates = Object.entries(address).map(([lang, href]) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${href}"/>`).join("");
    return Object.values(address).map((href) => `  <url><loc>${href}</loc>${alternates}<lastmod>${lastmod}</lastmod><priority>${priority}</priority></url>`);
  });
  await writeFile(SITEMAP, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`);
}

async function main() {
  const token = githubToken();
  const repos = await fetchRepos(token);
  const files = toCaseFiles(repos, [], projectOverrides);

  if (token) await writeDetails(files, token);
  else console.log("details: skipped (no GitHub token)");
  if (args.has("--snap")) await snap(files);
  await writeSitemap(files);

  const snapshot: RepoSnapshot = { generatedAt: new Date().toISOString(), repos, shots: await localShots() };
  await writeFile(SNAPSHOT, `${JSON.stringify(snapshot, null, 2)}\n`);

  const cards = toProjects(toCaseFiles(repos, snapshot.shots, projectOverrides), projectOverrides).length;
  console.log(`snapshot: ${repos.length} repos → ${files.length} case files, ${cards} live sites, ${snapshot.shots.length} local screenshots`);
}

main().catch(async (err) => {
  const kept = await readFile(SNAPSHOT, "utf8").then(() => true, () => false);
  console.warn(`projects sync failed: ${(err as Error).message}${kept ? " — keeping the existing snapshot" : ""}`);
  process.exit(SOFT && kept ? 0 : 1);
});
