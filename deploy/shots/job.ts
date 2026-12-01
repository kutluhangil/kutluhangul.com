/**
 * Nightly screenshots for kutluhangul.com, run on the home server. Reads the public repos,
 * shoots every live site (desktop + phone) into /data, writes /data/index.json (name → content
 * hash, so the site can cache each image for good) and removes shots of sites that are gone.
 * Runs once at start when there is no index yet, then every night at SHOOT_AT (server time);
 * `--once` shoots right away and exits (deploy.sh --now).
 */
import { createHash } from "node:crypto";
import { readdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { toCaseFiles, toProjects, type ShotIndex } from "../../client/src/lib/projects";
import { projectOverrides } from "../../client/src/data/projects.overrides";
import { fetchRepos } from "../../script/github";
import { shootSites } from "../../script/shots";

const DATA = process.env.SHOTS_DIR ?? "/data";
const INDEX = path.join(DATA, "index.json");
const SHOOT_AT = process.env.SHOOT_AT ?? "03:30";

async function run() {
  const started = Date.now();
  const macOnly = new Set(projectOverrides.localShotsOnly);
  const sites = toProjects(toCaseFiles(await fetchRepos(process.env.GITHUB_TOKEN), [], projectOverrides), projectOverrides).filter(
    (s) => !macOnly.has(s.repo),
  );
  console.log(`${new Date().toISOString()} shooting ${sites.length} sites`);
  const failed = await shootSites(sites, DATA, projectOverrides.shotDelay);

  const keep = new Set(sites.flatMap((s) => [`${s.slug}.webp`, `${s.slug}.m.webp`]));
  const index: ShotIndex = {};
  for (const file of await readdir(DATA)) {
    if (!file.endsWith(".webp")) continue;
    if (!keep.has(file)) {
      await rm(path.join(DATA, file));
      continue;
    }
    const hash = createHash("sha1").update(await readFile(path.join(DATA, file))).digest("hex").slice(0, 10);
    index[file.replace(/\.webp$/, "")] = hash;
  }
  await writeFile(`${INDEX}.tmp`, JSON.stringify(index));
  await rename(`${INDEX}.tmp`, INDEX);
  console.log(`done in ${Math.round((Date.now() - started) / 1000)}s: ${Object.keys(index).length} shots${failed.length ? `, failed: ${failed.join(", ")}` : ""}`);
}

function msUntil(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  const next = new Date();
  next.setHours(h, m, 0, 0);
  if (next.getTime() <= Date.now()) next.setDate(next.getDate() + 1);
  return next.getTime() - Date.now();
}

async function safeRun() {
  try {
    await run();
  } catch (err) {
    console.error(`run failed: ${(err as Error).message}`); // the previous shots stay served
  }
}

if (process.argv.includes("--once")) {
  await safeRun();
  process.exit(0);
}

const hasIndex = await readFile(INDEX).then(() => true, () => false);
if (!hasIndex) await safeRun();
for (;;) {
  await new Promise((resolve) => setTimeout(resolve, msUntil(SHOOT_AT)));
  await safeRun();
}
