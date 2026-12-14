/**
 * Every word on the site lives here.
 * Edit this file — never the components — to change content.
 */

// Flip to false when you land a job: the status line and the contact label change.
export const AVAILABLE_FOR_WORK = true

export const profile = {
  name: 'Kutluhan Gül',
  role: 'Full Stack Developer',
  email: 'kutluhangil@gmail.com',
  location: 'Istanbul, Türkiye · remote-friendly (CET±2)',
  cv: '/documents/Kutluhan_Gul_Full_Stack_Developer.pdf',
  certificate: '/certifikate_fullstack_developer.pdf',
  github: 'https://github.com/kutluhangil',
  linkedin: 'https://linkedin.com/in/kutluhangil',
}


export const story = [
  'I spent eight years in rooms where the customer is always present — hotel front desks in Park City and Istanbul, then two and a half years at Amazon untangling marketplace problems for sellers across Europe. Service teaches you to read people fast, stay calm under pressure, and never ship a sloppy experience.',
  'In 2024 I made the deliberate jump into software. Through GoIT’s Full Stack Developer program and a Computer Programming degree at Anadolu University, I rebuilt my toolkit around React, TypeScript and Node.js — and shipped four team projects along the way.',
  'What survived the career change is the obsession with the guest experience. It just renders in the browser now.',
]

export type Stop = {
  years: string
  kind: 'work' | 'study'
  place: string
  title: string
  note?: string
  link?: { href: string; label: string }
}

export const itinerary: Stop[] = [
  {
    years: '2025 — 2026',
    kind: 'study',
    place: 'IT School GoIT',
    title: 'Full Stack Developer Program',
    note: 'The pivot, formalized — certified full stack developer.',
    link: { href: '/certifikate_fullstack_developer.pdf', label: 'View certificate' },
  },
  {
    years: '2022 — 2026',
    kind: 'study',
    place: 'Anadolu University',
    title: 'Associate’s Degree, Computer Programming',
  },
  {
    years: '2022 — 2024',
    kind: 'work',
    place: 'Amazon — remote',
    title: 'Senior Selling Partner Support Associate',
    note: 'Multi-channel technical support for 60+ active sellers across European marketplaces — product listings, catalog errors, account health and backend troubleshooting.',
  },
  {
    years: '2021 — 2022',
    kind: 'work',
    place: 'Crowne Plaza Istanbul Tuzla',
    title: 'Guest Service Agent',
    note: 'Front desk: reservations, check-ins and check-outs, secure transactions.',
  },
  {
    years: '2019 — 2021',
    kind: 'study',
    place: 'Anadolu University',
    title: 'Associate’s Degree, Web Coding',
  },
  {
    years: '2019 — 2021',
    kind: 'work',
    place: 'Radisson Blu Hotel & Spa',
    title: 'Guest Service Agent',
    note: 'Front-desk operations, guest support and payment handling.',
  },
  {
    years: '2017 — 2019',
    kind: 'study',
    place: 'Atilim University',
    title: 'Master’s Degree, Tourism & Travel Services Management',
  },
  {
    years: '2013 — 2016',
    kind: 'work',
    place: 'Park City, Utah — USA',
    title: 'Floor Supervisor & Inspector',
    note: 'Work & Travel seasons at Westgate Resorts and Canyons Resort — promoted to supervisory roles: inspections, standards, inventory.',
  },
  {
    years: '2009 — 2014',
    kind: 'study',
    place: 'Mustafa Kemal University',
    title: 'Bachelor’s Degree, Tourism & Hotel Management',
  },
]

/** GoIT team projects, listed under the path on the home page. */
export type Project = {
  id: string
  title: string
  subtitle: string
  tags: string[]
  blurb: string
  about: string[]
  highlights: string[]
  role?: string
  tech: string[]
  links: { github?: string; live?: string }
}

