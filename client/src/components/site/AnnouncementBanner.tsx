import { useCallback, useMemo, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ChevronLeft, ChevronRight, Monitor, Smartphone, X } from "lucide-react";
import GlyphMoundVoiceInput from "@/components/ui/glyph-mound-voice-input";
import { APPS, type AppEntry } from "@/data/apps";
import { pickApp } from "@/lib/app-pick";
import { useContent, useLang, type Lang } from "@/lib/i18n";

const DISMISSED = "announcement-dismissed";

type BannerCopy = {
  title: string;
  text: string;
  accent: string;
  mound: string;
  bg: string;
  chip?: string;
};

/** Headline, subline and palette per app, in English and Turkish. Burnrate stays first. */
const COPY: Record<Lang, Record<string, BannerCopy>> = {
  en: {
    burnrate: {
      chip: "New",
      title: "See what your AI coding tools really use with Burnrate",
      text: "Tokens, cost and limits in your menu bar.",
      accent: "#ff9a3d",
      mound: "255,215,170",
      bg: "#022f2e",
    },
    perde: {
      title: "Turn your film folder into an Apple TV cinema with Perde",
      text: "Posters, scores, Turkish subtitles and 4K HDR playback.",
      accent: "#f5b971",
      mound: "245,222,190",
      bg: "#0b1a22",
    },
    pricespawn: {
      title: "Track every Turkish game store price in your pocket with PriceSpawn",
      text: "Discounts, all-time lows, free games and instant price alerts.",
      accent: "#f4e04d",
      mound: "248,236,160",
      bg: "#16140a",
    },
    farchime: {
      title: "A wind chime that rings with the wind where someone you miss lives — Farchime",
      text: "Live local wind turns distance into quiet music.",
      accent: "#86efac",
      mound: "196,242,214",
      bg: "#07251d",
    },
    hafizamda: {
      title: "Remember academic English before it fades with Hafızamda",
      text: "FSRS spaced repetition built for YDS, YÖKDİL, TOEFL and IELTS.",
      accent: "#fbbf24",
      mound: "250,224,155",
      bg: "#0f1c2e",
    },
    lunula: {
      title: "Give your MacBook notch a live Dynamic Island with Lunula",
      text: "Now playing, focus timer, file shelf, 2FA codes and agent approvals.",
      accent: "#c084fc",
      mound: "222,196,255",
      bg: "#140d26",
    },
    pulse: {
      title: "Watch your home server breathe live in the menu bar with Pulse",
      text: "Health score, CPU, temperature, fan and every Docker container.",
      accent: "#38bdf8",
      mound: "186,230,253",
      bg: "#081c2c",
    },
    subsense: {
      title: "Know every recurring subscription without an account — SubSense",
      text: "Real monthly spend, renewal calendar and a yearly Wrapped.",
      accent: "#f59e0b",
      mound: "248,214,152",
      bg: "#1b1610",
    },
    sepetim: {
      title: "Measure your own personal inflation from every receipt with Sepetim",
      text: "On-device receipt scanning, product history and basket trends.",
      accent: "#34d399",
      mound: "178,242,216",
      bg: "#072622",
    },
    rainwend: {
      title: "Follow a single raindrop from your street to the sea with Rainwend",
      text: "Real rivers, live watershed tracking and week-long journeys.",
      accent: "#7dd3fc",
      mound: "198,236,252",
      bg: "#081e2c",
    },
    liftgenius: {
      title: "Run your personal training studio from one calm app with LiftGenius",
      text: "Clients, session packages, progress curves and monthly income.",
      accent: "#fb923c",
      mound: "253,210,174",
      bg: "#24140d",
    },
    vakti: {
      title: "One calm wellness and parenting card a day with Vakti",
      text: "Free, zero ads and completely offline whenever you need a pause.",
      accent: "#fcd34d",
      mound: "248,230,175",
      bg: "#1c1910",
    },
    rafca: {
      title: "Photograph a bookshelf and catalogue every spine in seconds with Rafça",
      text: "Spirit-level capture, perspective fix and on-device OCR.",
      accent: "#f4a261",
      mound: "248,210,178",
      bg: "#1b1510",
    },
    akrabam: {
      title: "Tap through your family and hear the exact Turkish kinship word — Akrabam",
      text: "Regional dialects, spoken audio and a local family tree.",
      accent: "#fca5a5",
      mound: "252,206,206",
      bg: "#261214",
    },
    kirakanit: {
      title: "Document move-in condition with dual approval and one PDF — KiraKanıt",
      text: "Room-by-room photos, damage logs and side-by-side move-out checks.",
      accent: "#60a5fa",
      mound: "191,219,254",
      bg: "#0b1a2e",
    },
    screendrop: {
      title: "Feel the NameDrop ripple between two Mac displays with ScreenDrop",
      text: "Move your cursor across the seam and both screens shimmer like water.",
      accent: "#a5b4fc",
      mound: "204,212,254",
      bg: "#12122a",
    },
    echomap: {
      title: "Pin ambient sounds to the places they happened with Echo Map",
      text: "Build a living sound map of your life and replay memories years later.",
      accent: "#5eead4",
      mound: "184,245,236",
      bg: "#0b2024",
    },
    sesver: {
      title: "An offline acoustic beacon for earthquake rescue — Ses Ver",
      text: "Phones emit and detect sound patterns through rubble with no network.",
      accent: "#fb7185",
      mound: "253,190,200",
      bg: "#210c12",
    },
  },
  tr: {
    burnrate: {
      chip: "Yeni",
      title: "Yapay zekâ kod araçlarınızın gerçekte ne harcadığını Burnrate ile görün",
      text: "Token, maliyet ve limitler menü çubuğunuzda.",
      accent: "#ff9a3d",
      mound: "255,215,170",
      bg: "#022f2e",
    },
    perde: {
      title: "Diskinizdeki film klasörünü Perde ile Apple TV sinemasına çevirin",
      text: "Afişler, puanlar, Türkçe altyazı ve 4K HDR oynatma.",
      accent: "#f5b971",
      mound: "245,222,190",
      bg: "#0b1a22",
    },
    pricespawn: {
      title: "Türkiye’deki bütün oyun mağazalarını PriceSpawn ile cebinizde takip edin",
      text: "İndirimler, en düşük fiyatlar, ücretsiz oyunlar ve fiyat alarmı.",
      accent: "#f4e04d",
      mound: "248,236,160",
      bg: "#16140a",
    },
    farchime: {
      title: "Özlediğiniz birinin yaşadığı yerdeki rüzgârla çalan çan — Farchime",
      text: "Oradaki gerçek rüzgâr, mesafeyi sakin bir sese dönüştürür.",
      accent: "#86efac",
      mound: "196,242,214",
      bg: "#07251d",
    },
    hafizamda: {
      title: "Dil sınavı kelimelerini tam unutacakken Hafızamda ile hatırlayın",
      text: "YDS, YÖKDİL, TOEFL ve IELTS için FSRS aralıklı tekrar.",
      accent: "#fbbf24",
      mound: "250,224,155",
      bg: "#0f1c2e",
    },
    lunula: {
      title: "MacBook çentiğine Lunula ile canlı bir Dynamic Island kazandırın",
      text: "Çalan müzik, zamanlayıcı, dosya rafı, 2FA kodları ve ajan onayları.",
      accent: "#c084fc",
      mound: "222,196,255",
      bg: "#140d26",
    },
    pulse: {
      title: "Ev sunucunuzu menü çubuğundan Pulse ile canlı izleyin",
      text: "Sağlık puanı, işlemci, sıcaklık, fan ve bütün Docker konteynerleri.",
      accent: "#38bdf8",
      mound: "186,230,253",
      bg: "#081c2c",
    },
    subsense: {
      title: "Hesap açmadan bütün aboneliklerinizi SubSense ile takip edin",
      text: "Gerçek aylık harcama, yenileme takvimi ve yıllık özet.",
      accent: "#f59e0b",
      mound: "248,214,152",
      bg: "#1b1610",
    },
    sepetim: {
      title: "Market fişlerinden kendi kişisel enflasyonunuzu Sepetim ile ölçün",
      text: "Cihazda fiş tarama, ürün fiyat geçmişi ve sepet değişimi.",
      accent: "#34d399",
      mound: "178,242,216",
      bg: "#072622",
    },
    rainwend: {
      title: "Tek bir yağmur damlasını sokağınızdan denize kadar Rainwend ile izleyin",
      text: "Gerçek nehirler, canlı akış rotası ve günler süren yolculuk.",
      accent: "#7dd3fc",
      mound: "198,236,252",
      bg: "#081e2c",
    },
    liftgenius: {
      title: "Kişisel antrenörlük işinizi LiftGenius ile tek uygulamadan yönetin",
      text: "Üyeler, seans paketleri, gelişim grafikleri ve aylık gelir.",
      accent: "#fb923c",
      mound: "253,210,174",
      bg: "#24140d",
    },
    vakti: {
      title: "Sağlıklı yaşam ve ebeveynlik için günde bir sakin kart — Vakti",
      text: "Ücretsiz, reklamsız ve tamamen çevrimdışı.",
      accent: "#fcd34d",
      mound: "248,230,175",
      bg: "#1c1910",
    },
    rafca: {
      title: "Kitaplığınızın fotoğrafını çekin, bütün kitaplar Rafça ile dizilsin",
      text: "Su terazili çekim, perspektif düzeltme ve cihazda metin okuma.",
      accent: "#f4a261",
      mound: "248,210,178",
      bg: "#1b1510",
    },
    akrabam: {
      title: "Aile zincirini kurun, doğru akrabalık hitabını Akrabam ile duyun",
      text: "Yöresel karşılıklar, sesli telaffuz ve yerel soy ağacı.",
      accent: "#fca5a5",
      mound: "252,206,206",
      bg: "#261214",
    },
    kirakanit: {
      title: "Kiracı ve ev sahibi onaylı teslim tutanağını KiraKanıt ile oluşturun",
      text: "Oda oda fotoğraf, hasar listesi ve tek PDF çıktı.",
      accent: "#60a5fa",
      mound: "191,219,254",
      bg: "#0b1a2e",
    },
    screendrop: {
      title: "İki Mac ekranı arasında NameDrop su dalgasını ScreenDrop ile hissedin",
      text: "İmleç ekran kenarından geçince iki ekran da su gibi dalgalanır.",
      accent: "#a5b4fc",
      mound: "204,212,254",
      bg: "#12122a",
    },
    echomap: {
      title: "Bulunduğunuz yerin sesini haritaya iğneleyin — Echo Map",
      text: "Hayatınızın ses haritasını çıkarın, yıllar sonra yeniden dinleyin.",
      accent: "#5eead4",
      mound: "184,245,236",
      bg: "#0b2024",
    },
    sesver: {
      title: "Depremler için internetsiz sesli işaret — Ses Ver",
      text: "Bir telefon ses deseni yollar, öteki gürültü içinden algılar.",
      accent: "#fb7185",
      mound: "253,190,200",
      bg: "#210c12",
    },
  },
};

