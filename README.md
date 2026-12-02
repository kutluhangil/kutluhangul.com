<div align="center">

<img src="docs/media/hero.svg" alt="K.Gül — a portfolio written like a notebook: a typed headline, a highlighter stroke and live sites stacking up as cards" width="100%">

<p>
  <a href="https://www.kutluhangul.com/"><img alt="Live" src="https://img.shields.io/badge/live-kutluhangul.com-ffae21?style=for-the-badge&labelColor=14100c"></a>
  <img alt="React" src="https://img.shields.io/badge/React%2018-TypeScript-b4332a?style=for-the-badge&labelColor=14100c">
  <img alt="Motion" src="https://img.shields.io/badge/Motion-scroll%20deck-5a9a4e?style=for-the-badge&labelColor=14100c">
  <img alt="GitHub" src="https://img.shields.io/badge/GitHub-synced-ffae21?style=for-the-badge&labelColor=14100c">
</p>

<p><em>My portfolio, written like a notebook: one typewriter face on paper and a highlighter.<br>
Every app I have shipped runs in one window that turns into each of them, every site is a card in the deck, and every repository has its own case file. GitHub keeps both up to date.</em></p>

<a href="https://www.kutluhangul.com/"><img src="docs/screenshots/01-hero.webp" alt="The hero: the typed headline, the experience badges and an index of the apps" width="100%"></a>

</div>

<img src="docs/media/divider.svg" width="100%" alt="">

## A portfolio that keeps itself current

A portfolio goes stale the week after it ships. This one reads my GitHub instead of a hand-written list:

- A **public repo** becomes a **case file**: what it is for (the repo description), what it is built with (the language mix), its README, its latest commits.
- A public repo **with a homepage** also becomes a **card in the deck**, with a screenshot of the live site.
- Updating a repo updates its card and its file. Nobody has to redeploy the site.

> GitHub is the single source of truth. The only hand-kept file is `client/src/data/projects.overrides.ts`: what to hide, what to show first, a name or link to correct.

<table>
  <tr>
    <td width="33%"><img src="docs/screenshots/02-deck.webp" alt="The deck of live sites"></td>
    <td width="33%"><img src="docs/screenshots/03-files.webp" alt="The case files index"></td>
    <td width="33%"><img src="docs/screenshots/04-case-file.webp" alt="One case file"></td>
  </tr>
  <tr>
    <td align="center"><code>/#work</code> · live sites stack as you scroll</td>
    <td align="center"><code>/#files</code> · search, filter, sort every repo</td>
    <td align="center"><code>/work/:slug</code> · README, stack and commits</td>
  </tr>
</table>

<img src="docs/media/divider.svg" width="100%" alt="">

## Features

