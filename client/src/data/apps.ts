// The apps I've shipped that live outside the browser: Mac, Linux and phone apps.
// Each one runs in the tour as a working copy, an iframe from client/public/apps/<slug>/:
// Perde and Pulse are their own sites' tours, QuotaDeck and SubSense are the real apps built on demo data,
// the rest are copies drawn from each app's source. A chapter drives its copy: a message the page answers
// (public/apps/_kit/tour.js), a hash route, or a click done for the visitor.
import {
  Activity,
  Archive,
  BarChart3,
  Bell,
  BookOpen,
  CalendarDays,
  Camera,
  Captions,
  Clock,
  Compass,
  Coins,
  Film,
  Folder,
  Gamepad2,
  Gauge,
  Heart,
  House,
  Layers,
  LayoutGrid,
  Library,
  ListChecks,
  MapPin,
  MessageSquare,
  Mic,
  MousePointerClick,
  Music,
  PanelTop,
  Play,
  ScanLine,
  ScrollText,
  Settings,
  SlidersHorizontal,
  Sparkles,
  Tag,
  Timer,
  UserRound,
  Users,
  WandSparkles,
  Waves,
  type LucideIcon,
} from "lucide-react";

export type Platform = "macOS" | "Windows" | "Linux" | "iOS" | "Android";

export type Chapter = {
  /** Sent to the copy as { chapter: id }. */
  id: string;
  title: string;
  note: string;
  icon: LucideIcon;
  ms?: number;
  /** A hash route the copy opens (real apps with their own router). */
  hash?: string;
  /** A click done inside the copy for the visitor (real apps that take no messages). */
  act?: (doc: Document) => void;
};

export type AppView = {
  platform: Platform;
  /** Sent to the copy as { os }; "android" also gives the phone a punch-hole camera instead of an island. */
  os?: string;
  /** A copy that picks its platform from the address instead. */
  src?: string;
  chapters: Chapter[];
};

export type AppEntry = {
  slug: string;
  name: string;
  /** The shape the stage morphs into. */
  form: "desktop" | "phone";
  platforms: Platform[];
  summary: string;
  /** Public repo the GitHub button opens (a showcase repo when the source is private). */
  repo: string;
  action?: { label: string; href: string };
  soon?: boolean;
  src: string;
  /** Lays itself out for a narrow window, so phones get it at full size instead of scaled down. */
  fluid?: boolean;
  /** Status bar colours above a phone app. */
  bar?: { bg: string; ink: "light" | "dark" };
  views: AppView[];
};

const click = (doc: Document, selector: string) => doc.querySelector<HTMLElement>(selector)?.click();
const rightClick = (doc: Document, selector: string) =>
  doc.querySelector(selector)?.dispatchEvent(new (doc.defaultView as Window & typeof globalThis).MouseEvent("contextmenu", { bubbles: true, cancelable: true }));
const pulsePanel = (doc: Document) => {
  doc.querySelector(".menu")?.remove();
  if (!doc.querySelector(".panel")) click(doc, "[data-item]");
};

const perdeChapters: Chapter[] = [
  { id: "acilis", title: "Opening", note: "Every launch opens with a different line about cinema.", icon: Sparkles, ms: 5200 },
  { id: "vitrin", title: "Home", note: "The film’s colour becomes the window’s light; where you left off is one click away.", icon: House, ms: 7600 },
  { id: "kutuphane", title: "Library", note: "Every film with its poster; filter by 4K, missing subtitles or genre.", icon: LayoutGrid, ms: 6400 },
  { id: "film", title: "Film page", note: "Summary, cast, four scores and the file’s own details.", icon: Film, ms: 7000 },
  { id: "oynatici", title: "Player", note: "Plays every format; two subtitles at once, press G to jump to any second.", icon: Play, ms: 7600 },
  { id: "altyazi", title: "Find subtitles", note: "Subtitles in your language, matched to the exact file by its hash.", icon: Captions, ms: 7600 },
  { id: "dosyalar", title: "Files", note: "Every disk is a glass folder; smart folders for 4K and missing subtitles.", icon: Folder, ms: 7400 },
  { id: "duzen", title: "Library cleanup", note: "Tags drop out of folder names, leftover files go to the Trash.", icon: WandSparkles, ms: 7000 },
  { id: "ayarlar", title: "Settings", note: "When a new version is out the app tells you, one click to get it.", icon: Settings, ms: 7200 },
  { id: "geribildirim", title: "Feedback", note: "The glowing row in the sidebar writes straight to the developer.", icon: MessageSquare, ms: 7000 },
];

