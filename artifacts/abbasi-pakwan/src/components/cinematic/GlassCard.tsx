import { type ReactNode, useEffect, useRef, useState } from "react";

/**
 * Glassmorphism 2.0 card.
 * - Heavy backdrop blur
 * - 1px gradient gold internal stroke that GLOWS only when in viewport
 * - Subtle 3D tilt that follows the cursor
 */
export default function GlassCard({
  children,
  className = "",
  tilt = true,
}: {
  children: ReactNode;
  className?: string;
  tilt?: boolean;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => setVisible(e.isIntersecting && e.intersectionRatio > 0.1),
      { threshold: [0, 0.1, 0.5] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!tilt) return;
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const s = { rx: 0, ry: 0, trx: 0, try_: 0 };
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = (e.clientX - cx) / (r.width / 2);
      const dy = (e.clientY - cy) / (r.height / 2);
      const inside = Math.abs(dx) < 1.4 && Math.abs(dy) < 1.4;
      s.trx = inside ? -dy * 4 : 0;
      s.try_ = inside ? dx * 4 : 0;
    };
    const tick = () => {
      s.rx += (s.trx - s.rx) * 0.12;
      s.ry += (s.try_ - s.ry) * 0.12;
      el.style.transform = `perspective(900px) rotateX(${s.rx}deg) rotateY(${s.ry}deg)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    window.addEventListener("mousemove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
    };
  }, [tilt]);

  return (
    <div
      ref={ref}
      className={`relative rounded-2xl overflow-hidden ${className}`}
      style={{
        background: "linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))",
        backdropFilter: "blur(40px) saturate(140%)",
        WebkitBackdropFilter: "blur(40px) saturate(140%)",
        boxShadow: visible
          ? "0 12px 48px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.06)"
          : "0 8px 24px rgba(0,0,0,0.3)",
        transition: "box-shadow 0.6s ease",
        willChange: "transform",
      }}
    >
      {/* Internal gold stroke (1px gradient border that glows when visible) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{
          padding: "1px",
          background: visible
            ? "linear-gradient(135deg, rgba(218,165,32,0.85), rgba(255,215,80,0.3) 30%, rgba(218,165,32,0.1) 60%, rgba(255,215,80,0.6))"
            : "linear-gradient(135deg, rgba(218,165,32,0.3), rgba(218,165,32,0.05))",
          WebkitMask:
            "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          transition: "background 0.8s ease",
          opacity: visible ? 1 : 0.4,
        }}
      />
      {/* Subtle inner glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{
          boxShadow: visible
            ? "inset 0 0 24px rgba(218,165,32,0.08)"
            : "none",
          transition: "box-shadow 0.6s ease",
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}
