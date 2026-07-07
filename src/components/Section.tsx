import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/* A standard section: the waypoint anchor (which the rink line measures),
   a signage-style header, and room for content. Every content section below
   the hero uses this so spacing and headings stay consistent. */
export function Section({
  id,
  num,
  label,
  title,
  intro,
  children,
  className = "",
}: {
  id: string;
  num: string;
  label: string;
  title: string;
  intro?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`relative scroll-mt-24 py-24 md:py-32 ${className}`}
    >
      <div className="mx-auto w-full max-w-rink px-6 md:px-10">
        <div className="pl-12 sm:pl-16 md:pl-20">
          <header>
            {/* The rink line reads this element's position to place the node. */}
            <span data-wp={id} aria-hidden="true" className="block h-0 w-0" />
            <Reveal>
              <div className="signage flex items-center gap-3 text-amber">
                <span>{num}</span>
                <span className="h-px w-8 bg-rail" />
                <span>{label}</span>
              </div>
              <h2 className="mt-4 text-5xl uppercase tracking-tight md:text-7xl">
                {title}
              </h2>
              {intro && (
                <p className="measure mt-4 text-base text-chalk-dim md:text-lg">
                  {intro}
                </p>
              )}
            </Reveal>
          </header>
          <div className="mt-10 md:mt-14">{children}</div>
        </div>
      </div>
    </section>
  );
}
