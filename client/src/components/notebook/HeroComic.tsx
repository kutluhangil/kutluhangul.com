import { useEffect, useState } from "react";
import { InkwellScrollComic, type ComicCopy } from "@/components/ui/inkwell-scroll-comic";
import { APPS } from "@/data/apps";

const LANG_KEY = "hero-comic-lang";

const shipped = APPS.filter((a) => !a.soon);
const firstFour = shipped.slice(0, 4).map((a) => a.name).join(", ");

// The story so far, told across the comic's three panels: the cracked plain is the old road,
// the face looking up is the switch, the steps and the red disc are the work and the next idea.
const COPY: Record<"en" | "tr", ComicCopy> = {
  en: {
    captions: [
      "Chapter I. Eight years of hotel lobbies and Amazon tickets. A good school, the wrong road.",
      "In 2024 I picked up a keyboard and started walking.",
      "Then the idea turned up. From the side, at 2 a.m., as always.",
      "I’m Kutluhan. I design and build apps for Mac, Windows, Linux and the phone in your pocket.",
      `Step by step: ${firstFour}… ${shipped.length} shipped so far. Mostly at night.`,
      "Until one small red dot of an idea is all you can see. Rebuild it, break it, ship it.",
    ],
    outro: "The next chapter starts with a hello.",
    tagline: "full stack developer, Istanbul",
    cta: { label: "Say hello", href: "#contact" },
    chapter: "Ch.",
    hint: "scroll inside to read",
    panels: [
      "Panel one: a cloaked traveller walks alone across a cracked plain under a black sky",
      "Panel two: the traveller looks up as the idea arrives",
      "Panel three: the traveller climbs stone steps toward a monolith with a red disc, under a full moon",
    ],
  },
  tr: {
    captions: [
      "Bölüm I. Sekiz yıl otel lobileri ve Amazon talepleri. İyi bir okul, yanlış bir yol.",
      "2024’te klavyeyi aldım ve yürümeye başladım.",
      "Sonra fikir geldi. Her zamanki gibi yandan, gece ikide.",
      "Ben Kutluhan. Mac, Windows, Linux ve cebindeki telefon için uygulama tasarlıyor, yazıyorum.",
      `Adım adım: ${firstFour}… şimdiye dek ${shipped.length} uygulama. Çoğu gece yazıldı.`,
      "Ta ki küçük, kırmızı bir fikir noktasından başka bir şey görünmeyene dek. Yeniden kur, boz, yayınla.",
    ],
    outro: "Sonraki bölüm bir merhabayla başlar.",
    tagline: "full stack geliştirici, İstanbul",
    cta: { label: "Merhaba de", href: "#contact" },
    chapter: "Böl.",
    hint: "okumak için içinde kaydır",
    panels: [
      "Birinci kare: pelerinli bir yolcu kara bir gökyüzü altında çatlamış bir ovada yalnız yürüyor",
      "İkinci kare: fikir gelirken yolcu başını kaldırıyor",
      "Üçüncü kare: yolcu dolunayın altında, kırmızı diskli bir anıta çıkan taş basamakları tırmanıyor",
    ],
  },
};

function startLang(): "en" | "tr" {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === "en" || saved === "tr") return saved;
  } catch {}
  return navigator.language?.toLowerCase().startsWith("tr") ? "tr" : "en";
}

/** The hero's right half on laptops: the story so far as a comic read by scrolling inside it, in English or Turkish. */
export function HeroComic() {
  // the hero hides its right half below lg, so phones never load the art or run the frame loop
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setWide(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  if (!wide) return null;

  return (
    <div className="ml-auto w-full max-w-[40rem]">
      <InkwellScrollComic
        name="Kutluhan"
        height="min(74svh, 640px)"
        copy={COPY}
        lang={startLang()}
        onLangChange={(l) => {
          try {
            localStorage.setItem(LANG_KEY, l);
          } catch {}
        }}
        background="transparent"
      />
    </div>
  );
}
