import { AVAILABLE_FOR_WORK } from "@/data/profile";

/**
 * Every English word on the site, except the apps (apps.ts) and the notes (posts.tsx).
 * content.tr.ts has the same shape, so a missing translation does not compile.
 * In titles, *word* is emphasis, ==words== is the marker and \n breaks the line.
 */
export const en = {
  role: "Full Stack Developer",
  location: "Istanbul, Türkiye",
  locationLong: "Istanbul, Türkiye · remote-friendly (CET±2)",
  status: AVAILABLE_FOR_WORK ? "Open to full-time roles and freelance work" : "Heads down on current work",
  description:
    "Kutluhan Gül, full stack developer in Istanbul. Eighteen desktop and phone apps you can click through, the sites I have shipped, and every repository opened up.",

  nav: {
    label: "Main",
    home: "Home",
    apps: "Apps",
    sites: "Sites",
    repos: "Repos",
    about: "About",
    notes: "Notes",
    contact: "Contact",
    resume: "Résumé",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
    toLight: "Switch to the light theme",
    toDark: "Switch to the dark theme",
  },

  hero: {
    /** They take turns, the first one stays for search engines. */
    titles: [
      "I turn *ideas* into\nshipped software",
      "Good software\nis good *service*",
      "First *listen*,\nthen write the code",
      "Every *user*\nis a guest",
      "Done is when\nsomeone *uses* it",
      "It’s never too late\nto start *again*",
      "Small *steps*,\nreal products",
    ],
    /** On the tag that shows the falling words can be played with. */
    grab: "Grab me, throw me",
    tilt: "Tilt your phone",
    /** An iPhone asks for permission, and only after a tap. */
    tapToTilt: "Tap me, then tilt",
    intro: "I’m Kutluhan, a full stack developer in Istanbul. The apps below are ==working copies you can click.==",
    tryApps: "Try the apps",
    write: "Write to me",
    /** The green strip in light, the badge in dark. `app` is the slug it opens. */
    news: {
      app: "burnrate",
      label: "News",
      chip: "New",
      close: "Close the news",
      short: "New: Burnrate for macOS, Windows and Linux",
      title: "See what your AI coding tools really use with *Burnrate*",
      text: "Tokens, cost and limits in your menu bar.",
      action: "Download",
      href: "https://burnrate.kutluhangil.dev/en/",
    },
  },

  apps: {
    label: "Apps",
    soon: "Coming soon",
    previousScreen: "Previous screen",
    nextScreen: "Next screen",
    pause: "Pause the tour",
    play: "Play the tour",
    screens: (app: string) => `${app} screens`,
    platform: "Platform",
    previousApps: "Previous apps",
    moreApps: "More apps",
    copyOf: (app: string) => `${app}, a working copy`,
    opening: (app: string) => `Opening ${app}…`,
    actions: { download: "Download", website: "Website", play: "Google Play", appstore: "App Store" },
  },

  /** Light shows the first three, large; dark shows all eight in a grid. */
  servicesLabel: "What I do",
  services: [
    { title: "Websites", text: "React, Next.js and TypeScript, from the first sketch to the live address." },
    { title: "Apps", text: "Flutter and SwiftUI on the phone, menu bar tools on the desktop." },
    { title: "Servers", text: "Node.js, Supabase and PostgreSQL, in Docker on a machine I run myself." },
    { title: "3D and motion", text: "Three.js scenes, WebGL shaders and GSAP where they earn their place." },
    { title: "Design", text: "Figma to the pixel, accessible by default." },
    { title: "Shipping", text: "Planned first, then built and released in phases." },
    { title: "AI at work", text: "Agents write with me. I plan, review and test what goes out." },
    { title: "Service", text: "Eight years with customers in the room, in English and Turkish." },
  ],

  sites: {
    label: "Sites",
    title: "Sites I made, ==still running==",
    intro: "Each card is the front page as it looks today.",
    all: (n: number) => `All ${n} sites`,
    deck: "Projects",
    shot: (site: string) => `The ${site} homepage`,
    visit: (name: string, site: string) => `Visit ${name} at ${site} (opens in a new tab)`,
    quotesLabel: "Voices on AI",
    quotes: [
      { quote: "Intelligence will be too cheap to meter.", author: "Sam Altman", role: "OpenAI" },
      { quote: "The hottest new programming language is English.", author: "Andrej Karpathy", role: "Eureka Labs" },
      { quote: "Solve intelligence, and then use that to solve everything else.", author: "Demis Hassabis", role: "Google DeepMind" },
      { quote: "Software is eating the world, but AI is going to eat software.", author: "Jensen Huang", role: "NVIDIA" },
      { quote: "AI is not a substitute for human intelligence; it is a tool to amplify human creativity.", author: "Fei-Fei Li", role: "Stanford · World Labs" },
      { quote: "Powerful AI should expand human agency, not replace it.", author: "Dario Amodei", role: "Anthropic" },
      { quote: "Just as electricity transformed almost everything a hundred years ago, AI will do the same.", author: "Andrew Ng", role: "DeepLearning.AI" },
      { quote: "Predicting the next token well means understanding the underlying reality that produced it.", author: "Ilya Sutskever", role: "SSI" },
      { quote: "We can only see a short distance ahead, but we can see plenty there that needs to be done.", author: "Alan Turing", role: "Computing pioneer" },
    ],
  },

  aboutTeaser: {
    title: "Hotels taught me *service*. Now I build with it.",
    intro: "Eight years with guests and sellers in front of me, then a deliberate jump into software in 2024.",
    story: "The whole story",
    certificate: "Certificate",
    globe: "A globe of dots with Istanbul and Park City marked",
    /** The path in three stops; /about has all of it. */
    stops: [
      { years: "2013 – 2022", place: "Hotels", role: "Guest service in Park City and Istanbul" },
      { years: "2022 – 2024", place: "Amazon", role: "Senior Selling Partner Support Associate" },
      { years: "2024 – now", place: "ReBuildReBreak", role: "My own full stack studio" },
    ],
  },

  notesTeaser: { title: "Notes", all: "All notes" },

  linkedin: {
    label: "LinkedIn",
    title: "Lately on *LinkedIn*",
    intro: "Launches, certificates and what I learned on the way.",
    follow: "Follow me on LinkedIn",
    loading: "Loading the posts…",
    more: "Show every post",
    less: "Show fewer",
    failed: "The posts did not load here. They are all on my profile.",
  },

  contact: {
    title: "Have something to build? *Write to me.*",
    intro: "A role, a project or a question. I answer every email.",
    form: "Send a message",
    name: "Your name",
    email: "Email",
    message: "Message",
    send: "Send message",
    sending: "Sending…",
    sent: "Sent. I’ll write back soon.",
    failed: "That didn’t go through. Please email me instead.",
    needName: "Your name, please.",
    needEmail: "That email doesn’t look right.",
    needMessage: "A few more words, please.",
  },

  footer: {
    elsewhere: "Find me elsewhere",
    pages: "Pages",
    github: (n: number) => `${n} public repositories`,
    linkedin: "Posts and certificates",
    email: "Email",
    resume: "Résumé",
    resumeNote: "One PDF, ready to read",
    now: "Now",
    uses: "Uses",
    top: "Back to top",
    apps: "Apps I made",
    tryHere: "Try it on this page",
    tryLine: "Telling takes a while,\n*trying* takes a click.",
    presence: (online: number, visits: string) => `${online} reading now · ${visits} visits`,
  },

  work: {
    page: "Repositories",
    label: (all: number, live: number) => `${all} repositories, ${live} live sites`,
    title: "Everything I’ve built",
    intro: "Straight from GitHub. Open one for its README, its languages and the latest commits.",
    search: "Search the repositories",
    placeholder: "Search by name, topic or language…",
    show: "Show",
    all: (n: number) => `All ${n}`,
    live: (n: number) => `Live sites ${n}`,
    code: (n: number) => `Code only ${n}`,
    sort: "Sort",
    sorts: { recent: "Recent", name: "Name", stars: "Stars" },
    language: "Language",
    everyLanguage: "Every language",
    shown: (n: number) => `${n} repositories shown`,
    nothing: "Nothing matches that. Try another word.",
    showAll: (n: number) => `Show all ${n}`,
    isLive: "live",
  },

  file: {
    page: "Repository",
    missing: "No such file.",
    missingText: (slug: string) => `Nothing here goes by “${slug}”.`,
    back: "Back to the repositories",
    all: "All repositories",
    visit: (site: string) => `Visit ${site}`,
    source: "Source on GitHub",
    opening: "Opening the file…",
    noReadme: "This repository has no README yet. The source says the rest:",
    more: "More repositories",
    facts: "The facts",
    repository: "Repository",
    status: "Status",
    liveAt: "Live at",
    codeOnly: "Code only",
    started: "Started",
    lastPush: "Last push",
    license: "License",
    noLicense: "None stated",
    stars: "Stars",
    topics: "Topics",
    builtWith: "Built with",
    commits: "Latest commits",
    newer: "Newer",
    older: "Older",
  },

  about: {
    page: "About",
    title: "From the front desk to full stack",
    resume: "Résumé",
    certificate: "Certificate",
    path: "The path",
    program: "The GoIT program:",
    certificateNote:
      "Ten months and 700+ hours of training across front end and back end, with 36 graded assignments and four team projects.",
    toolkit: "Toolkit",
    team: "Team projects at GoIT",
    live: "Live",
    liveOf: (name: string) => `${name}, live`,
    githubOf: (name: string) => `${name} on GitHub`,
    story: [
      "I spent eight years in rooms where the customer is always present — hotel front desks in Park City and Istanbul, then two and a half years at Amazon untangling marketplace problems for sellers across Europe. Service teaches you to read people fast, stay calm under pressure, and never ship a sloppy experience.",
      "In 2024 I made the deliberate jump into software. Through GoIT’s Full Stack Developer program and a Computer Programming degree at Anadolu University, I rebuilt my toolkit around React, TypeScript and Node.js — and shipped four team projects along the way.",
      "What survived the career change is the obsession with the guest experience. It just renders in the browser now.",
    ],
    itinerary: [
      { years: "2025 — 2026", place: "IT School GoIT", title: "Full Stack Developer Program", note: "The pivot, formalized — certified full stack developer." },
      { years: "2022 — 2026", place: "Anadolu University", title: "Associate’s Degree, Computer Programming", note: "" },
      {
        years: "2022 — 2024",
        place: "Amazon — remote",
        title: "Senior Selling Partner Support Associate",
        note: "Multi-channel technical support for 60+ active sellers across European marketplaces — product listings, catalog errors, account health and backend troubleshooting.",
      },
      { years: "2021 — 2022", place: "Crowne Plaza Istanbul Tuzla", title: "Guest Service Agent", note: "Front desk: reservations, check-ins and check-outs, secure transactions." },
      { years: "2019 — 2021", place: "Anadolu University", title: "Associate’s Degree, Web Coding", note: "" },
      { years: "2019 — 2021", place: "Radisson Blu Hotel & Spa", title: "Guest Service Agent", note: "Front-desk operations, guest support and payment handling." },
      { years: "2017 — 2019", place: "Atilim University", title: "Master’s Degree, Tourism & Travel Services Management", note: "" },
      {
        years: "2013 — 2016",
        place: "Park City, Utah — USA",
        title: "Floor Supervisor & Inspector",
        note: "Work & Travel seasons at Westgate Resorts and Canyons Resort — promoted to supervisory roles: inspections, standards, inventory.",
      },
      { years: "2009 — 2014", place: "Mustafa Kemal University", title: "Bachelor’s Degree, Tourism & Hotel Management", note: "" },
    ],
    tools: [
      { heading: "Front end", items: ["React & Next.js", "TypeScript", "Tailwind CSS", "Motion & GSAP", "Three.js / R3F", "TanStack Query", "Astro", "Vite"] },
      { heading: "Back end", items: ["Node.js & Express", "Supabase", "PostgreSQL", "MongoDB", "Drizzle ORM", "REST API design", "Go (small services)"] },
      { heading: "Apps & ops", items: ["Flutter", "SwiftUI", "Docker", "Cloudflare Tunnel", "Tailscale", "GitHub Actions", "Vercel", "Playwright & Vitest"] },
      { heading: "Ways of working", items: ["Plan first, ship in phases", "AI-assisted, human-reviewed", "Figma → pixel-perfect", "Accessible by default", "English — professional", "Turkish — native"] },
    ],
    projects: [
      {
        title: "Money Guard",
        subtitle: "Personal Finance Management App",
        role: "I owned the transaction CRUD and modal logic: the floating add button, ModalAddTransaction, AddTransactionForm (react-hook-form + Yup) and the automatic balance synchronization system.",
        github: "https://github.com/kutluhangil",
        live: "",
      },
      {
        title: "Slim Moms",
        subtitle: "Full-Stack Calorie Tracker",
        role: "Full-stack team project on the GoIT Node.js track — frontend features and REST endpoints.",
        github: "https://github.com/goit-nodejs-project/slim-moms",
        live: "https://goit-slim-moms.vercel.app/",
      },
      {
        title: "Cinemania",
        subtitle: "Digital Movie Discovery Platform",
        role: "Group project in the GoIT program — I built the footer and the team modal, and wired their responsive integration with the rest of the app.",
        github: "https://github.com/kutluhangil",
        live: "https://january-javascript-project.github.io/cinemania/",
      },
      {
        title: "Focus Frame",
        subtitle: "Photography School Landing Page",
        role: "Team project — I delivered the complete footer section; we collaborated through GitHub branches, pull requests and Trello.",
        github: "https://github.com/kutluhangil/goit-focusframe-project",
        live: "https://kutluhangil.github.io/goit-focusframe-project/",
      },
    ],
  },

  skyline: {
    title: "A year on GitHub",
    view: "View",
    grid: "Grid",
    skyline: "Skyline",
    count: (n: number) => (n === 0 ? "Nothing" : n === 1 ? "1 contribution" : `${n} contributions`),
    lastYear: "contributions in the last year",
    lastMonths: "in the last six months",
    describe: (title: string, total: number) => `${title}: ${total} contributions. Use the arrow keys to read each day.`,
    current: "Current streak",
    longest: "Longest streak",
    busiest: "Busiest day",
    /** One word each, for the narrowest screens. */
    short: { now: "Current", long: "Longest", best: "Busiest" },
    days: (n: number) => `${n} days`,
    on: (count: number, day: string) => `${count} on ${day}`,
    less: "Less",
    more: "More",
  },

  blog: {
    page: "Notes",
    label: "Writing",
    title: "Notes",
    intro: "The journey, technical notes and project breakdowns.",
    category: "Category",
    categories: { All: "All", Dev: "Dev", Notes: "Notes" },
    soon: "Full story soon.",
    readTime: (minutes: number) => `${minutes} min read`,
  },

  now: {
    page: "Now",
    label: "Now · updated December 2026",
    title: "What I’m up to.",
    intro: "After Derek Sivers’ idea: what has my attention at this point, kept honest by being public.",
    link: "What is a now page?",
    items: [
      {
        label: "Building",
        text: "Burnrate, a menu bar meter for AI coding tools, is out for macOS, Windows and Linux. Perde, PriceSpawn and Hafızamda are in store review. Rainwend, Farchime, Sepetim, Akrabam, KiraKanıt and Ses Ver are next.",
      },
      {
        label: "Focus",
        text: AVAILABLE_FOR_WORK
          ? "Looking for a full-time developer role, and open to freelance work. I plan before I build, ship in phases and keep things running after launch. If that sounds useful, write to me."
          : "Heads down on the current role. Not taking new work for now.",
      },
      {
        label: "Running",
        text: "A 2012 Mac mini in the corner runs Ubuntu Server and Docker. The sites I host myself go out through Cloudflare Tunnel; the screenshots of my sites are taken there every night.",
      },
      {
        label: "Reading",
        text: "“The Pragmatic Programmer” by David Thomas & Andrew Hunt, with “Clean Code” in parallel. Both keep reshaping how I think about code quality.",
      },
      { label: "Listening", text: "Ambient electronic and post-rock for deep work: Ólafur Arnalds and 65daysofstatic. Lo-fi hip-hop for lighter tasks." },
      { label: "Location", text: "Istanbul, Türkiye. Open to remote work worldwide and on-site roles in Türkiye." },
    ],
  },

  uses: {
    page: "Uses",
    title: "The desk, the tools.",
    intro: "The hardware, software and services behind everything on this site.",
    groups: [
      {
        heading: "Hardware",
        sub: "the desk itself",
        items: [
          { name: "Mac mini (Apple M6, 32 GB)", note: "Primary machine", url: "" },
          { name: "Mac mini 2012, Ubuntu Server", note: "Home server: Docker, Portainer, Cockpit", url: "" },
          { name: "External monitor", note: "For the extra workspace", url: "" },
          { name: "Mechanical keyboard", note: "Daily driver", url: "" },
        ],
      },
      {
        heading: "Editor & AI",
        sub: "where the code gets written",
        items: [
          { name: "VS Code", note: "Primary editor", url: "https://code.visualstudio.com" },
          { name: "Claude Code", note: "Inside VS Code, one window per project", url: "https://claude.com/claude-code" },
          { name: "Codex & Antigravity", note: "Second opinions", url: "" },
          { name: "LM Studio", note: "Local models", url: "https://lmstudio.ai" },
        ],
      },
      {
        heading: "Shipping",
        sub: "from commit to address",
        items: [
          { name: "GitHub", note: "Every project starts as a repo", url: "https://github.com" },
          { name: "Docker", note: "Everything on the home server runs in containers", url: "" },
          { name: "Cloudflare Tunnel", note: "Public addresses without open ports", url: "https://www.cloudflare.com/products/tunnel/" },
          { name: "Tailscale", note: "Private access to the server", url: "https://tailscale.com" },
          { name: "Vercel & GitHub Pages", note: "Static sites and serverless functions", url: "" },
        ],
      },
      {
        heading: "Stack",
        sub: "the house blend",
        items: [
          { name: "React, Next.js & TypeScript", note: "Front end of choice", url: "" },
          { name: "Tailwind CSS", note: "Styling", url: "" },
          { name: "Supabase & Node.js", note: "Back end", url: "" },
          { name: "Flutter & SwiftUI", note: "Apps", url: "" },
          { name: "Figma", note: "Design and prototypes", url: "https://figma.com" },
        ],
      },
    ],
  },

  notFound: {
    page: "Page not found",
    title: "This page doesn’t exist",
    text: "The address doesn’t lead anywhere.",
    home: "Back to the start",
    work: "See the repositories",
  },
};

export type Content = typeof en;