| | |
|---|---|
| **Notebook hero** | A greeting types itself, then docks into the ruled nav. The headline gets a marker stroke, and the right half is an index of the apps: each line opens its app below. |
| **Apps** | Eleven Mac, Linux and phone apps, each running as a working copy you can click through, like the tour on the Perde site. Perde and Pulse are their own sites' tours, QuotaDeck and SubSense are the real apps built on demo data, the rest are copies drawn from each app's source (ScreenDrop's ripple is its Metal shader ported to WebGL). Pick one and the frame morphs (a Mac window into a phone and back) while a scan line sweeps down; chapters play by themselves, a dock of icons jumps to any of them, and a platform switch flips macOS / Windows / Linux or iOS / Android. |
| **Experience badges** | Hotels, Amazon and ReBuildReBreak open a small card with the role and the years. |
| **The deck** | Every live site as a full-width card that stacks as you scroll. Only the cards near the viewport are rendered. |
| **Phone screenshots** | On small screens the cards switch to a portrait shot of each site, taken at 390 × 780. |
| **Case files** | Every public repo in one searchable drawer, with live/code-only and language filters and three sort orders. |
| **Case file page** | Facts (repo, status, started, last push, license, stars, topics), a language bar, the rendered README and the latest commits. |
| **README rendering** | Raw HTML is allowed through a sanitizer. Relative images go through jsDelivr, so SVG heroes draw. |
| **About and path** | The story, a taped photo, live counts, the path from 2009 to today, and the GoIT team projects. |
| **Toolkit and credentials** | Four groups of tools, and the GoIT certificate as an index card. |
| **Notes, Now, Uses** | Writing, current focus and the desk, all in the same notebook. |
| **Contact** | A form that posts to Web3Forms and falls back to the email address if sending fails. |
| **Live presence** | The footer shows how many people are reading right now and the total visits. |
| **Old links** | `/workshop` and `/workshop/:name` redirect to the case files. |

<img src="docs/media/divider.svg" width="100%" alt="">

## How the data moves

```mermaid
flowchart LR
  GH[(GitHub API<br/>kutluhangil)] -->|every 30 min, CDN-cached| P[api/projects]
  GH -->|README · languages · commits, 1 h| R[api/repo]
  GH -->|on every build| S[script/sync-projects.ts]
  S --> SNAP[projects.snapshot.json<br/>first paint]
  S --> FILES[public/files/*.json<br/>case file fallback]
  S --> MAP[sitemap.xml]
  SRV[home server<br/>nightly Playwright] --> SHOTS[shots.kutluhangil.dev<br/>index.json + WebP]
  P --> SITE[the site]
  R --> SITE
  SNAP --> SITE
  FILES --> SITE
  SHOTS --> SITE
```

| Layer | What it does |
|---|---|
| `api/projects.ts` | Live repo list, trimmed to the fields the site uses. Cached at the edge for 30 minutes, so a new repo shows up within half an hour. |
| `api/repo.ts` | One repo's README, language bytes and last six commits. Cached for an hour and served stale for a week while it refreshes. |
| `script/sync-projects.ts` | Runs before every build. Writes the snapshot (first paint and offline fallback), the per-repo detail files when a GitHub token is around, and the sitemap. With `--snap` it also screenshots the live sites. |
| `deploy/shots` | A Docker job on my home server that screenshots every live site each night at 03:30, desktop and phone, and serves them through Cloudflare Tunnel with a content-hash index. |
| Fallbacks | Server shot → the copy shipped with the build → a remote screenshot service. Live API → the built snapshot. |

<img src="docs/media/divider.svg" width="100%" alt="">

## Pages

| Route | Page |
|---|---|
| `/` | Hero, apps, the deck, case files, about and path, toolkit, credentials, notes, contact |
| `/work/:slug` | One repository's case file |
| `/blog` | Notes, filterable by category |
| `/now` | What I am focused on right now |
| `/uses` | Hardware, editor, shipping and stack |

<img src="docs/media/divider.svg" width="100%" alt="">

## Türkçe özet

**kutluhangul.com**, defter temalı kişisel portfolyo sitem: daktilo yazısı, kâğıt dokusu ve fosforlu kalem. Mac, Linux ve telefon uygulamalarım tek bir pencerede, her biri tıklanabilir çalışan bir kopya olarak: Perde ve Pulse kendi sitelerinin turları, QuotaDeck ve SubSense demo verisiyle derlenmiş gerçek uygulamalar, kalanlar uygulamanın kaynağından birebir çizilmiş kopyalar. Bir uygulama seçince pencere ona dönüşüyor, bölümler kendiliğinden ilerliyor. Yayındaki her sitem kaydırdıkça üst üste dizilen bir kart, her açık depom da arama ve filtreyle gezilebilen bir proje dosyası olarak görünüyor. Proje dosyasında README, dil oranları ve son commit'ler var. Veri doğrudan GitHub'dan geliyor: yeni bir repo açıp homepage eklediğimde site kendiliğinden güncelleniyor. Sitelerin ekran görüntülerini her gece ev sunucumdaki bir Docker işi alıyor.

<img src="docs/media/divider.svg" width="100%" alt="">

## Development

```sh
npm install
PORT=5180 npm run dev          # Express + Vite, serves /api/projects and /api/repo too
npm run check                  # tsc
npm run build                  # sync from GitHub, then build client and server

npm run projects:sync          # refresh snapshot, case file details, sitemap
npm run projects:snap          # + screenshot new or updated sites into client/public/projects
npm run projects:snap -- --force   # re-shoot every site

deploy/shots/deploy.sh         # build and start the screenshot job on the home server
deploy/shots/deploy.sh --now   # + shoot every site right away
```

Environment variable names: `VITE_WEB3FORMS_KEY` (contact form, a public form key), `GITHUB_TOKEN` (optional, raises GitHub's rate limit), `KV_REST_API_URL` and `KV_REST_API_TOKEN` (presence counter).

```
api/                    Vercel functions: projects, repo, presence
client/src/
  components/notebook/  every section of the notebook
  components/apps/      AppStage.tsx (the morphing window that runs each copy in an iframe)
  components/ui/        henry.tsx (hero), scroll-stacking-cards.tsx (deck)
  data/                 content.ts (all copy), apps.ts (the app tour), posts.tsx, projects.overrides.ts, projects.snapshot.json
  lib/projects.ts       GitHub repo → case file → deck card
  pages/                Home, CaseFile, Blog, Now, Uses
client/public/          apps/ (a working copy per app, _kit/tour.js the chapter bridge), hero avatars, site screenshots, case file fallbacks, sitemap
deploy/shots/           the nightly screenshot service (Docker + Cloudflare Tunnel)
script/                 sync-projects.ts, shots.ts, github.ts, build.ts
```

<div align="center">
<br>
<a href="https://github.com/kutluhangil"><img src="docs/media/signature.svg" width="100%" alt="Built by kutluhangil"></a>
<sub>Courier Prime on paper · the banner is an illustration of the site, its card names are examples.</sub>
</div>