export const projects: Project[] = [
  {
    id: 'money-guard',
    title: 'Money Guard',
    subtitle: 'Personal Finance Management App',
    tags: ['React', 'Redux Toolkit'],
    blurb:
      'A secure financial tracking system — JWT authentication, full transaction CRUD, live balance synchronization and an interactive statistics dashboard.',
    about: [
      'Money Guard is a React-based financial tracking system where users securely register, manage income and expense transactions, and visualize spending habits through interactive statistics.',
      'Built mobile-first on a scalable Redux architecture, with persistent sessions and unified error handling across the team.',
    ],
    highlights: [
      'Secure authentication with JWT persistence via redux-persist',
      'Transaction CRUD with responsive table and mobile card layouts',
      'Floating “+” add-transaction flow with modal forms',
      'Automatic balance synchronization and toast-based error handling',
      'Statistics dashboard (Chart.js) with Monobank currency integration',
    ],
    role:
      'I owned the transaction CRUD and modal logic: the floating add button, ModalAddTransaction, AddTransactionForm (react-hook-form + Yup) and the automatic balance synchronization system.',
    tech: ['React 18', 'Redux Toolkit', 'React Router', 'react-hook-form', 'Yup', 'Chart.js', 'Axios', 'Vite'],
    links: { github: 'https://github.com/kutluhangil' },
  },
  {
    id: 'slim-moms',
    title: 'Slim Moms',
    subtitle: 'Full-Stack Calorie Tracker',
    tags: ['React', 'Node.js', 'MongoDB'],
    blurb:
      'A full-stack calorie tracker with personalized daily goals, a searchable food diary and a documented REST API — React front, Express/MongoDB back.',
    about: [
      'Slim Moms calculates a personalized daily calorie goal from height, weight, age and blood type, then tracks intake in a daily food diary with a searchable product database.',
      'Visitors get a quick calculator on the landing page; authenticated users get full tracking, personalized non-recommended food lists and persistent JWT sessions.',
    ],
    highlights: [
      'Public and private routing with persistent sessions via Redux Persist',
      'Personalized calorie algorithm based on physical parameters and blood type',
      'Interactive food diary with searchable product database',
      'Node.js + Express + MongoDB Atlas backend with bcryptjs hashing',
      'Interactive API documentation with Swagger UI',
    ],
    role: 'Full-stack team project on the GoIT Node.js track — frontend features and REST endpoints.',
    tech: ['React 19', 'Redux Toolkit', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Swagger UI', 'Axios', 'Vite'],
    links: {
      github: 'https://github.com/goit-nodejs-project/slim-moms',
      live: 'https://goit-slim-moms.vercel.app/',
    },
  },
  {
    id: 'cinemania',
    title: 'Cinemania',
    subtitle: 'Digital Movie Discovery Platform',
    tags: ['JavaScript', 'TMDB API'],
    blurb:
      'A multi-page movie discovery platform on live TMDB data — trending films, catalog search with filters, trailers and a persistent personal library.',
    about: [
      'Cinemania simulates a real-world movie discovery platform: trending films, keyword and year search, upcoming releases and a personalized movie library — all on real-time TMDB data.',
      'Designed mobile-first with semantic HTML, modular CSS architecture and asynchronous JavaScript; passed W3C validation with a PageSpeed score above 80.',
    ],
    highlights: [
      'Mobile-first responsive layout (320 / 768 / 1280)',
      'Dark–light theme switcher with localStorage persistence',
      'Movie detail modals with trailer support',
      'Server-side pagination, load-more and a global async loader',
      'My Library with add/remove logic persisted locally',
    ],
    role:
      'Group project in the GoIT program — I built the footer and the team modal, and wired their responsive integration with the rest of the app.',
    tech: ['HTML5', 'CSS3', 'Vanilla JS (ES6+)', 'Vite', 'TMDB API', 'Git & GitHub'],
    links: {
      github: 'https://github.com/kutluhangil',
      live: 'https://january-javascript-project.github.io/cinemania/',
    },
  },
  {
    id: 'focus-frame',
    title: 'Focus Frame',
    subtitle: 'Photography School Landing Page',
    tags: ['HTML', 'CSS'],
    blurb:
      'A pixel-perfect, single-page photography school site built from Figma mockups — courses, mentors, reviews and a sign-up flow at three breakpoints.',
    about: [
      'Focus Frame simulates a real landing-page engagement: hero, course cards, mentor profiles, student reviews, a sign-up form and a full footer — built to match Figma mockups pixel for pixel.',
      'Retina-ready images, SVG sprite icons and W3C-validated markup, responsive from 375px up through a 1440px-optimized desktop.',
    ],
    highlights: [
      'Pixel-perfect implementation of Figma mockups',
      'Responsive at 375 / 768 / 1280 with 1440 optimization',
      'SVG icons served from a single sprite',
      'Optimized vector and raster assets with Retina support',
    ],
    role:
      'Team project — I delivered the complete footer section; we collaborated through GitHub branches, pull requests and Trello.',
    tech: ['HTML5', 'CSS3', 'Flexbox & Grid', 'Figma', 'Git & GitHub'],
    links: {
      github: 'https://github.com/kutluhangil/goit-focusframe-project',
      live: 'https://kutluhangil.github.io/goit-focusframe-project/',
    },
  },
]


export const toolkit: { heading: string; sub: string; items: string[] }[] = [
  {
    heading: 'Front end',
    sub: 'what people see',
    items: ['React & Next.js', 'TypeScript', 'Tailwind CSS', 'Motion & GSAP', 'Three.js / R3F', 'TanStack Query', 'Astro', 'Vite'],
  },
  {
    heading: 'Back end',
    sub: 'where the work happens',
    items: ['Node.js & Express', 'Supabase', 'PostgreSQL', 'MongoDB', 'Drizzle ORM', 'REST API design', 'Go (small services)'],
  },
  {
    heading: 'Apps & ops',
    sub: 'off the browser',
    items: ['Flutter', 'SwiftUI', 'Docker', 'Cloudflare Tunnel', 'Tailscale', 'GitHub Actions', 'Vercel', 'Playwright & Vitest'],
  },
  {
    heading: 'Ways of working',
    sub: 'carried over from service',
    items: ['Plan first, ship in phases', 'AI-assisted, human-reviewed', 'Figma → pixel-perfect', 'Accessible by default', 'English — professional', 'Turkish — native'],
  },
]




// ——— /now and /uses ———

export const now = {
  updated: 'December 2026',
  items: [
    {
      label: 'Building',
      text: 'Perde, a film archive that turns a folder of films into a cinema, is out as v0.1.0 for macOS, Linux and Windows. Pulse watches my home server from the menu bar. Lunula and Silicon Duel are on the bench, and this site was rebuilt from scratch as a notebook.',
    },
    {
      label: 'Focus',
      text: AVAILABLE_FOR_WORK
        ? 'Looking for a full-time developer role, and open to freelance work. I plan before I build, ship in phases and keep things running after launch. If that sounds useful, write to me.'
        : 'Heads down on the current role. Not taking new work for now.',
    },
    {
      label: 'Running',
      text: 'A 2012 Mac mini in the corner runs Ubuntu Server and Docker. The sites I host myself go out through Cloudflare Tunnel; the screenshots on this page are taken there every night.',
    },
    {
      label: 'Reading',
      text: '“The Pragmatic Programmer” by David Thomas & Andrew Hunt, with “Clean Code” in parallel. Both keep reshaping how I think about code quality.',
    },
    {
      label: 'Listening',
      text: 'Ambient electronic and post-rock for deep work: Ólafur Arnalds and 65daysofstatic. Lo-fi hip-hop for lighter tasks.',
    },
    {
      label: 'Location',
      text: 'Istanbul, Türkiye. Open to remote work worldwide and on-site roles in Türkiye.',
    },
  ],
}

export const uses: { heading: string; sub: string; items: { name: string; note: string; url?: string }[] }[] = [
  {
    heading: 'Hardware',
    sub: 'the desk itself',
    items: [
      { name: 'Mac mini (Apple M6, 32 GB)', note: 'Primary machine' },
      { name: 'Mac mini 2012, Ubuntu Server', note: 'Home server: Docker, Portainer, Cockpit' },
      { name: 'External monitor', note: 'For the extra workspace' },
      { name: 'Mechanical keyboard', note: 'Daily driver' },
    ],
  },
  {
    heading: 'Editor & AI',
    sub: 'where the code gets written',
    items: [
      { name: 'VS Code', note: 'Primary editor', url: 'https://code.visualstudio.com' },
      { name: 'Claude Code', note: 'Inside VS Code, one window per project', url: 'https://claude.com/claude-code' },
      { name: 'Codex & Antigravity', note: 'Second opinions' },
      { name: 'LM Studio', note: 'Local models', url: 'https://lmstudio.ai' },
    ],
  },
  {
    heading: 'Shipping',
    sub: 'from commit to address',
    items: [
      { name: 'GitHub', note: 'Every project starts as a repo', url: 'https://github.com' },
      { name: 'Docker', note: 'Everything on the home server runs in containers' },
      { name: 'Cloudflare Tunnel', note: 'Public addresses without open ports', url: 'https://www.cloudflare.com/products/tunnel/' },
      { name: 'Tailscale', note: 'Private access to the server', url: 'https://tailscale.com' },
      { name: 'Vercel & GitHub Pages', note: 'Static sites and serverless functions' },
    ],
  },
  {
    heading: 'Stack',
    sub: 'the house blend',
    items: [
      { name: 'React, Next.js & TypeScript', note: 'Front end of choice' },
      { name: 'Tailwind CSS', note: 'Styling' },
      { name: 'Supabase & Node.js', note: 'Back end' },
      { name: 'Flutter & SwiftUI', note: 'Apps' },
      { name: 'Figma', note: 'Design and prototypes', url: 'https://figma.com' },
    ],
  },
]

// ——— Notebook redesign (home page) ———

export type Experience = {
  label: string
  role: string
  period: string
  chip: string
  dot: string
}

export const notebook = {
  greeting: 'Hi, I’m Kutluhan.',
  label: 'Who am I',
  status: AVAILABLE_FOR_WORK ? 'Open to full-time roles & freelance' : 'Heads down, building',
  experience: {
    hotels: {
      label: 'Hotels',
      role: 'Guest service · Radisson Blu, Crowne Plaza, Park City resorts',
      period: '2013 – 2022',
      chip: 'bg-nb-tag-studio',
      dot: 'bg-nb-dot-studio',
    },
    amazon: {
      label: 'Amazon',
      role: 'Senior Selling Partner Support Associate',
      period: '2022 – 2024',
      chip: 'bg-nb-tag-startup',
      dot: 'bg-nb-dot-startup',
    },
    studio: {
      label: 'ReBuildReBreak',
      role: 'Independent full stack studio',
      period: '2024 – Present',
      chip: 'bg-nb-tag-freelance',
      dot: 'bg-nb-dot-freelance',
    },
  } satisfies Record<string, Experience>,
  work: {
    label: 'Work',
    intro:
      'Every card is a real front page, screenshotted from the live site. The deck reads my GitHub on its own: a public repo with a homepage shows up here, and an update to the repo updates its card.',
  },
  files: {
    intro:
      'The deck shows what is live. This is the whole drawer: every public repository with what it is for, what it is built with and when it last moved. Open a file for the README, the language mix and the latest commits.',
  },
  about: {
    label: 'About · the story so far',
  },
  path: {
    label: 'Path · 2009 — today',
    intro: 'Hotels on two continents, Amazon’s seller support desk, then a deliberate jump into software. The order matters: each stop taught something the next one needed.',
  },
  team: {
    label: 'Team projects · GoIT years',
  },
  toolkit: {
    label: 'Toolkit',
    intro: 'What I reach for today. The case files above show where each of these has been used in earnest.',
  },
  certificate: {
    label: 'Credentials',
    body: 'Ten months and 700+ hours of training across front end and back end: HTML5, CSS3, JavaScript (ES6+), React, Node.js, MongoDB, TypeScript and REST APIs, with 36 graded assignments and four team projects.',
  },
  notes: {
    label: 'Notes',
  },
  contact: {
    title: 'Write to me.',
    note: 'A role, a project, or a question about something on this page — I answer every email.',
  },
}

export const orange = {
  headline: ["Ideas into", "software."] as [string, string],
  prompt: "I’m Kutluhan. I design and ship apps for the web, the desktop, and the phone.",
  workIntro: "Explore the sites I’ve shipped. Open a case file for the build details, or visit the live project.",
  filesIntro: "Browse my public repositories, including projects without a live site. Each case file includes the README, languages, and latest commits.",
}
