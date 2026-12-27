import { AppWindow, Bot, Box, ConciergeBell, PenTool, Rocket, Server, Smartphone } from "lucide-react";
import { useTheme } from "@/components/theme";
import { useContent } from "@/lib/i18n";

/** In the order of the texts in the content files. */
const ICONS = [AppWindow, Smartphone, Server, Box, PenTool, Rocket, Bot, ConciergeBell];

export function ServicesSection() {
  const dark = useTheme() === "dark";
  const content = useContent();
  const services = content.services.map((s, i) => ({ ...s, icon: ICONS[i] }));

  return (
    <section className="site-gutter pt-[clamp(40px,7vw,80px)]" aria-label={content.servicesLabel}>
      {dark ? (
        <ul className="service-grid" data-solid="box">
          {services.map(({ icon: Icon, title, text }) => (
            <li key={title}>
              <Icon className="size-6 text-site-mark" strokeWidth={1.4} aria-hidden />
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="grid gap-10 text-center sm:grid-cols-3 sm:gap-8">
          {services.slice(0, 3).map(({ icon: Icon, title, text }, i) => (
            <li key={title} data-solid="box" className="flex flex-col items-center">
              <span className="service-icon" data-tint={i}>
                <Icon className="size-7" strokeWidth={1.8} aria-hidden />
              </span>
              <h3 className="mt-6 text-[1.35rem] leading-tight font-semibold">{title}</h3>
              <p className="site-body mt-1.5 max-w-[19rem]">{text}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
