import { motion } from "framer-motion";
import type { ElementType, ReactNode } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

type RevealProps = {
  children: ReactNode;
  /** seconds to wait before this element animates in */
  delay?: number;
  /** how far up it slides from, in pixels */
  y?: number;
  className?: string;
  as?: "div" | "li" | "article" | "section";
};

/**
 * Fades + lifts its children into view once, as they enter the screen.
 * If the visitor prefers reduced motion, it just renders them plainly.
 */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
  as = "div",
}: RevealProps) {
  const reduced = usePrefersReducedMotion();
  const MotionTag = motion[as] as ElementType;

  if (reduced) {
    const Tag = as as ElementType;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}
