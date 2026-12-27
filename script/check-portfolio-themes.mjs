// Build with `npm run build`, then run `node script/check-portfolio-themes.mjs` from the project root.
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { extname, resolve } from "node:path";
import { chromium } from "playwright";

const origin = "https://portfolio.test";
const root = resolve("dist/public");
const mime = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
// what index.html is on the host: /tr has a page of its own
const shell = (pathname) => resolve(root, /^\/tr(\/|$)/.test(pathname) ? "tr/index.html" : "index.html");
const days = Array.from({ length: 52 * 7 }, (_, i) => ({ date: new Date(Date.UTC(2026, 0, i + 1)).toISOString().slice(0, 10), count: i % 9 }));
const browser = await chromium.launch({ headless: true, args: ["--enable-unsafe-swiftshader"] });
const errors = [];

/** A fresh visitor, with the built site served from disk and every other origin cut off. */
async function visit(options) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, ...options });
  await context.route("**/*", (route) => {
    const { origin: from, pathname } = new URL(route.request().url());
    if (from !== origin) return route.abort();
    if (pathname === "/api/contributions") return route.fulfill({ json: { days } });
    if (pathname.startsWith("/api/")) return route.fulfill({ status: 503 });
    let file = resolve(root, `.${pathname}`);
    if (!extname(file)) file = existsSync(`${file}/index.html`) ? `${file}/index.html` : shell(pathname);
    return existsSync(file) ? route.fulfill({ path: file, contentType: mime[extname(file)] }) : route.fulfill({ status: 404 });
  });
  const page = await context.newPage();
  page.setDefaultTimeout(12_000);
  page.on("pageerror", (error) => errors.push(error.message));
  return page;
}

const theme = (page) => page.evaluate(() => document.documentElement.dataset.theme);
const near = (page, id) => page.waitForFunction((el) => Math.abs(document.getElementById(el).getBoundingClientRect().top - 88) < 60, id);
const fits = (page) => page.waitForFunction(() => document.documentElement.scrollWidth === window.innerWidth);

