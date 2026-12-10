import { useMemo } from "react";
import ContributionSkyline from "@/components/ui/contribution-skyline";
import { useContributions } from "@/hooks/use-projects";

/** greens tuned to the notebook paper: empty days sit on the rule colour */
const PALETTE: [string, string, string, string, string] = ["#e4dccd", "#c7d9a8", "#93bb72", "#5a9a4e", "#33682c"];

/** A year of GitHub commits, flat or as a skyline. Hidden while the calendar loads or if GitHub is unreachable. */
export function ActivitySkyline() {
  const days = useContributions();
  const { data, endDate } = useMemo(() => {
    if (!days?.length) return { data: undefined, endDate: undefined };
    const [y, m, d] = days[days.length - 1].date.split("-").map(Number);
    return { data: days.map((x) => x.count), endDate: new Date(y, m - 1, d) };
  }, [days]);

  if (!data) return null;
  return (
    <div className="nb-page-gutter pt-[clamp(56px,10svh,112px)]">
      <p className="nb-label">On GitHub, this year</p>
      <div className="mt-6 flex justify-center">
        <ContributionSkyline title="Every day at the desk" data={data} endDate={endDate} palette={PALETTE} sound={false} className="max-w-none" />
      </div>
    </div>
  );
}
