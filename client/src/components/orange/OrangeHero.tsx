import { MainframeHero } from "@/components/ui/mainframe-hero";
import { orange, profile } from "@/data/content";

const navigation = [
  { label: "Apps", href: "#apps" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function OrangeHero() {
  return (
    <MainframeHero
      brandName={profile.name}
      email={profile.email}
      role={`${profile.role} · Istanbul`}
      headline={orange.headline}
      promptText={orange.prompt}
      navigation={navigation}
      primary={{ label: "Explore my apps", href: "#apps" }}
      secondary={{ label: "Say hello", href: "#contact" }}
    />
  );
}
