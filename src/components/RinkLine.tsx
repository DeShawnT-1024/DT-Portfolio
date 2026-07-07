import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

/* ============================================================================
   THE RINK LINE  —  the signature element.

   A single line runs down the left of the page and draws itself as you scroll,
   like a skate line around the rink. A glowing "puck" rides the leading edge,
   and a lit node marks each section (waypoint) you pass.

   The line's position is worked out from the page size, so it stays aligned on
   any screen. To tune its look, edit --track-width and --track-weave in
   src/index.css (see EDITING.md).
   ========================================================================== */

const CONTAINER_MAX = 1200; // keep in sync with `max-w-rink` in tailwind.config

type Node = { id: string; x: number; y: number };

/** Builds a smooth vertical S-curve through the given points. */
function buildPath(points: { x: number; y: number }[]): string {
  if (points.length === 0) return "";
  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];
    const midY = (a.y + b.y) / 2;
    d += ` C ${a.x.toFixed(1)} ${midY.toFixed(1)}, ${b.x.toFixed(1)} ${midY.toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
  }
  return d;
}

export function RinkLine({ activeId }: { activeId: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [nodes, setNodes] = useState<Node[]>([]);
  const [path, setPath] = useState("");

  useEffect(() => {
    const host = hostRef.current;
    const wrapper = host?.parentElement;
    if (!host || !wrapper) return;

    const measure = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      if (w === 0 || h === 0) return;

      // Where the line sits: just inside the content's left edge, so it hugs
      // the layout on both phones and wide screens.
      const isMobile = w < 768;
      const pad = isMobile ? 24 : 40; // matches container px-6 / md:px-10
      const inset = isMobile ? 16 : 26; // line center, inside the left padding
      const contentPad = isMobile ? 48 : 80; // matches inner pl-12 / md:pl-20
      const gutter = Math.max((w - CONTAINER_MAX) / 2, 0) + pad;
      const baseX = gutter + inset;

      // Weave amount comes from the --track-weave knob in index.css, but is
      // clamped so it can never swing far enough to touch the text.
      const knob =
        parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue(
            "--track-weave",
          ),
        ) || 26;
      const maxAmp = Math.max(4, contentPad - inset - 12);
      const amp = Math.min(isMobile ? knob * 0.5 : knob, maxAmp);

      const hostTop = host.getBoundingClientRect().top;
      const anchors = Array.from(
        wrapper.querySelectorAll<HTMLElement>("[data-wp]"),
      );
      const wpNodes: Node[] = anchors.map((el, i) => {
        const y = el.getBoundingClientRect().top - hostTop;
        const sign = i % 2 === 0 ? -1 : 1;
        return { id: el.dataset.wp ?? String(i), x: baseX + sign * amp, y };
      });

      const full = [{ x: baseX, y: 0 }, ...wpNodes, { x: baseX, y: h }];
      setSize({ w, h });
      setNodes(wpNodes);
      setPath(buildPath(full));
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(host);
    window.addEventListener("resize", measure);
    // Re-measure once web fonts have loaded and shifted the layout.
    const settle = window.setTimeout(measure, 450);
    if (document.fonts?.ready) document.fonts.ready.then(measure);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.clearTimeout(settle);
    };
  }, []);

  const { scrollYProgress } = useScroll();
  // Finish the draw a touch before the very bottom so it feels complete at
  // the last section rather than only at the footer's end.
  const pathLength = useTransform(scrollYProgress, [0, 0.92], [0, 1]);
  const puckDistance = useTransform(scrollYProgress, [0, 0.92], ["0%", "100%"]);

  const puckStyle = {
    offsetPath: `path("${path}")`,
    offsetDistance: puckDistance,
    offsetRotate: "0deg",
  } as unknown as CSSProperties;

  return (
    <div
      ref={hostRef}
      className="pointer-events-none absolute inset-0 z-0"
      aria-hidden="true"
    >
      {size.w > 0 && path && (
        <>
          <svg
            width={size.w}
            height={size.h}
            viewBox={`0 0 ${size.w} ${size.h}`}
            className="absolute inset-0 overflow-visible"
            fill="none"
          >
            <defs>
              <linearGradient id="rinkLineGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--amber)" />
                <stop offset="55%" stopColor="var(--amber)" />
                <stop offset="100%" stopColor="var(--teal)" />
              </linearGradient>
              <filter
                id="rinkGlow"
                x="-60%"
                y="-60%"
                width="220%"
                height="220%"
              >
                <feGaussianBlur stdDeviation="3.5" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* faint full track (where the line will be drawn) */}
            <path
              d={path}
              stroke="var(--rail)"
              strokeOpacity="0.3"
              strokeWidth="var(--track-width)"
              strokeLinecap="round"
            />
            {/* dashed center lane line */}
            <path
              d={path}
              stroke="var(--rail)"
              strokeOpacity="0.5"
              strokeWidth="1"
              strokeDasharray="1 13"
              strokeLinecap="round"
            />
            {/* the line that draws as you scroll */}
            <motion.path
              d={path}
              stroke="url(#rinkLineGrad)"
              strokeWidth="var(--track-width)"
              strokeLinecap="round"
              filter="url(#rinkGlow)"
              style={{ pathLength: reduced ? 1 : pathLength }}
            />

            {/* waypoint nodes; the active one lights up amber */}
            {nodes.map((n) => {
              const on = n.id === activeId;
              return (
                <g key={n.id}>
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={on ? 8 : 5}
                    fill="var(--asphalt)"
                    stroke={on ? "var(--amber)" : "var(--rail)"}
                    strokeWidth="2"
                    style={{ transition: "r 200ms ease, stroke 200ms ease" }}
                  />
                  {on && <circle cx={n.x} cy={n.y} r="3" fill="var(--amber)" />}
                </g>
              );
            })}
          </svg>

          {/* the puck riding the leading edge of the line */}
          {!reduced && (
            <motion.div
              className="absolute left-0 top-0 h-3.5 w-3.5 rounded-full bg-chalk"
              style={{
                ...puckStyle,
                boxShadow:
                  "0 0 20px 5px var(--glow-amber), 0 0 7px 1px var(--amber)",
              }}
            />
          )}
        </>
      )}
    </div>
  );
}