const checks = {
  async "theme follows the system, then the visitor"() {
    const page = await visit({ colorScheme: "dark" });
    await page.goto(origin);
    assert.equal(await theme(page), "dark");
    await page.locator(".hero-badge").waitFor();
    await page.getByRole("button", { name: "Switch to the light theme" }).click();
    await page.getByText("See what your AI coding tools really use").waitFor();
    assert.equal(await theme(page), "light");
    await page.reload();
    assert.equal(await theme(page), "light");
    await page.getByRole("button", { name: "Close the news" }).click();
    await page.reload();
    await page.locator(".hero").waitFor();
    assert.equal(await page.locator(".announcement").count(), 0);
    // the theme that no longer exists falls back to the system's
    await page.evaluate(() => localStorage.setItem("portfolio-theme", "orange"));
    await page.reload();
    assert.equal(await theme(page), "dark");
  },

  async "the headline changes, its words fall and can be thrown"() {
    for (const [path, first, second] of [["/", "I turn ideas into", "is good service"], ["/tr", "Fikirleri çalışan", "iyi hizmettir"]]) {
      const page = await visit();
      await page.goto(origin + path);
      const height = () => page.locator(".hero-copy").evaluate((el) => el.offsetHeight);
      const said = (text) => page.waitForFunction((t) => [...document.querySelectorAll(".hero-title [data-word]")].map((w) => w.textContent).join(" ").includes(t), text);
      await said(first);
      const before = await height();
      await said(second);
      assert.equal(await height(), before);
      assert.ok((await page.locator("h1").innerText()).length > 0);
      const word = page.locator(".fall-tag[data-spoken]").first();
      const y = async () => (await word.boundingBox()).y;
      await page.waitForFunction(() => {
        const shelf = document.querySelector(".hero-copy").getBoundingClientRect();
        const first = document.querySelector(".fall-tag[data-spoken]");
        return first && first.getBoundingClientRect().bottom > shelf.bottom - 140;
      });
      await page.waitForTimeout(1500); // it comes to rest
      const rest = await y();
      const box = await word.boundingBox();
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
      await page.mouse.down();
      await page.mouse.move(box.x + 60, box.y - 260, { steps: 8 });
      await page.waitForTimeout(400);
      assert.ok((await y()) < rest - 120, "a held word follows the pointer");
      await page.mouse.up();
      await page.waitForFunction((from) => document.querySelector(".fall-tag[data-spoken]").getBoundingClientRect().y > from - 60, rest);
      // full-page fall-zone spans down to the footer
      const zoneCoversFooter = await page.evaluate(() => {
        const z = document.querySelector(".fall-zone").getBoundingClientRect();
        const f = document.querySelector("footer").getBoundingClientRect();
        return z.bottom >= f.bottom - 2;
      });
      assert.ok(zoneCoversFooter, "fall-zone spans down to the footer");
      await page.context().close();
    }
  },

  async "on a phone the words slide the way it is tilted"() {
    const page = await visit({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
    await page.goto(origin);
    await page.locator('.fall-tag[data-tone="hint"]').waitFor();
    await page.waitForTimeout(1500);
    const middle = () => page.evaluate(() => {
      const xs = [...document.querySelectorAll('.fall-tag:not([data-spoken])')].map((t) => t.getBoundingClientRect()).map((r) => r.x + r.width / 2);
      return xs.reduce((a, b) => a + b) / xs.length;
    });
    const tilt = async (gamma) => {
      await page.evaluate((g) => dispatchEvent(new DeviceOrientationEvent("deviceorientation", { alpha: 0, beta: 25, gamma: g })), gamma);
      await page.waitForTimeout(1200);
      return middle();
    };
    const left = await tilt(-60);
    const right = await tilt(60);
    assert.ok(right > left + 40, `${left} → ${right}`);
    await fits(page);
  },

  async "the footer has every app, stores first, and the home page the year on GitHub"() {
    const page = await visit();
    await page.goto(origin);
    const links = await page.locator(".app-names a").evaluateAll((all) => all.map((a) => a.href));
    assert.equal(links.length, 18);
    assert.ok(links.slice(0, 3).every((href) => /play\.google\.com|apps\.apple\.com/.test(href)));
    for (const src of await page.locator(".app-names img").evaluateAll((all) => all.map((i) => new URL(i.src).pathname))) assert.ok(existsSync(resolve(root, `.${src}`)), src);
    const logo = page.locator(".app-names img").nth(4);
    assert.equal(await logo.evaluate((el) => getComputedStyle(el).opacity), "0");
    await page.locator(".app-names a").nth(4).hover();
    await page.waitForFunction((el) => getComputedStyle(el).opacity === "1", await logo.elementHandle());
    await page.getByText("A year on GitHub").first().waitFor();
    await page.locator('.app-names a[aria-label^="Rainwend"]').click();
    await near(page, "apps");
    await page.getByRole("heading", { name: "Rainwend" }).waitFor();
    await page.locator('footer a[href="/#work"]').click();
    await near(page, "work");
  },

  async "a tab left open across a deploy loads the new version, once"() {
    const page = await visit();
    await page.goto(origin);
    await page.locator('footer a[href="/uses"]').waitFor();
    let gone = 0;
    // the host answers a missing file with the page itself
    await page.route("**/assets/Uses-*.js", (route) => (gone++ ? route.fallback() : route.fulfill({ path: shell("/"), contentType: "text/html" })));
    await page.locator('footer a[href="/uses"]').click();
    await page.getByRole("heading", { name: "The desk, the tools." }).waitFor();
    assert.equal(new URL(page.url()).pathname, "/uses");
    assert.ok(gone >= 2);
    // the one failure this check caused itself
    const own = errors.findIndex((message) => /dynamically imported module.*\/Uses-/.test(message));
    if (own >= 0) errors.splice(own, 1);
  },

  async "desktop apps run in the window, phone apps in the phone"() {
    const page = await visit();
    await page.goto(origin);
    const desktop = page.locator(".device-desktop iframe");
    const phone = page.locator(".device-phone iframe");
    await page.locator("#apps").scrollIntoViewIfNeeded();
    await desktop.waitFor();
    await phone.waitFor();
    assert.match(await desktop.getAttribute("src"), /burnrate/);
    await page.getByRole("tab", { name: "SubSense" }).click();
    await page.locator('.device-phone iframe[src*="subsense"]').waitFor();
    assert.match(await desktop.getAttribute("src"), /burnrate/);
    await page.getByRole("tab", { name: "Pulse" }).click();
    await page.locator('.device-desktop iframe[src*="pulse"]').waitFor();
    await page.getByRole("button", { name: "Play the tour" }).waitFor();
    const screens = page.locator(".apps-screen");
    await screens.nth(1).click();
    assert.equal(await screens.nth(1).getAttribute("aria-current"), "true");
    await page.getByRole("tab", { name: "Pulse" }).press("ArrowRight");
    assert.equal(await page.getByRole("tab", { name: "Lunula" }).getAttribute("aria-selected"), "true");
  },

  async "sites, repositories, about and old links"() {
    const page = await visit();
    await page.goto(origin);
    const deck = page.getByRole("region", { name: "Projects", exact: true });
    await deck.evaluate((el) => window.scrollTo({ top: el.offsetTop + el.offsetHeight, behavior: "instant" }));
    await deck.locator("article").last().waitFor();
    assert.equal(await deck.locator("article").count(), 6);
    await page.getByRole("link", { name: /^All \d+ sites/ }).click();
    await page.waitForURL("**/work?show=live");
    assert.equal(await page.getByRole("button", { name: /^Live sites/ }).getAttribute("aria-pressed"), "true");
    await page.locator('main a[href^="/work/"]').first().click();
    await page.waitForURL("**/work/*");
    for (const [from, to] of [["/#files", "/work"], ["/#certificate", "/about"], ["/#notes", "/blog"], ["/workshop", "/work"]]) {
      await page.goto("about:blank");
      await page.goto(origin + from);
      await page.waitForURL(`**${to}`);
    }
    await page.goto(`${origin}/about`);
    await page.locator("main canvas").first().waitFor();
  },

  async "Turkish and English, each at its own address"() {
    const page = await visit();
    await page.goto(`${origin}/work?show=live`);
    await page.getByRole("link", { name: "Türkçe" }).click();
    await page.waitForURL("**/tr/work?show=live");
    assert.equal(await page.evaluate(() => document.documentElement.lang), "tr");
    assert.match(await page.title(), /^Repolar/);
    await page.locator('main a[href^="/tr/work/"]').first().click();
    await page.waitForURL("**/tr/work/*");
    // the choice is remembered for the plain address, and undone the same way
    await page.goto(origin);
    await page.waitForURL("**/tr");
    await page.locator('.device-desktop iframe[src*="lang=tr"]').waitFor();
    await page.getByRole("link", { name: "English" }).click();
    await page.waitForURL(`${origin}/`);
    await page.reload();
    assert.equal(new URL(page.url()).pathname, "/");
    // a browser that speaks Turkish starts in Turkish, wherever it lands
    const turkish = await visit({ locale: "tr-TR" });
    await turkish.goto(`${origin}/about`);
    await turkish.waitForURL("**/tr/about");
    const html = await (await turkish.goto(`${origin}/tr`)).text();
    assert.match(html, /<html lang="tr">/);
    assert.match(html, /rel="canonical" href="https:\/\/www\.kutluhangul\.com\/tr"/);
  },

  async "changing the theme plays once and leaves nothing behind"() {
    const page = await visit({ colorScheme: "light" });
    await page.goto(origin);
    for (const [name, next] of [["Switch to the dark theme", "dark"], ["Switch to the light theme", "light"]]) {
      await page.getByRole("button", { name }).click();
      await page.waitForFunction((to) => document.documentElement.dataset.shift === to, next);
      await page.waitForFunction(() => !document.documentElement.dataset.shift);
      assert.equal(await theme(page), next);
      assert.equal(await page.locator(".theme-edge").count(), 0);
    }
  },

  async "menu icons, and LinkedIn without its widget"() {
    const page = await visit();
    await page.goto(origin);
    const repos = page.locator("#site-nav").getByRole("link", { name: "Repos" });
    const width = (await repos.boundingBox()).width;
    await repos.hover();
    await page.waitForFunction(() => getComputedStyle(document.querySelector('#site-nav a[href="/work"] svg')).opacity === "1");
    assert.equal((await repos.boundingBox()).width, width);
    await page.locator("#linkedin").scrollIntoViewIfNeeded();
    await page.locator("#linkedin .site-card").waitFor();
    for (const place of ["header", "footer", "#linkedin"]) assert.ok(await page.locator(`${place} a[href*="linkedin.com/in/"]`).count());
  },

  async "phone: one device, menu, no sideways scroll"() {
    for (const colorScheme of ["light", "dark"]) {
      const page = await visit({ colorScheme, viewport: { width: 390, height: 844 } });
      await page.goto(origin);
      await page.locator(".device").waitFor();
      assert.equal(await page.locator(".device").count(), 1);
      await fits(page);
      const menu = page.getByRole("button", { name: "Open menu" });
      await menu.click();
      await page.keyboard.press("Escape");
      await menu.click();
      await page.locator("#site-nav").getByRole("link", { name: "Contact" }).click();
      await near(page, "contact");
      // LinkedIn is blocked here and gives up right after the jump; the form must not move
      await page.locator("#linkedin .site-card").waitFor();
      await near(page, "contact");
      await page.setViewportSize({ width: 320, height: 650 });
      await fits(page);
      for (const path of ["/work", "/about", "/blog", "/now", "/uses", "/tr", "/tr/work", "/tr/about"]) {
        await page.goto(origin + path);
        await page.locator("h1").waitFor();
        await fits(page);
      }
    }
  },

  async "reduced motion: the tour stands still"() {
    const page = await visit({ reducedMotion: "reduce", colorScheme: "dark" });
    await page.goto(origin);
    await page.locator(".black-hole canvas[data-ready]").first().waitFor({ state: "attached" });
    await page.locator("#apps").scrollIntoViewIfNeeded();
    await page.waitForTimeout(7500);
    assert.equal(await page.locator(".apps-screen").first().getAttribute("aria-current"), "true");
  },

  async "glyph mound app banner cycles desktop and phone apps without mic controls, plus AI quotes and vault notes"() {
    const page = await visit({ colorScheme: "light" });
    await page.goto(origin);
    const banner = page.locator(".announcement");
    await banner.waitFor();
    assert.equal(await banner.locator("canvas").count(), 1);
    // no microphone/dictation button inside the banner
    assert.equal(await banner.getByRole("button", { name: /dictation|transcribing/i }).count(), 0);
    assert.equal(await banner.locator(".announcement-desktop").count(), 1);
    // step to Perde (desktop), then PriceSpawn (phone frame)
    await banner.getByRole("button", { name: "More apps" }).click();
    await banner.getByText(/Apple TV cinema with Perde/).waitFor();
    await banner.getByRole("button", { name: "More apps" }).click();
    await banner.locator(".announcement-chip", { hasText: "PriceSpawn" }).waitFor();
    await banner.locator(".announcement-phone").waitFor();
    // verify all 17 generated preview files exist in build output
    for (const slug of ["perde", "pulse", "lunula", "screendrop", "pricespawn", "subsense", "hafizamda", "rainwend", "farchime", "sepetim", "akrabam", "kirakanit", "sesver", "liftgenius", "vakti", "rafca", "echomap"]) {
      assert.ok(existsSync(resolve(root, `images/previews/${slug}.webp`)), `missing preview ${slug}`);
    }
    // AI quotes sit above "All N sites"
    const quotes = page.locator(".ai-quotes");
    await quotes.scrollIntoViewIfNeeded();
    await quotes.getByText(/Sam Altman/).waitFor();
    // new vault notes appear in Notes section and open on /blog
    const notes = page.locator('[aria-labelledby="notes-title"] li');
    assert.equal(await notes.count(), 6);
    await page.getByText("Turning a 2012 Mac mini into My Own Home Cloud").waitFor();
    // solid physical obstacles cover every major section and keep footer app names unobstructed
    const solidCount = await page.locator("[data-solid]").count();
    assert.ok(solidCount >= 18, `expected >= 18 solid colliders, got ${solidCount}`);
    assert.equal(await page.locator("[data-solid-sticky]").count(), 1);
    await fits(page);
  },
};

const results = await Promise.allSettled(Object.values(checks).map((run) => run()));
await browser.close();
results.forEach((r, i) => console.log(r.status === "fulfilled" ? "PASS" : "FAIL", Object.keys(checks)[i], r.reason?.message ?? ""));
assert.deepEqual(errors, []);
if (results.some((r) => r.status === "rejected")) process.exit(1);
