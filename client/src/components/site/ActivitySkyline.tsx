import { useMemo } from "react";
import { useTheme, type Theme } from "@/components/theme";
import ContributionSkyline from "@/components/ui/contribution-skyline";
import { useContributions } from "@/hooks/use-projects";
import { useContent, useLang } from "@/lib/i18n";

const PALETTES: Record<Theme, [string, string, string, string, string]> = {
  light: ["#ece8dd", "#fbd9a8", "#f5ab63", "#dd6f2f", "#93400f"],
  dark: ["#1a1433", "#3b2380", "#6238d6", "#9a6bff", "#dcc6ff"],
};

/** A year of GitHub commits, flat or as a skyline; `autoplay` turns one into the other until it is touched. Hidden while the calendar loads or if GitHub is unreachable. */
export function ActivitySkyline({ autoplay, className = "" }: { autoplay?: boolean; className?: string }) {
  const theme = useTheme();
  const lang = useLang();
  const text = useContent().skyline;
  const days = useContributions();
  const { data, endDate } = useMemo(() => {
    if (!days?.length) return { data: undefined, endDate: undefined };
    const [y, m, d] = days[days.length - 1].date.split("-").map(Number);
    return { data: days.map((x) => x.count), endDate: new Date(y, m - 1, d) };
  }, [days]);

  if (!data) return null;
  return (
    <div className={`site-gutter pt-[clamp(56px,10svh,112px)] ${className}`}>
      <div className="flex justify-center">
        <div data-solid="box" className="w-full">
          <ContributionSkyline text={text} lang={lang} data={data} endDate={endDate} palette={PALETTES[theme]} sound={false} autoplay={autoplay} className="max-w-none" />
        </div>
      </div>
    </div>
  );
}
