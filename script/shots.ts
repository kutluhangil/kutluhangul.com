/**
 * Screenshots of the live sites, shared by `script/sync-projects.ts` (local, into the repo)
 * and the nightly job on the home server (`deploy/shots`).
 * Each site gets `<slug>.webp` (desktop, 1440×810) and `<slug>.m.webp` (phone, 390×780 @2x).
 */
import { mkdir, rename } from "node:fs/promises";
import path from "node:path";
import type { PortfolioProject } from "../client/src/lib/projects";

const SETTLE_MS = 4000; // intros and fade-ins finish before the shot
// the home server has no GPU: WebGL pages render in software, so it shoots fewer at a time
const CONCURRENCY = Number(process.env.SHOTS_CONCURRENCY ?? 3);
const SHOT_TIMEOUT_MS = 60_000;

const VIEWS = [
  { suffix: "", width: 1440, viewport: { width: 1440, height: 810 }, scale: 1, mobile: false },
  { suffix: ".m", width: 520, viewport: { width: 390, height: 780 }, scale: 2, mobile: true },
] as const;

export type ShotJob = Pick<PortfolioProject, "slug" | "url" | "repo">;

/** Shoots every job in both views into `outDir`; returns the slugs that failed (their older shot, if any, stays). */
export async function shootSites(jobs: ShotJob[], outDir: string, delays: Record<string, number> = {}): Promise<string[]> {
  const { chromium } = await import("playwright");
  const sharp = (await import("sharp")).default;
  await mkdir(outDir, { recursive: true });

  const browser = await chromium.launch();
  const failed = new Set<string>();

  for (const view of VIEWS) {
    const queue = [...jobs];
    const worker = async () => {
      for (let job = queue.shift(); job; job = queue.shift()) {
        // a context per site, so one heavy WebGL page cannot stall the shots after it
        const context = await browser.newContext({
          viewport: view.viewport,
          deviceScaleFactor: view.scale,
          isMobile: view.mobile,
          hasTouch: view.mobile,
          locale: "en-US",
          colorScheme: "light",
        });
        const page = await context.newPage();
        try {
          await page.goto(job.url, { waitUntil: "load", timeout: 30_000 });
          await page.waitForLoadState("networkidle", { timeout: 8_000 }).catch(() => {});
          await page.waitForTimeout(SETTLE_MS + (delays[job.repo] ?? 0));
          const png = await page.screenshot({ type: "png", timeout: SHOT_TIMEOUT_MS });
          const file = path.join(outDir, `${job.slug}${view.suffix}.webp`);
          // written aside and moved into place, so a server never hands out half a file
          await sharp(png).resize({ width: view.width }).webp({ quality: 74 }).toFile(`${file}.tmp`);
          await rename(`${file}.tmp`, file);
          console.log(`  ✓ ${job.slug}${view.suffix}`);
        } catch (err) {
          failed.add(job.slug);
          console.warn(`  ✗ ${job.slug}${view.suffix}: ${(err as Error).message.split("\n")[0]}`);
        } finally {
          await context.close();
        }
      }
    };
    await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  }

  await browser.close();
  return [...failed];
}
