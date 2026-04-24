import { createElement, useEffect, useRef, type ElementType, type ReactNode } from "react";

/**
 * MagneticHeading: each character subtly leans toward the cursor when it's nearby.
 * A soft "ghost" (offset duplicate at low opacity) sits behind the heading for depth.
 * Ghost moves opposite to the mouse for a parallax illusion.
 */
export default function MagneticHeading({
  text,
  className = "",
  ghostClassName = "",
  as = "h1",
}: {
  text: string;
  className?: string;
  ghostClassName?: string;
  as?: ElementType;
}) {
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const letters = Array.from(wrap.querySelectorAll<HTMLSpanElement>("[data-letter]"));
    const ghost = wrap.querySelector<HTMLDivElement>("[data-ghost]");

    let raf = 0;
    const state = { x: 0, y: 0, tx: 0, ty: 0 };

    const onMove = (e: MouseEvent) => {
      const rect = wrap.getBoundingClientRect();
      state.tx = e.clientX - (rect.left + rect.width / 2);
      state.ty = e.clientY - (rect.top + rect.height / 2);
    };
    const onLeave = () => {
      state.tx = 0;
      state.ty = 0;
    };

    const tick = () => {
      state.x += (state.tx - state.x) * 0.12;
      state.y += (state.ty - state.y) * 0.12;
      const rect = wrap.getBoundingClientRect();
      letters.forEach((el) => {
        const lr = el.getBoundingClientRect();
        const lx = lr.left + lr.width / 2 - rect.left - rect.width / 2;
        const dx = state.x - lx;
        const dist = Math.hypot(dx, state.y);
        const strength = Math.max(0, 1 - dist / 160);
        const offX = (dx / 14) * strength;
        const offY = (state.y / 14) * strength;
        el.style.transform = `translate(${offX}px, ${offY}px)`;
      });
      if (ghost) {
        ghost.style.transform = `translate(${-state.x * 0.04}px, ${-state.y * 0.04}px)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    window.addEventListener("mousemove", onMove);
    wrap.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      wrap.removeEventListener("mouseleave", onLeave);
    };
  }, [text]);

  return (
    <div ref={wrapRef} className="relative inline-block">
      {/* Ghost reflection */}
      <div
        data-ghost
        aria-hidden="true"
        className={`absolute inset-0 select-none pointer-events-none blur-[2px] opacity-20 ${ghostClassName || className}`}
        style={{ willChange: "transform" }}
      >
        {text}
      </div>
      {createElement(
        as,
        { className: `relative ${className}` },
        text.split("").map((ch, i) => (
          <span
            key={i}
            data-letter
            className="inline-block transition-transform"
            style={{ willChange: "transform" }}
          >
            {ch === " " ? "\u00A0" : ch}
          </span>
        )),
      )}
    </div>
  );
}

// Wrap a node (used when we need rich children, not just plain text)
export function MagneticNode({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const s = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const dist = Math.hypot(dx, dy);
      const inRange = dist < 220;
      s.tx = inRange ? dx * 0.18 : 0;
      s.ty = inRange ? dy * 0.18 : 0;
    };
    const onLeave = () => {
      s.tx = 0;
      s.ty = 0;
    };
    const tick = () => {
      s.x += (s.tx - s.x) * 0.15;
      s.y += (s.ty - s.y) * 0.15;
      el.style.transform = `translate(${s.x}px, ${s.y}px)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    window.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);
  return (
    <div ref={ref} className={`inline-block ${className}`} style={{ willChange: "transform" }}>
      {children}
    </div>
  );
}
