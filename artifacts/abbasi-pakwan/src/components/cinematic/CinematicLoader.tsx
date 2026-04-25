import { useEffect, useRef, useState } from "react";
import { useSound } from "./SoundProvider";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  tx: number;
  ty: number;
  size: number;
  alpha: number;
  hue: number;
  arrived: boolean;
}

export default function CinematicLoader({ onEnter }: { onEnter: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [stage, setStage] = useState<"forming" | "ready" | "shattering">("forming");
  const [shards, setShards] = useState<Array<{ x: number; y: number; rx: number; ry: number; rot: number; delay: number }>>([]);
  const { playEnter, playHover } = useSound();

  // Particle animation: gold dust gravitating toward logo letterforms
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    // Sample target points from rendered text "A"
    const sampleTargets = (): Array<{ x: number; y: number }> => {
      const off = document.createElement("canvas");
      const W = window.innerWidth;
      const H = window.innerHeight;
      off.width = W;
      off.height = H;
      const octx = off.getContext("2d");
      if (!octx) return [];
      octx.fillStyle = "#fff";
      octx.font = `bold ${Math.min(W * 0.28, 280)}px 'Playfair Display', serif`;
      octx.textAlign = "center";
      octx.textBaseline = "middle";
      octx.fillText("A", W / 2, H / 2);
      const data = octx.getImageData(0, 0, W, H).data;
      const pts: Array<{ x: number; y: number }> = [];
      const step = 5;
      for (let y = 0; y < H; y += step) {
        for (let x = 0; x < W; x += step) {
          const i = (y * W + x) * 4 + 3;
          if (data[i] > 128) pts.push({ x, y });
        }
      }
      return pts;
    };

    const targets = sampleTargets();
    const N = Math.min(targets.length, 1400);
    const particles: Particle[] = [];
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    for (let i = 0; i < N; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.max(window.innerWidth, window.innerHeight) * (0.6 + Math.random() * 0.4);
      const t = targets[Math.floor(Math.random() * targets.length)];
      particles.push({
        x: cx + Math.cos(angle) * radius,
        y: cy + Math.sin(angle) * radius,
        vx: 0,
        vy: 0,
        tx: t.x,
        ty: t.y,
        size: 0.7 + Math.random() * 1.6,
        alpha: 0,
        hue: 38 + Math.random() * 18,
        arrived: false,
      });
    }

    let raf = 0;
    let frame = 0;
    let triggered = false;
    // Fallback: ensure ready stage activates even if RAF is throttled
    const fallback = window.setTimeout(() => {
      if (!triggered) {
        triggered = true;
        setStage("ready");
      }
    }, 2200);

    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      // Subtle vignette
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(cx, cy));
      grad.addColorStop(0, "rgba(45, 5, 5, 0)");
      grad.addColorStop(1, "rgba(0, 0, 0, 0.6)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);

      // Stronger damping over time so particles settle quickly
      const damping = frame < 40 ? 0.78 : frame < 80 ? 0.7 : 0.5;
      const pullStrength = frame < 40 ? 0.10 : 0.18;

      for (const p of particles) {
        const dx = p.tx - p.x;
        const dy = p.ty - p.y;
        // Direct critically-damped pull toward target
        p.vx = (p.vx + dx * pullStrength) * damping;
        p.vy = (p.vy + dy * pullStrength) * damping;
        p.x += p.vx;
        p.y += p.vy;
        // After settle, snap close
        if (frame > 100) {
          p.x = p.x * 0.55 + p.tx * 0.45;
          p.y = p.y * 0.55 + p.ty * 0.45;
        }
        p.alpha = Math.min(1, p.alpha + 0.025);
        // Glow
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = `hsl(${p.hue}, 90%, 60%)`;
        ctx.shadowColor = `hsl(${p.hue}, 90%, 55%)`;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;

      frame++;
      // Trigger ready stage after particles have visibly converged
      if (!triggered && frame >= 110) {
        triggered = true;
        setStage("ready");
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(fallback);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const handleEnter = () => {
    if (stage !== "ready") return;
    playEnter();
    // Generate shard data
    const cols = 8;
    const rows = 6;
    const arr: Array<{ x: number; y: number; rx: number; ry: number; rot: number; delay: number }> = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        arr.push({
          x: (c / cols) * 100,
          y: (r / rows) * 100,
          rx: (Math.random() - 0.5) * 200,
          ry: (Math.random() - 0.5) * 200 - 100,
          rot: (Math.random() - 0.5) * 90,
          delay: Math.random() * 0.18,
        });
      }
    }
    setShards(arr);
    setStage("shattering");
    try { window.dispatchEvent(new CustomEvent("abbasi-entered")); } catch {}
    setTimeout(onEnter, 1100);
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[10000] bg-gradient-to-br from-[#1a0000] via-[#0a0000] to-black flex items-center justify-center overflow-hidden"
      style={{
        opacity: stage === "shattering" ? 0 : 1,
        transition: "opacity 1s ease 0.2s",
      }}
    >
      <canvas ref={canvasRef} className="absolute inset-0" />

      {/* Glass shards overlay */}
      {stage === "shattering" && (
        <div className="absolute inset-0 pointer-events-none">
          {shards.map((s, i) => (
            <div
              key={i}
              className="absolute border border-yellow-500/30"
              style={{
                left: `${s.x}%`,
                top: `${s.y}%`,
                width: `${100 / 8}%`,
                height: `${100 / 6}%`,
                background: "linear-gradient(135deg, rgba(218,165,32,0.12), rgba(0,0,0,0.85))",
                backdropFilter: "blur(10px)",
                transform: `translate(${s.rx}px, ${s.ry}px) rotate(${s.rot}deg) scale(0.4)`,
                opacity: 0,
                transition: `transform 0.9s cubic-bezier(.7,.1,.9,.9) ${s.delay}s, opacity 0.9s ease ${s.delay}s`,
                animation: `shatter 0.9s cubic-bezier(.7,.1,.9,.9) ${s.delay}s forwards`,
              }}
            />
          ))}
        </div>
      )}

      <style>{`
        @keyframes shatter {
          0% { transform: translate(0,0) rotate(0) scale(1); opacity: 1; }
          100% { transform: translate(var(--rx, 0), var(--ry, 0)) rotate(45deg) scale(0.3); opacity: 0; }
        }
        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 0 24px rgba(218,165,32,0.5), 0 0 60px rgba(218,165,32,0.25), inset 0 0 18px rgba(255,220,120,0.2); }
          50% { box-shadow: 0 0 48px rgba(255,215,80,0.8), 0 0 120px rgba(218,165,32,0.5), inset 0 0 28px rgba(255,235,140,0.4); }
        }
        @keyframes brandIn {
          0% { opacity: 0; transform: translateY(20px); letter-spacing: 0.05em; }
          100% { opacity: 1; transform: translateY(0); letter-spacing: 0.3em; }
        }
        @keyframes subtitleIn {
          0% { opacity: 0; transform: translateY(8px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* Logo brand text overlay (fades in once particles arrive) */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
        style={{
          opacity: stage === "ready" ? 1 : 0,
          transition: "opacity 0.8s ease",
        }}
      >
        <div
          className="font-serif text-yellow-400 text-sm sm:text-base mb-2"
          style={{ animation: stage === "ready" ? "subtitleIn 0.8s ease 0.1s both" : "none" }}
        >
          ✦ BISMILLAH ✦
        </div>
        <h1
          className="font-serif text-white text-3xl sm:text-5xl font-bold tracking-[0.3em] mb-1"
          style={{
            textShadow: "0 0 20px rgba(218,165,32,0.6), 0 0 40px rgba(139,0,0,0.4)",
            animation: stage === "ready" ? "brandIn 1s ease 0.2s both" : "none",
          }}
        >
          ABBASI <span className="text-yellow-400">PAKWAN</span>
        </h1>
        <div
          className="font-amiri text-yellow-300/70 text-lg sm:text-xl mt-1"
          style={{ animation: stage === "ready" ? "subtitleIn 0.8s ease 0.5s both" : "none" }}
        >
          عباسی پکوان سینٹر — کہوٹہ
        </div>
      </div>

      {/* Enter button */}
      <button
        onClick={handleEnter}
        onMouseEnter={() => stage === "ready" && playHover()}
        data-testid="button-enter"
        className="absolute bottom-[18%] sm:bottom-[15%] px-10 py-4 rounded-full bg-gradient-to-br from-yellow-600 via-yellow-400 to-yellow-600 text-black font-bold tracking-[0.3em] text-sm sm:text-base font-serif"
        style={{
          opacity: stage === "ready" ? 1 : 0,
          transform: stage === "ready" ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 0.8s ease 0.7s, transform 0.8s ease 0.7s",
          animation: stage === "ready" ? "pulseGlow 2s ease-in-out infinite 1.4s" : "none",
          pointerEvents: stage === "ready" ? "auto" : "none",
        }}
      >
        ENTER
      </button>

      {/* Hint text */}
      <div
        className="absolute bottom-[10%] sm:bottom-[8%] text-yellow-200/40 text-xs tracking-widest"
        style={{
          opacity: stage === "ready" ? 1 : 0,
          transition: "opacity 0.8s ease 1.2s",
        }}
      >
        click to enter the experience
      </div>
    </div>
  );
}