const ORDER = [
  "burnrate",
  "perde",
  "pricespawn",
  "farchime",
  "hafizamda",
  "lunula",
  "pulse",
  "subsense",
  "sepetim",
  "rainwend",
  "liftgenius",
  "vakti",
  "rafca",
  "akrabam",
  "kirakanit",
  "screendrop",
  "echomap",
  "sesver",
];

const BANNER_TIMING = {
  firstWord: 0.25,
  perWord: 0.13,
  flight: 0.52,
  resolve: 0.42,
  thinkAfter: 0.2,
  think: 0.85,
  hold: 3.4,
  clearStagger: 0.024,
  clearDur: 0.36,
  emptyGap: 0.16,
  restBeforeTap: 0.08,
};

function previewSrc(slug: string) {
  return slug === "burnrate" ? "/images/burnrate-panel.webp" : `/images/previews/${slug}.webp`;
}

/**
 * Top showcase strip cycling through all 18 desktop and mobile apps.
 * The headline rises from a shimmering glyph mound (without voice/mic controls),
 * while the matching desktop or phone preview peeks up on the right.
 */
export function AnnouncementBanner() {
  const lang = useLang();
  const { hero, apps: appsText, footer } = useContent();
  const { news } = hero;
  const reduce = useReducedMotion() ?? false;

  const [open, setOpen] = useState(() => {
    try {
      return localStorage.getItem(DISMISSED) !== news.app;
    } catch {
      return true;
    }
  });
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const items = useMemo(() => {
    const bySlug = new Map(APPS[lang].map((a) => [a.slug, a]));
    return ORDER.map((slug) => bySlug.get(slug)).filter((a): a is AppEntry => Boolean(a));
  }, [lang]);

  const step = useCallback(
    (dir: 1 | -1) => {
      setIndex((i) => (i + dir + items.length) % items.length);
    },
    [items.length],
  );

  const advance = useCallback(() => {
    setIndex((i) => (i + 1) % items.length);
  }, [items.length]);

  if (!open || !items.length) return null;

  const app = items[index % items.length];
  const copy = COPY[lang][app.slug] ?? {
    title: `${app.name} — ${app.summary}`,
    text: app.platforms.join(", "),
    accent: "#ff9a3d",
    mound: "244,244,244",
    bg: "#022f2e",
  };
  const isPhone = app.form === "phone";
  const androidOnly = isPhone && app.platforms.length === 1 && app.platforms[0] === "Android";
  const actionHref = app.action?.href;
  const actionLabel = app.action ? appsText.actions[app.action.kind] : footer.tryHere;
  const PlatformIcon = isPhone ? Smartphone : Monitor;

  const close = () => {
    setOpen(false);
    try {
      localStorage.setItem(DISMISSED, news.app);
    } catch {
      // Closed for this visit only when storage is blocked.
    }
  };

  const openInShowcase = () => {
    pickApp(app.slug);
    document.getElementById("apps")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <aside
      className="announcement"
      data-solid="box"
      aria-label={news.label}
      style={{ "--banner-bg": copy.bg, "--banner-accent": copy.accent } as CSSProperties}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="announcement-body">
        <div className="announcement-meta">
          <span className="announcement-chip">{copy.chip ?? app.name}</span>
          <span className="announcement-platform">
            <PlatformIcon className="size-3.5" aria-hidden />
            {app.platforms.join(" · ")}
          </span>
          <div className="announcement-nav">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label={appsText.previousApps}
              className="announcement-step"
            >
              <ChevronLeft className="size-3.5" aria-hidden />
            </button>
            <span className="tabular-nums">
              {index + 1}/{items.length}
            </span>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label={appsText.moreApps}
              className="announcement-step"
            >
              <ChevronRight className="size-3.5" aria-hidden />
            </button>
          </div>
        </div>

        <GlyphMoundVoiceInput
          key={`${lang}-${app.slug}`}
          headless
          showControls={false}
          variant="glyph"
          phrase={copy.title}
          highlight={app.name}
          accentColor={copy.accent}
          moundColor={copy.mound}
          autoPlay={!reduce}
          paused={paused}
          timing={BANNER_TIMING}
          onCycleComplete={advance}
          className="announcement-mound"
          textClassName="announcement-title"
        />

        <p className="announcement-sub">
          <span>{copy.text}</span>{" "}
          {actionHref ? (
            <a href={actionHref} target="_blank" rel="noopener noreferrer" className="announcement-link">
              {actionLabel} <ArrowRight className="inline size-4" aria-hidden />
            </a>
          ) : (
            <a
              href="#apps"
              onClick={(e) => {
                e.preventDefault();
                openInShowcase();
              }}
              className="announcement-link"
            >
              {actionLabel} <ArrowRight className="inline size-4" aria-hidden />
            </a>
          )}
        </p>
      </div>

      <button
        type="button"
        onClick={openInShowcase}
        aria-label={`${app.name} — ${footer.tryHere}`}
        className="announcement-stage"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={app.slug}
            className={isPhone ? "announcement-phone" : "announcement-desktop"}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12, filter: "blur(6px)" }}
            transition={{ duration: reduce ? 0.15 : 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            {isPhone && (
              <span
                className="announcement-phone-bar"
                style={{
                  background: app.bar?.bg ?? "#111",
                  color: app.bar?.ink === "light" ? "#fff" : "#111",
                }}
                aria-hidden
              >
                <span>9:41</span>
                <span className={androidOnly ? "announcement-phone-dot" : "announcement-phone-island"} />
                <span className="announcement-phone-batt" />
              </span>
            )}
            <img
              src={previewSrc(app.slug)}
              alt=""
              width={isPhone ? 156 : 250}
              height={isPhone ? 200 : 164}
              loading={index === 0 ? "eager" : "lazy"}
              decoding="async"
            />
          </motion.span>
        </AnimatePresence>
      </button>

      <button type="button" onClick={close} aria-label={news.close} className="announcement-close">
        <X className="size-5" aria-hidden />
      </button>
    </aside>
  );
}
