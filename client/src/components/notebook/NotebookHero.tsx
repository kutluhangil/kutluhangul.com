import Henry, { ExperienceBadge, MarkerHighlight, NoWrap, SoftBreak, type HenryNavItem } from "@/components/ui/henry";
import { HeroAppIndex } from "@/components/notebook/HeroAppIndex";
import { notebook, profile } from "@/data/content";

// three links: with the greeting beside them, a fourth no longer fits a phone's width
const NAV: HenryNavItem[] = [
  { label: "Apps", key: "a", href: "#apps" },
  { label: "Work", key: "w", href: "#work" },
  { label: "Contact", key: "c", href: "#contact" },
];

const AVATARS = [
  { src: "/hero/avatar-photo.webp", alt: "" },
  { src: "/hero/avatar-blueprint.webp", alt: "" },
];

export function NotebookHero() {
  const { hotels, amazon, studio } = notebook.experience;

  return (
    <Henry
      greeting={notebook.greeting}
      label={notebook.label}
      status={notebook.status}
      nav={NAV}
      headline={
        <>
          I turn ideas into <br />
          shipped <MarkerHighlight>software</MarkerHighlight>
        </>
      }
      description={
        <>
          I’m Kutluhan, a full stack developer in Istanbul.
          <SoftBreak /> Eight years of guest service in{" "}
          <NoWrap>
            <ExperienceBadge item={hotels} />
          </NoWrap>{" "}
          and{" "}
          <NoWrap>
            <ExperienceBadge item={amazon} />
          </NoWrap>{" "}
          taught me to sweat the details.
          <SoftBreak /> Since 2024 I build for the web as{" "}
          <NoWrap>
            <ExperienceBadge item={studio} />.
          </NoWrap>
        </>
      }
      primaryAction={{ label: "See the apps", href: "#apps" }}
      secondaryAction={{ label: "Download CV", href: profile.cv }}
      avatars={AVATARS}
      aside={<HeroAppIndex />}
    />
  );
}
