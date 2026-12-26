<div align="center">

<img src="docs/media/hero.svg" alt="K.Gül: a portfolio with two designs, a warm light one and a dark one in space, where the apps run inside a window and a phone" width="100%">

<p>
  <a href="https://www.kutluhangul.com/"><img alt="Live" src="https://img.shields.io/badge/live-kutluhangul.com-ff8a3d?style=for-the-badge&labelColor=030014"></a>
  <img alt="React" src="https://img.shields.io/badge/React%2018-TypeScript-ba9cff?style=for-the-badge&labelColor=030014">
  <img alt="WebGL" src="https://img.shields.io/badge/WebGL-black%20hole-7fd6a0?style=for-the-badge&labelColor=030014">
  <img alt="GitHub" src="https://img.shields.io/badge/GitHub-synced-ff8a3d?style=for-the-badge&labelColor=030014">
</p>

<p><em>My portfolio, in two designs that share nothing but the content: warm paper and a sunset by day, a black hole by night.<br>
Eighteen apps run in it as working copies, desktop ones in a window and phone ones in a phone, and GitHub keeps the rest up to date.</em></p>

<table>
  <tr>
    <td width="50%"><a href="https://www.kutluhangul.com/"><img src="docs/screenshots/01-light.webp" alt="The light design: a sunset, a serif headline and the apps in a window and a phone"></a></td>
    <td width="50%"><a href="https://www.kutluhangul.com/"><img src="docs/screenshots/02-dark.webp" alt="The dark design: a black hole rising behind the same window and phone"></a></td>
  </tr>
</table>

</div>

<img src="docs/media/divider.svg" width="100%" alt="">

## A portfolio that keeps itself current

A portfolio goes stale the week after it ships. This one reads my GitHub instead of a hand-written list:

- A **public repo** gets **its own page**: what it is for (the repo description), what it is built with (the language mix), its README, its latest commits.
- A public repo **with a homepage** also becomes a **card in the deck**, with a screenshot of the live site.
- Updating a repo updates its card and its page. Nobody has to redeploy the site.

> GitHub is the single source of truth. The only hand-kept file is `client/src/data/projects.overrides.ts`: what to hide, what to show first, a name or link to correct.

<table>
  <tr>
    <td width="33%"><img src="docs/screenshots/03-sites.webp" alt="The deck of live sites"></td>
    <td width="33%"><img src="docs/screenshots/04-repos.webp" alt="The list of repositories"></td>
    <td width="33%"><img src="docs/screenshots/05-about.webp" alt="The about section with a dotted globe"></td>
  </tr>
  <tr>
    <td align="center"><code>/#work</code> · live sites stack as you scroll</td>
    <td align="center"><code>/work</code> · search, filter, sort every repo</td>
    <td align="center"><code>/#about</code> · the short version, on a globe</td>
  </tr>
</table>

<img src="docs/media/divider.svg" width="100%" alt="">

## Features

