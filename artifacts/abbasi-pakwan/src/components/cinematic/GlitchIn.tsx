import { useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";

/**
 * Section reveal that triggers a quick "glitch-in" RGB-split + clip-path slice
 * the first time the element scrolls into view. Subsequent scrolls do nothing
 * so it doesn't get tiring. Keyframes live in `index.css` (`.glitch-reveal`).
 */
export default function GlitchIn({
  children,
  className = "",
  delay = 0,
  margin = "-80px",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  margin?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: margin as any });
  return (
    <div
      ref={ref}
      className={`${inView ? "glitch-reveal" : "opacity-0"} ${className}`}
      style={{ animationDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}
