import { useEffect, useRef } from "react";

/**
 * Decorative parallax layer of slowly-drifting spice glyphs (cardamom, cloves, star anise, chili).
 * Sits fixed in the viewport, behind content, above the liquid background.
 * Uses canvas for performance — no DOM nodes per particle.
 */
const SPICES = ["✦", "❋", "✧", "✺", "❉", "✿"];

export default function FloatingSpices({ count = 22 }: { count?: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0;
    let h = 0;
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const items = Array.from({ length: count }).map(() => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.18,
      vy: -0.1 - Math.random() * 0.25,
      size: 14 + Math.random() * 22,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.005,
      glyph: SPICES[Math.floor(Math.random() * SPICES.length)],
      hue: 38 + Math.random() * 14,
      alpha: 0.08 + Math.random() * 0.18,
    }));

    let raf = 0;
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const it of items) {
        it.x += it.vx;
        it.y += it.vy;
        it.rot += it.vr;
        if (it.y < -30) {
          it.y = h + 20;
          it.x = Math.random() * w;
        }
        if (it.x < -30) it.x = w + 20;
        if (it.x > w + 30) it.x = -20;
        ctx.save();
        ctx.translate(it.x, it.y);
        ctx.rotate(it.rot);
        ctx.globalAlpha = it.alpha;
        ctx.fillStyle = `hsl(${it.hue}, 80%, 60%)`;
        ctx.shadowColor = `hsl(${it.hue}, 80%, 50%)`;
        ctx.shadowBlur = 8;
        ctx.font = `${it.size}px serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(it.glyph, 0, 0);
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 1 }}
      aria-hidden="true"
    />
  );
}
