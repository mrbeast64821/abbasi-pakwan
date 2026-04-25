import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  hue: number;
  kind: "saffron" | "cardamom" | "burst";
  rot: number;
  vr: number;
};

type ThreadPoint = { x: number; y: number; t: number };

export default function CursorMagic({ onSpiceExplosion }: { onSpiceExplosion?: () => void } = {}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef({
    px: -1000,
    py: -1000,
    cx: -1000,
    cy: -1000,
    lastEmit: 0,
    lastDir: 0,
    angleAccum: 0,
    explosionAt: 0,
    explosionCooldown: 0,
  });
  const particlesRef = useRef<Particle[]>([]);
  const threadRef = useRef<ThreadPoint[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = window.innerWidth;
    let h = window.innerHeight;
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

    const onMove = (e: MouseEvent) => {
      const s = stateRef.current;
      s.cx = e.clientX;
      s.cy = e.clientY;
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    const emitParticle = (kind: Particle["kind"], x: number, y: number, vx = 0, vy = 0) => {
      const baseHue = kind === "saffron" ? 28 + Math.random() * 18 : kind === "cardamom" ? 90 + Math.random() * 30 : 38 + Math.random() * 22;
      particlesRef.current.push({
        x,
        y,
        vx: vx + (Math.random() - 0.5) * 1.4,
        vy: vy + (Math.random() - 0.5) * 1.4 - 0.5,
        life: 0,
        maxLife: kind === "burst" ? 80 : 90 + Math.random() * 60,
        size: kind === "saffron" ? 2 + Math.random() * 3 : kind === "cardamom" ? 3 + Math.random() * 4 : 1.5 + Math.random() * 3,
        hue: baseHue,
        kind,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.18,
      });
    };

    const triggerExplosion = (x: number, y: number) => {
      const s = stateRef.current;
      const now = performance.now();
      if (now - s.explosionCooldown < 1200) return;
      s.explosionCooldown = now;
      for (let i = 0; i < 90; i++) {
        const ang = (i / 90) * Math.PI * 2 + Math.random() * 0.4;
        const speed = 4 + Math.random() * 8;
        emitParticle("burst", x, y, Math.cos(ang) * speed, Math.sin(ang) * speed);
      }
      onSpiceExplosion?.();
    };

    let raf = 0;
    const tick = () => {
      const s = stateRef.current;
      s.px += (s.cx - s.px) * 0.32;
      s.py += (s.cy - s.py) * 0.32;
      const dx = s.cx - s.px;
      const dy = s.cy - s.py;
      const speed = Math.hypot(dx, dy);
      const dir = Math.atan2(dy, dx);

      if (speed > 4) {
        const now = performance.now();
        if (now - s.lastEmit > 18) {
          s.lastEmit = now;
          if (Math.random() < 0.7) emitParticle("saffron", s.px + (Math.random() - 0.5) * 6, s.py + (Math.random() - 0.5) * 6);
          if (Math.random() < 0.35) emitParticle("cardamom", s.px + (Math.random() - 0.5) * 8, s.py + (Math.random() - 0.5) * 8);
        }
        let dAng = dir - s.lastDir;
        while (dAng > Math.PI) dAng -= Math.PI * 2;
        while (dAng < -Math.PI) dAng += Math.PI * 2;
        s.angleAccum = s.angleAccum * 0.92 + dAng;
        if (Math.abs(s.angleAccum) > 8 && speed > 6) {
          triggerExplosion(s.cx, s.cy);
          s.angleAccum = 0;
        }
        s.lastDir = dir;

        threadRef.current.push({ x: s.px, y: s.py, t: now });
        if (threadRef.current.length > 28) threadRef.current.shift();
      } else {
        s.angleAccum *= 0.85;
      }

      ctx.clearRect(0, 0, w, h);

      const now = performance.now();
      const thread = threadRef.current.filter((p) => now - p.t < 700);
      threadRef.current = thread;
      if (thread.length > 1) {
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        for (let i = 1; i < thread.length; i++) {
          const a = thread[i - 1];
          const b = thread[i];
          const age = (now - b.t) / 700;
          const alpha = Math.max(0, 1 - age);
          ctx.strokeStyle = `rgba(255, 215, 100, ${0.55 * alpha})`;
          ctx.lineWidth = (3 - age * 2.5) * (i / thread.length + 0.4);
          ctx.shadowColor = `rgba(255, 215, 100, ${0.7 * alpha})`;
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
        ctx.shadowBlur = 0;
      }

      const ps = particlesRef.current;
      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i];
        p.life++;
        if (p.life >= p.maxLife) {
          ps.splice(i, 1);
          continue;
        }
        p.vy += p.kind === "burst" ? 0.02 : 0.05;
        p.vx *= 0.98;
        p.vy *= 0.98;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        const lifeT = p.life / p.maxLife;
        const alpha = Math.sin((1 - lifeT) * Math.PI) * 0.9;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = alpha;

        if (p.kind === "saffron") {
          const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size * 2);
          grad.addColorStop(0, `hsla(${p.hue}, 100%, 65%, 1)`);
          grad.addColorStop(0.5, `hsla(${p.hue}, 95%, 55%, 0.8)`);
          grad.addColorStop(1, `hsla(${p.hue - 8}, 90%, 40%, 0)`);
          ctx.fillStyle = grad;
          ctx.shadowColor = `hsl(${p.hue}, 100%, 55%)`;
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === "cardamom") {
          ctx.fillStyle = `hsl(${p.hue}, 55%, 45%)`;
          ctx.shadowColor = `hsl(${p.hue}, 60%, 35%)`;
          ctx.shadowBlur = 4;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 1.6, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = `hsla(${p.hue + 10}, 50%, 25%, ${alpha * 0.6})`;
          ctx.lineWidth = 0.4;
          ctx.stroke();
        } else {
          const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size * 2.5);
          grad.addColorStop(0, "rgba(255, 235, 130, 1)");
          grad.addColorStop(0.5, `hsla(${p.hue}, 100%, 60%, 0.85)`);
          grad.addColorStop(1, `hsla(${p.hue - 10}, 90%, 40%, 0)`);
          ctx.fillStyle = grad;
          ctx.shadowColor = `hsla(${p.hue}, 100%, 60%, 0.9)`;
          ctx.shadowBlur = 12;
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 1.4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, [onSpiceExplosion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 9995 }}
    />
  );
}
