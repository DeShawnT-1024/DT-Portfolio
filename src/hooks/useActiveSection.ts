import { useEffect, useState } from "react";

/**
 * Watches the sections with the given ids and returns whichever one is
 * currently closest to the top of the screen. Powers the nav highlight and
 * the lit-up waypoint on the rink line.
 */
export function useActiveSection(ids: string[]): string {
  const [active, setActive] = useState<string>(ids[0] ?? "");

  useEffect(() => {
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (els.length === 0) return;

    // Track how visible each section is; pick the most visible one.
    const ratios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.intersectionRatio);
        }
        let best = active;
        let bestRatio = -1;
        for (const el of els) {
          const r = ratios.get(el.id) ?? 0;
          if (r > bestRatio) {
            bestRatio = r;
            best = el.id;
          }
        }
        if (bestRatio > 0) setActive(best);
      },
      {
        // sample visibility at several thresholds for a smooth handoff
        threshold: [0, 0.15, 0.3, 0.5, 0.75, 1],
        rootMargin: "-45% 0px -45% 0px",
      },
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ids.join("|")]);

  return active;
}
