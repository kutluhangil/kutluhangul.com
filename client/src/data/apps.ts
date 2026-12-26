// The apps I've shipped that live outside the browser: Mac, Linux and phone apps.
// Each one runs in the tour as a working copy, an iframe from client/public/apps/<slug>/:
// Burnrate, Perde and Pulse are their own sites' tours, SubSense is the real app built on demo data,
// the rest are copies drawn from each app's source. A chapter drives its copy: a message the page answers
// (public/apps/_kit/tour.js), a hash route, or a click done for the visitor.
import {
  Activity,
  Archive,
  Award,
  BarChart3,
  Bell,
  BookOpen,
  Calculator,
  CalendarDays,
  Camera,
  Captions,
  ChartLine,
  ClipboardList,
  Clock,
  Coins,
  Columns2,
  Compass,
  Dices,
  Droplets,
  Film,
  Folder,
  Gamepad2,
  Gauge,
  Heart,
  House,
  KeyRound,
  Layers,
  LayoutGrid,
  Library,
  ListChecks,
  MapPin,
  MessageSquare,
  Mic,
  Moon,
  MousePointerClick,
  Music,
  Network,
  PanelTop,
  Play,
  RadioTower,
  Route,
  ScanLine,
  ScrollText,
  Settings,
  ShieldCheck,
  ShoppingBasket,
  SlidersHorizontal,
  Sparkles,
  Tag,
  Timer,
  UserRound,
  Users,
  WandSparkles,
  Waves,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { APPS_TR } from "@/data/apps.tr";
import type { Lang } from "@/lib/i18n";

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
  /** Public repo the GitHub button opens (a showcase repo when the source is private); none while the app is unreleased. */
  repo?: string;
  action?: { kind: "download" | "website" | "play" | "appstore"; href: string };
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

const burnrateChapters: Chapter[] = [
  { id: "overview", title: "Overview", note: "Today, week, month and year: cost, tokens and the limit of every tool.", icon: BarChart3, ms: 6200 },
  { id: "live", title: "Live session", note: "The character works while an AI tool works, and sleeps when it stops.", icon: Activity, ms: 6400 },
  { id: "details", title: "Tool tabs", note: "One tool at a time: its pace, spend per window and recent sessions.", icon: Layers, ms: 6600 },
  { id: "quotas", title: "Subscription limits", note: "Five-hour and weekly use, measured on this device, with reset times.", icon: Gauge, ms: 6400 },
  { id: "money", title: "Currency & budget", note: "USD, EUR or TRY at the daily ECB rate, and a month-end forecast.", icon: Coins, ms: 6400 },
  { id: "settings", title: "Settings & layout", note: "Drag the tiles into order, hide the ones you don’t need.", icon: Settings, ms: 6800 },
];

const PHONES = ["iOS", "Android"] as const;
/** The same chapters on both phone systems. */
const onBoth = (chapters: Chapter[]): AppView[] => PHONES.map((platform) => ({ platform, os: platform.toLowerCase(), chapters }));

const apps: AppEntry[] = [
  {
    slug: "burnrate",
    name: "Burnrate",
    form: "desktop",
    platforms: ["macOS", "Windows", "Linux"],
    summary: "What your AI coding tools really use, in the menu bar: tokens, cost and limits for Claude Code, Codex and Antigravity, read from local logs.",
    repo: "Burnrate",
    action: { kind: "download", href: "https://burnrate.kutluhangil.dev/en/" },
    src: "/apps/burnrate/?lang=en",
    views: [
      { platform: "macOS", os: "macos", chapters: burnrateChapters },
      { platform: "Windows", os: "windows", chapters: burnrateChapters },
      { platform: "Linux", os: "linux", chapters: burnrateChapters },
    ],
  },
  {
    slug: "perde",
    name: "Perde",
    form: "desktop",
    platforms: ["macOS", "Windows", "Linux"],
    summary: "Turns the folder of films on your disk into an Apple TV style cinema: posters, scores, Turkish subtitles and 4K HDR playback.",
    repo: "Perde-Releases",
    action: { kind: "download", href: "https://perde.kutluhangil.dev/en/" },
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
    action: { kind: "download", href: "https://pulse.kutluhangil.dev" },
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
          { id: "approve", title: "Approvals", note: "An AI agent asks before it runs a command; answer from the notch.", icon: ShieldCheck },
          { id: "codes", title: "2FA codes", note: "Two-factor codes behind Touch ID, one click to copy.", icon: KeyRound, ms: 7400 },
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
    slug: "pricespawn",
    name: "PriceSpawn",
    form: "phone",
    platforms: ["iOS", "Android"],
    summary: "Game prices across every Turkish store, in your pocket: discounts, historic lows, free games and price alerts. Native SwiftUI and Compose.",
    repo: "PriceSpawn-Showcase",
    action: { kind: "website", href: "https://pricespawn.kutluhangil.dev/" },
    soon: true,
    src: "/apps/pricespawn/",
    bar: { bg: "#060404", ink: "light" },
    views: onBoth([
      { id: "today", title: "Today", note: "The day’s best price as a poster, with every store below it.", icon: House },
      { id: "game", title: "Game page", note: "Store prices side by side, and whether to buy now or wait.", icon: Gamepad2 },
      { id: "history", title: "Price history", note: "Every drop on one chart, down to the all-time low.", icon: ChartLine },
      { id: "watchlist", title: "Watchlist", note: "Follow a game with a target price; it tells you when it drops.", icon: Bell },
      { id: "play", title: "What to play?", note: "Tell it your evening and it picks a game for you.", icon: Dices },
      { id: "genres", title: "Genres", note: "The whole catalogue by genre.", icon: LayoutGrid },
    ]),
  },
  {
    slug: "subsense",
    name: "SubSense",
    form: "phone",
    platforms: ["Android", "macOS"],
    summary: "A subscription tracker that needs no account: the real monthly spend, renewal reminders, a calendar and a yearly Wrapped.",
    repo: "SubSense-Showcase",
    action: { kind: "play", href: "https://play.google.com/store/apps/details?id=com.subsense.apps" },
    src: "/apps/subsense/#/overview",
    bar: { bg: "#ebe9e5", ink: "dark" },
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
    slug: "hafizamda",
    name: "Hafızamda",
    form: "phone",
    platforms: ["iOS", "Android"],
    summary: "Vocabulary for Turkish language exams, scheduled by FSRS: it brings a word back just before you would forget it.",
    repo: "dil-sinavi-hazirlik",
    action: { kind: "website", href: "https://dil-sinavi.kutluhangil.dev" },
    soon: true,
    src: "/apps/hafizamda/",
    bar: { bg: "#f3f6f9", ink: "dark" },
    views: onBoth([
      { id: "today", title: "Today", note: "What is due now, and nothing more.", icon: House },
      { id: "study", title: "Study", note: "Turn the card, say how well you knew it.", icon: Layers },
      { id: "quiz", title: "Quiz", note: "The same words as exam questions.", icon: ListChecks },
      { id: "stats", title: "Statistics", note: "How much stays in memory, week by week.", icon: BarChart3 },
      { id: "badges", title: "Badges", note: "Small milestones on the way to the exam.", icon: Award },
      { id: "profile", title: "Profile", note: "Your exam, your goal and the daily pace.", icon: UserRound },
    ]),
  },
  {
    slug: "rainwend",
    name: "Rainwend",
    form: "phone",
    platforms: ["iOS", "Android"],
    summary: "Follow one raindrop from your street to the sea, in real time, along the actual rivers it would take.",
    soon: true,
    src: "/apps/rainwend/",
    bar: { bg: "#e6eff3", ink: "dark" },
    views: onBoth([
      { id: "home", title: "Your drop", note: "Where it is right now, and how far it still has to go.", icon: Droplets },
      { id: "plan", title: "The route", note: "The streams and rivers between you and the sea.", icon: Route },
      { id: "log", title: "Log", note: "A line for every place it passes.", icon: ScrollText },
      { id: "meet", title: "A meeting", note: "Two drops from different towns share a river.", icon: Users },
      { id: "sea", title: "The sea", note: "The day it arrives.", icon: Waves },
    ]),
  },
  {
    slug: "farchime",
    name: "Farchime",
    form: "phone",
    platforms: ["iOS"],
    summary: "A wind chime that rings with the wind where someone you miss lives.",
    soon: true,
    src: "/apps/farchime/",
    bar: { bg: "#eff5f2", ink: "dark" },
    views: [
      {
        platform: "iOS",
        os: "ios",
        chapters: [
          { id: "chime", title: "The chime", note: "It moves with the wind blowing there right now.", icon: Wind },
          { id: "people", title: "People", note: "One chime for each person, in the place they live.", icon: Users },
          { id: "tune", title: "Tune", note: "Choose the tubes and the scale they are tuned to.", icon: Music },
          { id: "rings", title: "Rings", note: "When it rang, and how hard the wind blew.", icon: Bell },
          { id: "night", title: "Night", note: "Quiet hours, for falling asleep to it.", icon: Moon },
        ],
      },
    ],
  },
  {
    slug: "sepetim",
    name: "Sepetim",
    form: "phone",
    platforms: ["iOS"],
    summary: "Your own inflation rate: scan a receipt and see how the things you actually buy have changed in price.",
    action: { kind: "website", href: "https://sepetim.kutluhangil.dev" },
    soon: true,
    src: "/apps/sepetim/",
    bar: { bg: "#eaefef", ink: "dark" },
    views: [
      {
        platform: "iOS",
        os: "ios",
        chapters: [
          { id: "summary", title: "Summary", note: "Your basket against the months before.", icon: BarChart3 },
          { id: "scan", title: "Scan a receipt", note: "The lines are read on the phone; you confirm them.", icon: ScanLine },
          { id: "product", title: "Product", note: "One product’s price, purchase by purchase.", icon: Tag },
          { id: "products", title: "Products", note: "Everything you buy, with how far each has moved.", icon: ShoppingBasket },
        ],
      },
    ],
  },
  {
    slug: "akrabam",
    name: "Akrabam",
    form: "phone",
    platforms: ["iOS", "Android"],
    summary: "Turkish has a word for every relative. Tap your way through the family and it tells you the right one, and says it aloud.",
    soon: true,
    src: "/apps/akrabam/",
    bar: { bg: "#fbf3ec", ink: "dark" },
    views: onBoth([
      { id: "calc", title: "Calculator", note: "Mother’s, brother’s, wife: tap the chain, get the word.", icon: Calculator },
      { id: "region", title: "Regions", note: "The same relative, called differently across the country.", icon: MapPin },
      { id: "tree", title: "Family tree", note: "The whole family with the word for each of them.", icon: Network },
      { id: "learn", title: "Learn", note: "Short lessons on who is who.", icon: BookOpen },
      { id: "quiz", title: "Quiz", note: "A few questions to see what stuck.", icon: ListChecks },
    ]),
  },
  {
    slug: "kirakanit",
    name: "KiraKanıt",
    form: "phone",
    platforms: ["iOS", "Android"],
    summary: "A move-in record that tenant and landlord both approve: photos room by room, a damage list and one PDF.",
    repo: "KiraKanit",
    soon: true,
    src: "/apps/kirakanit/",
    bar: { bg: "#f4f6f9", ink: "dark" },
    views: onBoth([
      { id: "report", title: "Report", note: "The flat, room by room, and what is left to record.", icon: ClipboardList },
      { id: "capture", title: "Capture", note: "Photograph a spot; it is filed under its room.", icon: Camera },
      { id: "compare", title: "Compare", note: "Move-in and move-out, side by side.", icon: Columns2 },
      { id: "approve", title: "Approve", note: "Both sides approve and the report becomes a PDF.", icon: ShieldCheck },
    ]),
  },
  {
    slug: "sesver",
    name: "Ses Ver",
    form: "phone",
    platforms: ["iOS", "Android"],
    summary: "An acoustic beacon for earthquakes, in development: one phone sends a sound pattern, another listens for it. No network needed.",
    repo: "Ses-Ver",
    soon: true,
    src: "/apps/sesver/",
    bar: { bg: "#000000", ink: "light" },
    views: onBoth([
      { id: "prep", title: "Ready check", note: "Sound, battery and permissions, checked beforehand.", icon: ListChecks },
      { id: "beacon", title: "Beacon", note: "The phone repeats its own sound pattern.", icon: RadioTower },
      { id: "listen", title: "Listen", note: "Another phone picks the pattern out of the noise.", icon: Mic },
      { id: "near", title: "Signal", note: "How strong it is where you are standing.", icon: Activity },
      { id: "map", title: "Strength map", note: "The readings around the area, on one map.", icon: MapPin },
    ]),
  },
  {
    slug: "liftgenius",
    name: "LiftGenius",
    form: "phone",
    platforms: ["iOS", "Android"],
    summary: "A CRM for personal trainers: clients and their packages, the day’s sessions, progress charts and the month’s income.",
    repo: "LiftGeniusAPP-Showcase",
    action: { kind: "appstore", href: "https://apps.apple.com/app/id6789139513" },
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
    action: { kind: "play", href: "https://play.google.com/store/apps/details?id=com.studiorosemary.vakti" },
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
    slug: "rafca",
    name: "Rafça",
    form: "phone",
    platforms: ["iOS", "Android"],
    summary: "Photograph a bookshelf and every book is catalogued in seconds: spirit-level capture, perspective fix and on-device OCR.",
    repo: "Rafca",
    action: { kind: "website", href: "https://rafca.kutluhangil.dev" },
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
    action: { kind: "website", href: "https://echomap.kutluhangil.dev" },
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
];

/** Burnrate and Perde speak both languages; their copies take it from the address. */
const inTurkish = (app: AppEntry): AppEntry => {
  const words = APPS_TR[app.slug];
  return {
    ...app,
    summary: words.summary,
    src: app.src.replace("lang=en", "lang=tr"),
    action: app.action && { ...app.action, href: words.href ?? app.action.href },
    views: app.views.map((v) => ({
      ...v,
      chapters: v.chapters.map((c) => ({ ...c, title: words.chapters[c.id][0], note: words.chapters[c.id][1] })),
    })),
  };
};

/** The same apps in the same order, in each language. */
export const APPS: Record<Lang, AppEntry[]> = { en: apps, tr: apps.map(inTurkish) };
