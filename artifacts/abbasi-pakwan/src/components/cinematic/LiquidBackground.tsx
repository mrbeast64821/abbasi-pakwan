import { useEffect, useRef } from "react";

/**
 * Animated "liquid metal" background — canvas-based.
 * Soft, slowly-drifting maroon-to-obsidian blobs that gently track the cursor.
 * Designed to be lightweight (60fps capable on mid-range mobile) and sit fixed behind content.
 */
export default function LiquidBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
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

    const blobs = [
      { x: 0.3, y: 0.4, r: 0.35, hue: 350, sat: 70, light: 18, vx: 0.0006, vy: 0.0004 },
      { x: 0.7, y: 0.5, r: 0.32, hue: 0, sat: 80, light: 16, vx: -0.0005, vy: 0.0007 },
      { x: 0.5, y: 0.8, r: 0.28, hue: 35, sat: 60, light: 14, vx: 0.0004, vy: -0.0006 },
      { x: 0.2, y: 0.7, r: 0.22, hue: 12, sat: 70, light: 12, vx: -0.0003, vy: -0.0004 },
    ];

    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    const onMove = (e: MouseEvent) => {
      mouse.tx = e.clientX / window.innerWidth;
      mouse.ty = e.clientY / window.innerHeight;
    };
    window.addEventListener("mousemove", onMove);

    let raf = 0;
    let t = 0;
    const tick = () => {
      t += 0.005;
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;

      // Base obsidian
      ctx.fillStyle = "#050103";
      ctx.fillRect(0, 0, w, h);

      // Layered radial gradients = liquid metal feel
      for (const b of blobs) {
        b.x += b.vx + (mouse.x - 0.5) * 0.0008;
        b.y += b.vy + (mouse.y - 0.5) * 0.0008;
        if (b.x < 0.1 || b.x > 0.9) b.vx *= -1;
        if (b.y < 0.1 || b.y > 0.9) b.vy *= -1;

        const cx = b.x * w + Math.sin(t + b.hue) * 30;
        const cy = b.y * h + Math.cos(t + b.hue) * 30;
        const r = b.r * Math.min(w, h);
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        grad.addColorStop(0, `hsla(${b.hue}, ${b.sat}%, ${b.light + 6}%, 0.55)`);
        grad.addColorStop(0.4, `hsla(${b.hue}, ${b.sat}%, ${b.light}%, 0.28)`);
        grad.addColorStop(1, `hsla(${b.hue}, ${b.sat}%, ${b.light}%, 0)`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }

      // Cursor glow (gold)
      const mx = mouse.x * w;
      const my = mouse.y * h;
      const mg = ctx.createRadialGradient(mx, my, 0, mx, my, 260);
      mg.addColorStop(0, "rgba(218, 165, 32, 0.18)");
      mg.addColorStop(0.6, "rgba(218, 165, 32, 0.04)");
      mg.addColorStop(1, "rgba(218, 165, 32, 0)");
      ctx.fillStyle = mg;
      ctx.fillRect(0, 0, w, h);

      // Subtle vignette
      const v = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.4, w / 2, h / 2, Math.max(w, h) * 0.8);
      v.addColorStop(0, "rgba(0,0,0,0)");
      v.addColorStop(1, "rgba(0,0,0,0.55)");
      ctx.fillStyle = v;
      ctx.fillRect(0, 0, w, h);

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 pointer-events-none"
      aria-hidden="true"
    />
  );
}
