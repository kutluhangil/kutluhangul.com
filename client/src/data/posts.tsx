import type { ReactNode } from "react";
import { POSTS_TR } from "@/data/posts.tr";
import type { Lang } from "@/lib/i18n";

/** Notes on the blog page, newest first. A post with only an excerpt shows "full story soon". */
export type Post = {
  id: number;
  title: string;
  excerpt: ReactNode;
  category: "Dev" | "Notes";
  date: string;
  /** Minutes. */
  readTime: number;
  published: boolean;
};

const posts: Post[] = [
  {
    id: 105,
    title: "Designing One Portfolio as Two Different Worlds (and 18 Live App Copies)",
    excerpt: (
      <div className="space-y-4">
        <p>Most dark modes are just inverted colors. When I redesigned this site, I wanted switching themes to feel like stepping into a completely different room while keeping every word and project identical.</p>
        <p>Light mode is warm editorial paper, serif display headlines, and a yellow highlighter stroke. Dark mode turns into deep space: violet glass, clean geometric sans, and a real-time WebGL black hole rising behind the hero.</p>
        <p>The harder engineering problem was the showcase itself. Screenshots never tell the whole story of a desktop or mobile app, so I embedded 18 interactive working copies on the same origin—desktop apps in a scaled window, phone apps in a live device frame right beside it—lazy-loaded only after the main page settles.</p>
        <p>A few things that bit me along the way:</p>
        <ul>
          <li>Capturing WebGL sites on a GPU-less Linux server polluted later screenshots in the same browser context, so every heavy 3D scene now keeps a verified local capture.</li>
          <li>When a fresh deploy replaced hashed JavaScript chunks, visitors who had left a tab open hit a blank screen on navigation—now the app catches the stale chunk and cleanly reloads once.</li>
          <li>Keeping English at <code>/</code> and Turkish at <code>/tr</code> with a shared typed dictionary guarantees no translated string can drift out of sync at build time.</li>
        </ul>
      </div>
    ),
    category: "Notes",
    date: "2026-12-27",
    readTime: 4,
    published: true,
  },
  {
    id: 104,
    title: "Shipping 18 Solo Apps: From Menu Bar Tools to Native Mobile",
    excerpt: (
      <div className="space-y-4">
        <p>Almost every app in my showcase started as a small annoyance I wanted gone from my own desk or phone. Building solo with a clear phase-by-phase plan turned those scratches into 18 real desktop and mobile products.</p>
        <ul>
          <li><strong>Burnrate</strong> — A single Go core reading local logs from Claude Code, Codex, and Antigravity, paired with native SwiftUI on macOS, GTK 4 on Linux, and Wails v3 on Windows so I can see real token spend and limits without sending prompts anywhere.</li>
          <li><strong>Perde</strong> — Turned a hard drive full of films into an Apple TV style macOS 26 Liquid Glass cinema with 4K HDR playback, dual subtitles, and hash-matched Turkish subtitles—now submitted to the Mac App Store.</li>
          <li><strong>PriceSpawn, Hafızamda &amp; Farchime</strong> — Native SwiftUI, Kotlin Compose, and Flutter apps covering Turkish game store tracking, FSRS spaced-repetition vocabulary for language exams, and a wind chime that rings with the real wind where someone you miss lives.</li>
        </ul>
        <p>The biggest shift wasn’t learning new frameworks—it was respecting the last 10%: Apple notarization, sandbox file permissions, cross-compiling Windows installers from a Mac, and profiling a menu-bar animation until idle CPU dropped from 20% to nearly zero.</p>
      </div>
    ),
    category: "Dev",
    date: "2026-12-26",
    readTime: 5,
    published: true,
  },
  {
    id: 103,
    title: "Five Real Bugs That Taught Me More Than Any Tutorial",
    excerpt: (
      <div className="space-y-4">
        <p>Over the last year of shipping web apps, native tools, and Docker services, I started writing down every sneaky bug that cost me hours. Five of them changed how I build permanently:</p>
        <ul>
          <li><strong>Zombie Chrome processes in Docker:</strong> Running headless Playwright inside a container without <code>init: true</code> left hundreds of defunct processes behind because PID 1 never reaped them. One line in Compose dropped zombies to zero.</li>
          <li><strong>Rate limits behind Cloudflare Tunnel:</strong> Reading <code>X-Forwarded-For</code> let spoofed headers bypass limits; switching to <code>CF-Connecting-IP</code> closed the hole immediately.</li>
          <li><strong>Invisible Three.js glow on light pages:</strong> <code>AdditiveBlending</code> looks magical on black, then completely vanishes against warm white paper. Light themes need <code>NormalBlending</code>.</li>
          <li><strong>Overlays that pass synthetic tests:</strong> A decorative layer once swallowed real mouse clicks while Playwright’s programmatic <code>.click()</code> happily passed. Verifying hit-testing with <code>elementFromPoint</code> catches it every time.</li>
          <li><strong>Small phases beat hero rewrites:</strong> Every time I tried to rewrite a whole screen in one giant leap, regressions crept in. Breaking work into small, tested phases made shipping faster and calmer.</li>
        </ul>
      </div>
    ),
    category: "Dev",
    date: "2026-12-24",
    readTime: 4,
    published: true,
  },
  {
    id: 102,
    title: "Turning a 2012 Mac mini into My Own Home Cloud",
    excerpt: (
      <div className="space-y-4">
        <p>When nightly game-price scrapes for PriceSpawn burned through 3,000 minutes of GitHub Actions and paid cloud bills started stacking up for small side projects, I dusted off a 2012 Intel i7 Mac mini with 16 GB RAM and installed Ubuntu Server 24.04 LTS headless.</p>
        <p>Today that quiet aluminum box runs nearly all of my backends, scheduled jobs, and this portfolio’s nightly Playwright screenshot shooter inside Docker containers.</p>
        <p>Three rules keep it boring and safe:</p>
        <ul>
          <li><strong>Zero open router ports:</strong> Every public site or API goes out exclusively through Cloudflare Tunnel under <code>*.kutluhangil.dev</code>.</li>
          <li><strong>Private admin plane:</strong> SSH, Portainer, and Cockpit are reachable only over Tailscale—never exposed to the public internet.</li>
          <li><strong>Live visibility:</strong> I built <strong>Pulse</strong> (a tiny Go agent plus SwiftUI and GTK 4 clients) so I can glance at CPU, temperatures, fan speed, health score, and Docker container logs right from my menu bar.</li>
        </ul>
        <p>Owning one small, predictable Linux box taught me more about networking, containers, and operations than months of clicking through cloud dashboards.</p>
      </div>
    ),
    category: "Dev",
    date: "2026-12-22",
    readTime: 4,
    published: true,
  },
  {
    id: 101,
    title: "Building an Automatic Second Brain Across Every AI Coding Tool",
    excerpt: (
      <div className="space-y-4">
        <p>As a solo developer bouncing between Claude Code, Codex, and Antigravity across dozens of repositories, my biggest bottleneck stopped being writing code—it became remembering <em>why</em> I made a decision three weeks ago.</p>
        <p>So I built <strong>Neural-Vault</strong>, a local Obsidian knowledge base that compiles itself. Every time a coding session ends, a lightweight pipeline distills the session into structured project notes, architecture decisions, and hard-won debugging lessons—with strict automated secret redaction so tokens and personal data never enter the vault.</p>
        <p>All of it is indexed locally with hybrid SQLite FTS5 + vector embeddings and exposed over MCP, which means whichever AI tool I open tomorrow starts with the exact same shared memory and project context I had yesterday.</p>
        <p>Working with AI agents gets dramatically better when you stop re-explaining your own history and give every session a clean, curated memory to read first.</p>
      </div>
    ),
    category: "Notes",
    date: "2026-12-18",
    readTime: 3,
    published: true,
  },
  {
    id: 0,
    title: "Successfully Completed the Full Stack Developer Program at GoIT",
    excerpt: (
      <div className="space-y-4">
        <p>After 10 months of intensive learning, I've successfully completed the Full Stack Developer program at GoIT.</p>
        <p>This journey included 700+ hours of training, covering both frontend and backend development in depth.</p>
        <p>During the program, I worked with:</p>
        <ul>
          <li>HTML5 & CSS3</li>
          <li>JavaScript (ES6+)</li>
          <li>React (Hooks, Router, Redux Toolkit)</li>
          <li>Node.js & Express</li>
          <li>MongoDB</li>
          <li>TypeScript</li>
          <li>REST APIs</li>
        </ul>
        <p>I completed 36+ technical assignments and 4 team projects. The final project was a comprehensive team project that brought together everything we learned throughout the program.</p>
        <p>Breakdown of the learning process:</p>
        <ul>
          <li>HTML & CSS → 120 hours (6 assignments)</li>
          <li>JavaScript → 234 hours (12 assignments)</li>
          <li>React → 135 hours (8 assignments)</li>
          <li>Node.js → 155 hours (7 assignments)</li>
          <li>TypeScript → 25 hours (3 assignments)</li>
        </ul>
        <p>I successfully passed all exams and earned this certificate.</p>
        <p>In addition to the program, I also developed 8 personal projects during this period, which I'll be sharing gradually.</p>
        <p>You can check my work here:<br />
          🔗 <a href="https://github.com/kutluhangil" className="site-link">https://github.com/kutluhangil</a><br />
          🔗 <a href="https://www.kutluhangul.com/" className="site-link">https://www.kutluhangul.com/</a>
        </p>
        <p>(My portfolio website is also one of the projects I built — you can explore my work there in detail.)</p>
        <p>Throughout this journey, I also improved my English by completing additional training focused on understanding and using technical terms in software development.</p>
        <p>It wasn't always easy, but seeing my progress step by step and building real projects made it all worth it.</p>
        <p>This is just the beginning — I'm excited for what's next 🚀</p>
        <p>Finally, I would like to thank the entire GoIT team for their support throughout this journey. Special thanks to Sena for her continuous guidance and support 🙏</p>
      </div>
    ),
    category: "Dev",
    date: "2026-04-16",
    readTime: 4,
    published: true,
  },
  {
    id: 1,
    title: "From Operations to Code: My Career Transition Story",
    excerpt:
      "After 8+ years in hospitality and logistics, making the decision to pivot into software development was the most deliberate — and terrifying — choice I've made. Here's what I learned.",
    category: "Notes",
    date: "2025-03-15",
    readTime: 5,
    published: true,
  },
  {
    id: 2,
    title: "Building Cinemania: Lessons from My First Team Project",
    excerpt:
      "Working in a team of 5 across different timezones taught me more about real-world development than any solo project. Here's a breakdown of our workflow, decisions, and the bugs that haunted us.",
    category: "Dev",
    date: "2025-02-28",
    readTime: 8,
    published: true,
  },
  {
    id: 3,
    title: "The 'Now' Page Philosophy",
    excerpt:
      "Derek Sivers' concept of a '/now' page is deceptively simple but surprisingly powerful. It forces you to articulate what you're actually focused on — not just what you want people to think you're doing.",
    category: "Notes",
    date: "2025-01-10",
    readTime: 3,
    published: true,
  },
  {
    id: 4,
    title: "CSS Architecture: Why I Stopped Fighting with Specificity",
    excerpt:
      "After months of specificity wars and !important abuse, I finally sat down with BEM, CSS Modules, and utility-first methodologies. Here's what actually stuck and why.",
    category: "Dev",
    date: "2024-12-05",
    readTime: 4,
    published: true,
  },
  {
    id: 5,
    title: "Understanding React Query: No More useEffect for Data Fetching",
    excerpt:
      "I resisted using React Query for months. Once I understood what it was actually solving — server state vs. client state — I couldn't imagine going back to manual fetch + useEffect patterns.",
    category: "Dev",
    date: "2024-11-20",
    readTime: 6,
    published: true,
  },
  {
    id: 6,
    title: "On Vibecoding: When Intuition Meets Engineering",
    excerpt:
      "There's a moment in development where you're no longer just following a tutorial or copying a pattern — you're feeling your way through the problem. I call this vibecoding, and it's worth cultivating.",
    category: "Dev",
    date: "2024-10-14",
    readTime: 5,
    published: true,
  },
];

const published = posts.filter((p) => p.published);

export const POSTS: Record<Lang, Post[]> = {
  en: published,
  tr: published.map((p) => ({ ...p, ...POSTS_TR[p.id] })),
};
