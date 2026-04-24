import { motion, useInView } from "framer-motion";
import { useRef, type ReactNode, type CSSProperties } from "react";
import { useSound } from "./SoundProvider";

/**
 * Reusable card wrapper:
 *   - Fades up + tilts in on first viewport entry
 *   - Pulses a 24K gold halo while in view (CSS class `.gold-pulse`)
 *   - Scales + tilts on hover, plays sizzle/hover sound on enter
 *   - Optional `bassOnClick` for primary CTA cards
 */
export default function GoldPulseCard({
  children,
  className = "",
  style,
  index = 0,
  hoverTilt = 0.6,
  bassOnClick = false,
  sizzle = true,
  testId,
  onClick,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  index?: number;
  hoverTilt?: number;
  bassOnClick?: boolean;
  sizzle?: boolean;
  testId?: string;
  onClick?: () => void;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const { playHover, playSizzle, playBassDrop, vibrate } = useSound();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, rotate: -1 }}
      animate={inView ? { opacity: 1, y: 0, rotate: 0 } : { opacity: 0, y: 40, rotate: -1 }}
      transition={{ duration: 0.6, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.035, rotate: hoverTilt }}
      whileTap={{ scale: 0.98 }}
      onMouseEnter={() => {
        playHover();
        if (sizzle) playSizzle(0.45);
      }}
      onClick={() => {
        if (bassOnClick) {
          playBassDrop();
          vibrate([10, 25, 15]);
        }
        onClick?.();
      }}
      data-testid={testId}
      className={`${inView ? "gold-pulse" : ""} ${className}`}
      style={style}
    >
      {children}
    </motion.div>
  );
}
