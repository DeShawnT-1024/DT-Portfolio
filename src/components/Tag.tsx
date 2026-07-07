import type { ReactNode } from "react";

type Tone = "rail" | "amber" | "teal";

const toneClasses: Record<Tone, string> = {
  rail: "border-rail/60 text-chalk-dim",
  amber: "border-amber/50 text-amber",
  teal: "border-teal/50 text-teal",
};

/** A small monospace chip. Used for stats, tech tags, and labels. */
export function Tag({
  children,
  tone = "rail",
  className = "",
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={`signage inline-flex items-center rounded-full border bg-asphalt/40 px-3 py-1 ${toneClasses[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