const usageaiChapters: Chapter[] = [
  { id: "overview", title: "Overview", note: "Today, week, month and year at a glance — stacked by tool.", icon: BarChart3, ms: 6200 },
  { id: "live", title: "Live Bit", note: "Bit walks in your tray while an agent writes and hops when the turn ends.", icon: Activity, ms: 6600 },
  { id: "details", title: "Tool & project breakdown", note: "Input, output, cache hits, top model and the costliest project folders.", icon: Layers, ms: 7200 },
  { id: "quotas", title: "Subscription limits", note: "Opt-in 5-hour and weekly quota bars with exact reset countdowns.", icon: Gauge, ms: 6800 },
  { id: "money", title: "Multi-currency & budget", note: "USD, EUR or TRY via ECB daily rates, daily limits and plan value multiplier.", icon: Coins, ms: 6800 },
  { id: "settings", title: "Settings & updates", note: "Four tray sprites, privacy toggles and click-only GitHub release check.", icon: Settings, ms: 6800 },
];

export const APPS: AppEntry[] = [
  {
    slug: "usageai",
    name: "UsageAI Bar",
    form: "desktop",
    platforms: ["macOS", "Windows", "Linux"],
    summary: "Menu bar & tray meter for Claude Code, Codex, Antigravity and Gemini CLI: tokens, API-equivalent cost and active time from local logs.",
    repo: "UsageAI-Bar",
    action: { label: "Download", href: "https://usageai.kutluhangil.dev/en/" },
    src: "/apps/usageai/?lang=en",
    views: [
      { platform: "macOS", os: "macos", chapters: usageaiChapters },
      { platform: "Windows", os: "windows", chapters: usageaiChapters },
      { platform: "Linux", os: "linux", chapters: usageaiChapters },
    ],
  },
  {
    slug: "perde",
    name: "Perde",
    form: "desktop",
    platforms: ["macOS", "Windows", "Linux"],
    summary: "Turns the folder of films on your disk into an Apple TV style cinema: posters, scores, Turkish subtitles and 4K HDR playback.",
    repo: "Perde-Releases",
    action: { label: "Download", href: "https://perde.kutluhangil.dev/en/" },
    src: "/apps/perde/?lang=en",
    fluid: true,
    views: [
      { platform: "macOS", os: "macos", chapters: perdeChapters },
      { platform: "Windows", os: "windows", chapters: perdeChapters },
      { platform: "Linux", os: "linux", chapters: perdeChapters },
    ],
  },
  {
    slug: "pulse",
    name: "Pulse",
    form: "desktop",
    platforms: ["macOS", "Linux"],
    summary: "My home server, live in the menu bar: a health score, CPU, temperature, fan, network and every Docker container.",
    repo: "Pulse",
    action: { label: "Download", href: "https://pulse.kutluhangil.dev" },
    src: "/apps/pulse/?os=mac",
    views: [
      {
        platform: "macOS",
        src: "/apps/pulse/?os=mac",
        chapters: [
          { id: "panel", title: "Menu bar panel", note: "One click on the server in the menu bar opens all of it.", icon: PanelTop, act: pulsePanel },
          { id: "tools", title: "Tools menu", note: "Right-click it for SSH, Portainer, Cockpit and the sites.", icon: MousePointerClick, act: (d) => rightClick(d, "[data-item]") },
          { id: "logs", title: "Container logs", note: "Open a container to read its last log lines.", icon: ScrollText, act: (d) => (pulsePanel(d), click(d, "[data-c]")) },
          { id: "settings", title: "Settings", note: "Change the icon or the alerts; the menu bar follows.", icon: SlidersHorizontal, act: (d) => (pulsePanel(d), click(d, "[data-settings]")) },
        ],
      },
      {
        platform: "Linux",
        src: "/apps/pulse/?os=linux",
        chapters: [
          { id: "window", title: "Tray window", note: "The same server in GTK 4 and libadwaita, from the GNOME top bar.", icon: PanelTop, act: (d) => void (d.querySelector(".adw") || click(d, "[data-tray]")) },
          { id: "tray", title: "Tray menu", note: "Right-click the tray icon for the tools.", icon: MousePointerClick, act: (d) => rightClick(d, "[data-tray]") },
          {
            id: "menu",
            title: "App menu",
            note: "Preferences, reload and the about window.",
            icon: SlidersHorizontal,
            act: (d) => {
              if (!d.querySelector(".adw")) click(d, "[data-tray]");
              setTimeout(() => click(d, "[data-menu]"), 300);
            },
          },
        ],
      },
    ],
  },
  {
    slug: "lunula",
    name: "Lunula",
    form: "desktop",
    platforms: ["macOS"],
    summary: "A Dynamic Island for the Mac notch: now playing, a timer, your next event and a shelf for files. Hover the notch, it is live.",
    repo: "Lunula",
    src: "/apps/lunula/",
    views: [
      {
        platform: "macOS",
        chapters: [
          { id: "notch", title: "The notch", note: "Lunula sits in the notch; hover it and the island opens.", icon: Sparkles },
          { id: "music", title: "Now playing", note: "Cover art, the waveform and the controls, from any player.", icon: Music },
          { id: "timer", title: "Timer", note: "Start a focus timer; it keeps counting in the closed notch.", icon: Timer },
          { id: "shelf", title: "Shelf", note: "Drag files up to the notch and drop them anywhere later.", icon: Archive },
          { id: "settings", title: "Settings", note: "Pick what the island shows, and in which order.", icon: Settings },
        ],
      },
    ],
  },
  {
    slug: "screendrop",
    name: "ScreenDrop",
    form: "desktop",
    platforms: ["macOS"],
    summary: "The iPhone NameDrop moment between two Mac displays: move the pointer across the seam and both screens ripple like water.",
    repo: "ScreenDrop",
    src: "/apps/screendrop/",
    views: [
      {
        platform: "macOS",
        chapters: [
          { id: "seam", title: "Cross the seam", note: "Move the pointer from one display to the other: both ripple.", icon: Waves, ms: 7000 },
          { id: "settings", title: "Settings", note: "Strength, colour and which edges count, from the menu bar.", icon: SlidersHorizontal },
        ],
      },
    ],
  },
  {
    slug: "quotadeck",
    name: "QuotaDeck",
    form: "desktop",
    platforms: ["macOS"],
    summary: "Your coding agents’ rate limits in the menu bar: Claude Code, Codex, Copilot and more, read from the logs they already write.",
    repo: "QuotaDeck",
    src: "/apps/quotadeck/",
    fluid: true,
    views: [
      {
        platform: "macOS",
        chapters: [
          { id: "panel", title: "Menu bar panel", note: "The real panel on demo numbers: quota, CPU, memory and Docker.", icon: PanelTop },
          { id: "dashboard", title: "Dashboard", note: "Health, AI quota, a heat field of the chip and the top processes.", icon: LayoutGrid },
          { id: "docker", title: "Docker", note: "Every compose project, its containers and their health.", icon: Layers },
          { id: "ai", title: "AI quota", note: "How fast each agent is burning its window, and when it resets.", icon: Gauge },
        ],
      },
    ],
  },
  {
    slug: "liftgenius",
    name: "LiftGenius",
    form: "phone",
    platforms: ["iOS", "Android"],
    summary: "A CRM for personal trainers: clients and their packages, the day’s sessions, progress charts and the month’s income.",
    repo: "LiftGeniusAPP-Showcase",
    src: "/apps/liftgenius/",
    bar: { bg: "#fbf3ee", ink: "dark" },
    views: [
      {
        platform: "iOS",
        os: "ios",
        chapters: [
          { id: "home", title: "Home", note: "This month’s income, today’s sessions and the week at a glance.", icon: House },
          { id: "clients", title: "Clients", note: "Every client with their goal and the sessions left in the package.", icon: Users },
          { id: "client", title: "Client profile", note: "Contact, body data and the weight curve, one tap away.", icon: UserRound },
          { id: "calendar", title: "Calendar", note: "The day’s sessions; start one or mark it done.", icon: CalendarDays },
          { id: "profile", title: "Profile", note: "The gym, the team and the app’s settings.", icon: Settings },
        ],
      },
    ],
  },
  {
    slug: "vakti",
    name: "Vakti",
    form: "phone",
    platforms: ["Android"],
    summary: "One calm card a day on wellness and parenting: what to do, when and why. Free, no ads, fully offline.",
    repo: "VAKTI-Showcase",
    action: { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.studiorosemary.vakti" },
    src: "/apps/vakti/",
    bar: { bg: "#f7f3ec", ink: "dark" },
    views: [
      {
        platform: "Android",
        os: "android",
        chapters: [
          { id: "feed", title: "Feed", note: "One card at a time; swipe it away for the next.", icon: Sparkles },
          { id: "detail", title: "Tip", note: "Where the habit comes from, how to do it and a fun fact.", icon: BookOpen },
          { id: "browse", title: "Browse", note: "Six wellness topics, each with its own painting.", icon: Compass },
          { id: "favorites", title: "Favorites", note: "Tap the heart on a card to keep it here.", icon: Heart },
          { id: "settings", title: "Settings", note: "A daily streak, language, theme and a gentle reminder.", icon: Settings },
        ],
      },
    ],
  },
  {
    slug: "subsense",
    name: "SubSense",
    form: "phone",
    platforms: ["Android", "macOS"],
    summary: "A subscription tracker that needs no account: the real monthly spend, renewal reminders, a calendar and a yearly Wrapped.",
    repo: "SubSense-Showcase",
    src: "/apps/subsense/#/overview",
    bar: { bg: "#fbf9fe", ink: "dark" },
    views: [
      {
        platform: "Android",
        os: "android",
        chapters: [
          { id: "overview", title: "Overview", note: "The real app on sample data: what you pay this month and what renews next.", icon: House, hash: "/overview" },
          { id: "subs", title: "Subscriptions", note: "Every subscription with its price, cycle and next date.", icon: ListChecks, hash: "/subs" },
          { id: "calendar", title: "Calendar", note: "The month’s renewals, day by day.", icon: CalendarDays, hash: "/calendar" },
          { id: "insights", title: "Insights", note: "Where the money goes, by category and by month.", icon: BarChart3, hash: "/insights" },
          { id: "discover", title: "Discover", note: "Current Turkish and US prices for hundreds of services.", icon: Compass, hash: "/discover" },
        ],
      },
    ],
  },
  {
    slug: "rafca",
    name: "Rafça",
    form: "phone",
    platforms: ["iOS", "Android"],
    summary: "Photograph a bookshelf and every book is catalogued in seconds: spirit-level capture, perspective fix and on-device OCR.",
    repo: "Rafca",
    src: "/apps/rafca/",
    bar: { bg: "#0e0d0b", ink: "light" },
    views: [
      {
        platform: "iOS",
        os: "ios",
        chapters: [
          { id: "library", title: "Library", note: "Every book on every shelf, with the spine it was read from.", icon: Library },
          { id: "scan", title: "Scan a shelf", note: "A spirit level keeps the phone straight before the shot.", icon: Camera, ms: 6000 },
          { id: "results", title: "Spines", note: "Each spine is cut out, read on the phone and matched to a book.", icon: ScanLine },
          { id: "book", title: "Book", note: "The spine crop, its colours and where the book stands.", icon: BookOpen },
        ],
      },
    ],
  },
  {
    slug: "echomap",
    name: "Echo Map",
    form: "phone",
    platforms: ["iOS", "Android"],
    summary: "A sound map of your life: record the ambient sound of a place, pin it where it happened and hear it again years later.",
    repo: "EchoMap",
    src: "/apps/echomap/",
    bar: { bg: "#171a1f", ink: "light" },
    views: [
      {
        platform: "Android",
        os: "android",
        chapters: [
          { id: "map", title: "Map", note: "Every echo glows where it was recorded.", icon: MapPin },
          { id: "record", title: "Record", note: "Hold the mic and catch the sound of the place.", icon: Mic, ms: 6000 },
          { id: "save", title: "Save", note: "Give it a title and a line to remember it by.", icon: Tag },
          { id: "timeline", title: "Timeline", note: "Your echoes by year, oldest memories and all.", icon: Clock },
        ],
      },
    ],
  },
  {
    slug: "pricespawn",
    name: "PriceSpawn",
    form: "phone",
    platforms: ["iOS", "Android"],
    summary: "Game prices across every Turkish store, in your pocket: discounts, historic lows, free games and price alerts. Native SwiftUI and Compose.",
    repo: "PriceSpawn-Showcase",
    soon: true,
    src: "/apps/pricespawn/",
    bar: { bg: "#100c1c", ink: "light" },
    views: (["iOS", "Android"] as const).map((platform) => ({
      platform,
      os: platform.toLowerCase(),
      chapters: [
        { id: "home", title: "Home", note: "Today’s prices on a neon board, with the next big release counting down.", icon: House },
        { id: "games", title: "Games", note: "48,000 games; filter by Turkish support, Steam Deck or a historic low.", icon: Gamepad2 },
        { id: "game", title: "Game page", note: "Scores, store prices and whether to buy now or wait.", icon: Tag },
        { id: "library", title: "Library", note: "Follow a game with a target price; it tells you when it drops.", icon: Bell },
      ],
    })),
  },
];
