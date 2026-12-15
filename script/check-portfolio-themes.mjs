// Build with `node --import tsx script/build.ts`, then run from the project root.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { extname, resolve } from "node:path";
import { chromium } from "playwright";

const origin = "https://portfolio.test";
const root = resolve("dist/public");
const mime = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".webm": "video/webm" };
const browser = await chromium.launch({ headless: true, args: ["--single-process", "--no-zygote"] });

try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await context.grantPermissions(["clipboard-read", "clipboard-write"], { origin });
  const page = await context.newPage();
  page.setDefaultTimeout(9000);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.route("**/*", async (route) => {
    const requested = new URL(route.request().url());
    if (requested.origin !== origin) return route.abort();
    if (requested.pathname === "/api/contributions") {
      const days = Array.from({ length: 52 * 7 }, (_, i) => ({
        date: new Date(Date.UTC(2026, 0, i + 1)).toISOString().slice(0, 10), count: i % 9,
      }));
      return route.fulfill({ json: { days } });
    }
    if (requested.pathname.startsWith("/api/")) return route.fulfill({ status: 503 });
    let file = resolve(root, `.${requested.pathname}`);
    if (!extname(file) && !existsSync(`${file}/index.html`)) file = resolve(root, "index.html");
    else if (!extname(file)) file = resolve(file, "index.html");
    if (!existsSync(file)) return route.fulfill({ status: 404 });
    const range = route.request().headers().range;
    if (file.endsWith(".webm") && range) {
      const bytes = readFileSync(file);
      const start = Number(range.slice(6).split("-")[0]);
      return route.fulfill({
        status: 206,
        headers: { "Accept-Ranges": "bytes", "Content-Range": `bytes ${start}-${bytes.length - 1}/${bytes.length}` },
        contentType: "video/webm",
        body: bytes.subarray(start),
      });
    }
    return route.fulfill({ path: file, contentType: mime[extname(file)] });
  });

  const light = page.getByRole("button", { name: "Light", exact: true });
  const orange = page.getByRole("button", { name: "Orange", exact: true });
  await page.goto(origin, { waitUntil: "domcontentloaded" });
  await page.getByRole("heading", { name: /I turn ideas into/ }).waitFor();
  assert.equal(await light.getAttribute("aria-pressed"), "true");
  assert.equal(await page.evaluate(() => performance.getEntriesByType("resource").some((entry) => entry.name.includes("mainframe.webm"))), false);

  await orange.click();
  const hero = page.getByRole("region", { name: /Hey there/ });
  await hero.waitFor();
  const video = hero.locator("video");
  await page.mouse.move(128, 315);
  await page.waitForFunction(() => {
    const clip = document.querySelector("video");
    return clip.readyState >= 2 && clip.currentTime < 0.5 && !clip.seeking;
  });
  await page.mouse.move(1290, 650);
  await page.waitForFunction(() => {
    const clip = document.querySelector("video");
    return clip.currentTime > 3.4 && !clip.seeking;
  });
  assert.ok(await video.evaluate((clip) => clip.paused));
  const visiblePrompt = page.locator(".mainframe-prompt span[aria-hidden]").last();
  await page.waitForFunction((element) => element.textContent.endsWith("together?"), await visiblePrompt.elementHandle());

  await hero.getByRole("button", { name: "Copy email" }).click();
  await page.waitForFunction(() => document.querySelector(".mainframe-hero [role=status]").textContent.length > 0);
  assert.equal(await hero.getByRole("status").textContent(), "Email copied.");
  assert.match(await page.evaluate(() => navigator.clipboard.readText()), /^[^@]+@[^@]+$/);
  await hero.getByRole("button", { name: "Explore my apps" }).click();
  await page.getByRole("dialog", { name: "Choose an app" }).getByRole("link").nth(1).click();
  await page.waitForURL("**/#apps");
  await page.waitForFunction(() => Math.abs(document.getElementById("apps").getBoundingClientRect().top) < 30);

  const deck = page.getByRole("region", { name: "Projects", exact: true });
  assert.ok(await deck.locator("article").count() > 1);
  await deck.evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
  await deck.locator("a").first().waitFor();
  await deck.evaluate((el) => window.scrollBy({ top: el.offsetHeight, behavior: "instant" }));
  await deck.locator("article").last().waitFor();
  await deck.locator("article").first().waitFor({ state: "hidden" });
  await page.locator("#files a").first().click();
  await page.waitForURL("**/work/*");
  assert.equal(await orange.getAttribute("aria-pressed"), "true");
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.locator(".portfolio-page").waitFor();
  assert.equal(await orange.getAttribute("aria-pressed"), "true");
  assert.equal(await page.locator("html").getAttribute("data-portfolio-theme"), "orange");

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(origin, { waitUntil: "domcontentloaded" });
  await hero.waitFor();
  await video.waitFor();
  await page.waitForFunction((element) => element.textContent.endsWith("together?"), await visiblePrompt.elementHandle());
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 390);
  await hero.getByRole("button", { name: "Open navigation" }).click();
  const mobileMenu = page.getByRole("dialog", { name: "Explore" });
  await mobileMenu.waitFor();
  await mobileMenu.getByRole("link", { name: "Apps" }).press("Escape");
  await mobileMenu.waitFor({ state: "hidden" });
  await page.waitForFunction(() => document.activeElement?.getAttribute("aria-label") === "Open navigation");
  await hero.getByRole("button", { name: "Open navigation" }).click();
  await mobileMenu.getByRole("link", { name: "Contact" }).click();
  await page.waitForURL("**/#contact");
  await mobileMenu.waitFor({ state: "hidden" });
  await page.waitForFunction(() => Math.abs(document.getElementById("contact").getBoundingClientRect().top) < 30);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(origin, { waitUntil: "domcontentloaded" });
  await hero.waitFor();
  await video.waitFor();
  assert.match(await visiblePrompt.textContent(), /together\?$/);
  await page.setViewportSize({ width: 320, height: 650 });
  await page.waitForFunction(() => window.innerWidth === 320 && document.documentElement.scrollWidth === 320);
  await page.mouse.move(295, 350);
  assert.equal(await video.getAttribute("src"), null);
  await light.click();
  await page.getByRole("heading", { name: /I turn ideas into/ }).waitFor();
  assert.equal(await page.locator(".mainframe-video").count(), 0);
  await page.reload({ waitUntil: "domcontentloaded" });
  assert.equal(await light.getAttribute("aria-pressed"), "true");
  assert.deepEqual(errors, []);
  console.log("PASS: Light default, Orange persistence, video seeking, clipboard, app link, project deck, case route, mobile menu and reduced motion");
} finally {
  await browser.close();
}
