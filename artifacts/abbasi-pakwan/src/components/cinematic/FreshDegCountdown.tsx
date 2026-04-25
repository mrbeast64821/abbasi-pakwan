import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Timer } from "lucide-react";

function nextDegBoundary() {
  const now = new Date();
  const next = new Date(now);
  const minutes = now.getMinutes();
  const next30 = minutes < 30 ? 30 : 60;
  next.setMinutes(next30, 0, 0);
  return next.getTime();
}

export default function FreshDegCountdown({ className = "" }: { className?: string }) {
  const [target, setTarget] = useState<number>(() => nextDegBoundary());
  const [now, setNow] = useState<number>(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => {
      const t = Date.now();
      setNow(t);
      if (t >= target) setTarget(nextDegBoundary());
    }, 1000);
    return () => window.clearInterval(id);
  }, [target]);

  const diff = Math.max(0, target - now);
  const mm = Math.floor(diff / 60000);
  const ss = Math.floor((diff % 60000) / 1000);
  const pad = (n: number) => n.toString().padStart(2, "0");

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`relative inline-flex flex-col items-center gap-1 px-7 py-4 rounded-2xl bg-gradient-to-br from-[#1a0000] to-[#3d0000] ${className}`}
      style={{
        boxShadow: "0 0 24px rgba(218,165,32,0.45), 0 0 60px rgba(218,165,32,0.18), inset 0 0 18px rgba(218,165,32,0.18)",
      }}
      data-testid="card-deg-countdown"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{
          padding: 2,
          background: "linear-gradient(135deg, #b8860b 0%, #f5d060 30%, #d4a017 60%, #8b6914 100%)",
          WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />
      <div className="flex items-center gap-2 text-yellow-400/80 text-[10px] tracking-[0.3em] uppercase">
        <Timer size={12} />
        Fresh Deg Opening In
      </div>
      <div
        className="font-serif font-bold text-3xl sm:text-4xl tabular-nums tracking-wider"
        style={{
          background: "linear-gradient(180deg, #ffe9a8 0%, #f5d060 50%, #c8960c 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          textShadow: "0 0 18px rgba(218,165,32,0.5)",
        }}
      >
        {pad(mm)}:{pad(ss)}
      </div>
      <div className="text-yellow-200/55 text-xs">Hot · Steaming · Straight from the deg</div>
    </motion.div>
  );
}
