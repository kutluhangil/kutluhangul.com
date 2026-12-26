import type { Config } from "tailwindcss";

export default {
  content: ["./client/index.html", "./client/src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      borderRadius: {
        lg: ".5625rem", /* 9px */
        md: ".375rem", /* 6px */
        sm: ".1875rem", /* 3px */
      },
      colors: {
        // Both designs share these names; index.css gives them their values.
        site: {
          page: "rgb(var(--site-page) / <alpha-value>)",
          card: "rgb(var(--site-card) / <alpha-value>)",
          ink: "rgb(var(--site-ink) / <alpha-value>)",
          muted: "rgb(var(--site-muted) / <alpha-value>)",
          faint: "rgb(var(--site-faint) / <alpha-value>)",
          line: "rgb(var(--site-line) / <alpha-value>)",
          mark: "rgb(var(--site-mark) / <alpha-value>)",
          accent: "rgb(var(--site-accent) / <alpha-value>)",
          solid: "rgb(var(--site-solid) / <alpha-value>)",
          "on-solid": "rgb(var(--site-on-solid) / <alpha-value>)",
          live: "rgb(var(--site-live) / <alpha-value>)",
          alert: "rgb(var(--site-alert) / <alpha-value>)",
        },
      },
      fontFamily: {
        body: "var(--site-font)",
        display: "var(--site-display)",
      },
    },
  },
} satisfies Config;
