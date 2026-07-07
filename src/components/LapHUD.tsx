import { useState } from "react";
import { motion, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { profile, waypoints } from "../content";
import { RinkMark } from "./icons";

/* The fixed top bar: brand mark, section nav, and a lap-progress line that
   fills as you scroll. On phones the nav collapses into a menu. */
export function LapHUD({ activeId }: { activeId: string }) {
  const { scrollYProgress } = useScroll();
  const [open, setOpen] = useState(false);
  const active = waypoints.find((w) => w.id === activeId) ?? waypoints[0];

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="border-b border-rail/40 bg-asphalt/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-rink items-center justify-between px-6 md:px-10">
          {/* brand */}
          <a
            href="#drop-in"
            className="flex items-center gap-2.5 rounded-md"
            aria-label={`${profile.name}, back to top`}
          >
            <RinkMark className="text-[1.7rem]" />
            <span className="hidden font-display text-lg tracking-wider xl:block">
              {profile.name.toUpperCase()}
            </span>
          </a>

          {/* desktop nav (wide screens only, so 7 items never crowd) */}
          <nav
            className="hidden items-center gap-0.5 lg:flex"
            aria-label="Sections"
          >
            {waypoints.map((w) => {
              const on = w.id === active.id;
              return (
                <a
                  key={w.id}
                  href={`#${w.id}`}
                  aria-current={on ? "true" : undefined}
                  className={`signage rounded-full px-2.5 py-2 transition-colors duration-200 ${
                    on ? "text-amber" : "text-chalk-dim hover:text-chalk"
                  }`}
                >
                  {w.label}
                </a>
              );
            })}
          </nav>

          {/* narrow + mid screens: current section + menu toggle */}
          <div className="flex items-center gap-3 lg:hidden">
            <span className="signage text-chalk-dim">
              {active.num} / {active.label}
            </span>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-label={open ? "Close section menu" : "Open section menu"}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-rail/60 text-chalk"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* lap-progress line */}
        <motion.div
          className="h-[2px] origin-left bg-amber"
          style={{ scaleX: scrollYProgress }}
        />
      </div>

      {/* menu panel (narrow + mid screens) */}
      {open && (
        <nav
          className="border-b border-rail/40 bg-asphalt/95 backdrop-blur-md lg:hidden"
          aria-label="Sections"
        >
          <ul className="mx-auto max-w-rink px-6 py-2">
            {waypoints.map((w) => {
              const on = w.id === active.id;
              return (
                <li key={w.id}>
                  <a
                    href={`#${w.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={on ? "true" : undefined}
                    className={`flex items-center gap-4 rounded-lg px-2 py-3 ${
                      on ? "text-amber" : "text-chalk"
                    }`}
                  >
                    <span className="signage text-rail">{w.num}</span>
                    <span className="font-display text-2xl tracking-wide">
                      {w.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
