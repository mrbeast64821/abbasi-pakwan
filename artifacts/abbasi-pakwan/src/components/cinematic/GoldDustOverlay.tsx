import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useSound } from "./SoundProvider";

type Ctx = { explode: (x?: number, y?: number) => void };
const GoldDustCtx = createContext<Ctx>({ explode: () => {} });
export const useGoldDust = () => useContext(GoldDustCtx);

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  size: number;
  hue: number;
  rot: number;
  vr: number;
};

export default function GoldDustOverlay({ children }: { children: ReactNode }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const [active, setActive] = useState(false);
  const { playBassDrop, vibrate } = useSound();

  const explode = useCallback((x?: number, y?: number) => {
    const cx = x ?? window.innerWidth / 2;
    const cy = y ?? window.innerHeight / 2;
    for (let i = 0; i < 320; i++) {
      const ang = Math.random() * Math.PI * 2;
      const speed = 4 + Math.random() * 18;
      particlesRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(ang) * speed,
        vy: Math.sin(ang) * speed - 2,
        life: 0,
        max: 110 + Math.random() * 90,
        size: 1.5 + Math.random() * 4,
        hue: 38 + Math.random() * 22,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.3,
      });
    }
    setActive(true);
    playBassDrop();
    vibrate([20, 50, 20, 50, 30]);
  }, [playBassDrop, vibrate]);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let raf = 0;
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      const ps = particlesRef.current;
      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i];
        p.life++;
        if (p.life >= p.max) {
          ps.splice(i, 1);
          continue;
        }
        p.vy += 0.16;
        p.vx *= 0.992;
        p.vy *= 0.992;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        const t = p.life / p.max;
        const alpha = Math.sin((1 - t) * Math.PI) * 0.95;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = alpha;
        const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size * 2.5);
        grad.addColorStop(0, "rgba(255, 245, 200, 1)");
        grad.addColorStop(0.4, `hsla(${p.hue}, 100%, 65%, 0.9)`);
        grad.addColorStop(1, `hsla(${p.hue - 12}, 90%, 40%, 0)`);
        ctx.fillStyle = grad;
        ctx.shadowColor = `hsla(${p.hue}, 100%, 60%, 0.9)`;
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 1.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      if (ps.length > 0) {
        raf = requestAnimationFrame(tick);
      } else {
        setActive(false);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active]);

  return (
    <GoldDustCtx.Provider value={{ explode }}>
      {children}
      {active && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none"
          style={{ zIndex: 9997 }}
        />
      )}
    </GoldDustCtx.Provider>
  );
}
