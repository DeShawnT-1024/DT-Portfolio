import type { ReactNode } from "react";

type Variant = "primary" | "ghost";

const base =
  "group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-3";

const variants: Record<Variant, string> = {
  primary:
    "bg-amber text-asphalt shadow-glow-amber hover:brightness-110 hover:-translate-y-0.5 active:translate-y-0",
  ghost:
    "border border-rail/70 text-chalk hover:border-amber hover:text-amber hover:-translate-y-0.5 active:translate-y-0",
};

/** An anchor styled as a button. Opens external links safely. */
export function LinkButton({
  href,
  children,
  variant = "ghost",
  icon,
  external = false,
  download = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  icon?: ReactNode;
  external?: boolean;
  download?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      {...(download ? { download: "" } : {})}
    >
      {icon && (
        <span className="text-base transition-transform duration-200 group-hover:-translate-y-px">
          {icon}
        </span>
      )}
      {children}
    </a>
  );
}
