import type { ProjectOverrides } from "@/lib/projects";

/**
 * Curation for the deck and the case files. Everything else comes from GitHub:
 * a new public repo shows up as a case file, and with a homepage it joins the deck.
 */
export const projectOverrides: ProjectOverrides = {
  hide: [
    "kutluhangil", // profile README, its homepage is the GitHub profile
    "cumhuriyetapartmani.com", // retired, domain no longer served
  ],

  offDeck: [
    "kutluhangul.com", // this site
    "Rafca", // homepage field holds a tagline, not a URL
  ],

  featured: [
    "UsageAI-Bar",
    "Perde-Releases",
    "Pulse",
    "Astrobender",
    "PriceSpawn-Showcase",
    "Orbitim",
    "GalacticArchives",
    "Operating-Systems-Museum",
    "CityVerse",
    "BeyondHorizon",
    "Cathode",
    "Marble",
    "Nebula",
  ],

  edit: {
    // moved from Vercel to the home server; the GitHub homepage still points at the old address
    Astrobender: { url: "https://astrobender.kutluhangil.dev" },
  },

  shotDelay: {
    GalacticArchives: 12_000,
    Iteron: 10_000,
    Pokedex: 10_000,
    VORTEX: 12_000,
  },

  localShotsOnly: ["Astrobender", "Marble", "CityVerse", "BeyondHorizon", "Cathode", "Nebula", "Gravity", "VORTEX"],
};