| | |
|---|---|
| **Two designs** | Light is cream paper, Source Serif 4 headlines and a yellow marker; dark is deep space, Geist and violet glass. The first visit follows the system setting, the header button switches, and the choice is remembered. Going dark, a black hole opens at the button and swallows the day; going light, the sun comes up from the bottom edge (View Transitions, skipped for reduced motion). |
| **Turkish and English** | English at `/`, Turkish at `/tr`, each with its own title, description and `hreflang`. A Turkish browser starts in Turkish, the TR/EN switch in the header is remembered. Repository texts stay in the language they have on GitHub. |
| **A headline that falls** | The hero line changes every few seconds. The new one pops in word by word; the words of the old one drop out of it and pile up on the window below, next to the skills. It is real physics (matter-js, loaded after the page): grab a word and throw it. On a phone the pile slides the way the phone is tilted. Both languages have their own lines. |
| **A year on GitHub** | The contribution calendar as a grid that turns into a 3D skyline, in the colours of each design. |
| **Every app by name** | The footer ends with one sentence and the names of all the apps. As in the menu, a name steps aside for its logo when pointed at. Each opens its store page, or its site, its repository or the copy on the page until it has one. |
| **Black hole and sunset** | The dark hero is a small WebGL shader drawn at 960 × 540 and 30 frames a second, only while it is on screen. The light one is CSS gradients with app notes drifting along a curved `offset-path`. |
| **Apps** | Eighteen desktop and phone apps, each running as a working copy you can click through. Desktop apps open in the window, phone apps in the phone beside it, and on small screens only the picked one is shown. Burnrate, Perde and Pulse are their own sites' tours, SubSense is the real app built on demo data, the rest are copies drawn from each app's source (ScreenDrop's ripple is its Metal shader ported to WebGL). Chapters play by themselves, a dock of icons jumps to any of them, and a switch flips macOS / Windows / Linux or iOS / Android. |
| **The deck** | Six live sites, the featured ones first, as full-width cards that stack as you scroll; `/work` has all of them. |
| **Phone screenshots** | On small screens the cards switch to a portrait shot of each site, taken at 390 × 780. |
| **Repositories** | Every public repo in one searchable list, with live/code-only and language filters and three sort orders. |
| **Repository page** | Facts (repo, status, started, last push, license, stars, topics), a language bar, the rendered README and the latest commits. |
| **README rendering** | Raw HTML is allowed through a sanitizer. Relative images go through jsDelivr, so SVG heroes draw. |
| **About** | A dotted globe turning past Istanbul and Park City on the home page. `/about` has the story, the path from 2009 to today, a year of GitHub activity, the toolkit and the GoIT team projects. |
| **LinkedIn** | The latest posts, from an Elfsight widget restyled to match the page. It loads only when the visitor gets close, and a plain link takes its place when it is blocked. |
| **Notes, Now, Uses** | Writing, current focus and the desk. |
| **Contact** | A form that posts to Web3Forms and falls back to the email address if sending fails. |
| **Live presence** | The footer shows how many people are reading right now and the total visits. |
| **Old links** | `/workshop`, `/workshop/:name`, `/#files`, `/#toolkit`, `/#certificate` and `/#notes` go to the pages that replaced them. |

<img src="docs/media/divider.svg" width="100%" alt="">

## How the data moves

```mermaid
flowchart LR
  GH[(GitHub API<br/>kutluhangil)] -->|every 30 min, CDN-cached| P[api/projects]
  GH -->|README · languages · commits, 1 h| R[api/repo]
  GH -->|on every build| S[script/sync-projects.ts]
  S --> SNAP[projects.snapshot.json<br/>first paint]
  S --> FILES[public/files/*.json<br/>repository fallback]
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
| `/` | Hero with the apps, what I do, the deck, about, a year on GitHub, notes, LinkedIn, contact |
| `/work` | Every repository, searchable |
| `/work/:slug` | One repository |
| `/about` | Story, path, GitHub activity, toolkit, team projects |
| `/blog` | Notes, filterable by category |
| `/now` | What I am focused on right now |
| `/uses` | Hardware, editor, shipping and stack |

<img src="docs/media/divider.svg" width="100%" alt="">

## Türkçe özet

**kutluhangul.com**, içeriği aynı ama tasarımı birbirinden tamamen farklı iki temalı kişisel portfolyo sitem. Açık temada krem kâğıt, gün batımı ve sarı fosforlu kalem; koyu temada uzay, mor cam ve WebGL ile çizilen bir kara delik var. On sekiz uygulamam tıklanabilir çalışan kopyalar olarak açılıyor: masaüstü uygulamaları pencerede, telefon uygulamaları yanındaki telefonda. Burnrate, Perde ve Pulse kendi sitelerinin turları, SubSense örnek veriyle derlenmiş gerçek uygulama, kalanlar uygulamanın kaynağından birebir çizilmiş kopyalar. Son sitelerim kaydırdıkça üst üste dizilen kartlar olarak, bütün açık depolarım `/work` sayfasında arama ve filtreyle görünüyor. Her deponun sayfasında README, dil oranları ve son commit'ler var. Veri doğrudan GitHub'dan geliyor: yeni bir repo açıp homepage eklediğimde site kendiliğinden güncelleniyor. Sitelerin ekran görüntülerini her gece ev sunucumdaki bir Docker işi alıyor.

<img src="docs/media/divider.svg" width="100%" alt="">

## Development

```sh
npm install
PORT=5180 npm run dev          # Express + Vite, serves /api/projects and /api/repo too
npm run check                  # tsc
npm run build                  # sync from GitHub, then build client and server
node script/check-portfolio-themes.mjs   # after a build: both themes and languages, apps, links, phone, reduced motion

npm run projects:sync          # refresh snapshot, repository details, sitemap
npm run projects:snap          # + screenshot new or updated sites into client/public/projects
npm run projects:snap -- --force   # re-shoot every site

deploy/shots/deploy.sh         # build and start the screenshot job on the home server
deploy/shots/deploy.sh --now   # + shoot every site right away
```

Environment variable names: `VITE_WEB3FORMS_KEY` (contact form, a public form key), `GITHUB_TOKEN` (optional, raises GitHub's rate limit), `KV_REST_API_URL` and `KV_REST_API_TOKEN` (presence counter).

```
api/                    Vercel functions: projects, repo, presence
client/src/
  components/site/      header, footer and every section; Hero, HeroTitle, AppNames, LinkedInSection, BlackHole (WebGL), AppsShowcase, Globe
  components/apps/      Device.tsx (the window and the phone, each running a copy in an iframe)
  components/ui/        scroll-stacking-cards.tsx (deck), contribution-skyline.tsx
  components/theme.tsx  light or dark, saved on the device
  index.css, styles/    the colours and type of both designs, then the scenes only one of them has
  data/                 content.en.ts and content.tr.ts (all copy), apps.ts and posts.tsx with a .tr twin, profile.ts (links), projects.overrides.ts, projects.snapshot.json
  lib/i18n.tsx          English at /, Turkish at /tr: which one is on, and how the copy is read
  lib/projects.ts       GitHub repo → its page → deck card
  pages/                Home, Work, CaseFile, About, Blog, Now, Uses
client/public/          apps/ (a working copy per app, _kit/tour.js the chapter bridge), site screenshots, repository fallbacks, sitemap
deploy/shots/           the nightly screenshot service (Docker + Cloudflare Tunnel)
script/                 sync-projects.ts, shots.ts, github.ts, build.ts
```

<div align="center">
<br>
<a href="https://github.com/kutluhangil"><img src="docs/media/signature.svg" width="100%" alt="Built by kutluhangil"></a>
<sub>Fonts: Source Serif 4, Albert Sans, Geist and Inter, all open source · the banner is an illustration of the site.</sub>
</div>
