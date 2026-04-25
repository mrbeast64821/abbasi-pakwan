import { useEffect, useState } from "react";
import { Flame } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function GuestCounter({ start = 445, className = "" }: { start?: number; className?: string }) {
  const [count, setCount] = useState(start);
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    let timeout: number;
    const tick = () => {
      const delay = 2200 + Math.random() * 4500;
      timeout = window.setTimeout(() => {
        setCount((c) => c + 1 + Math.floor(Math.random() * 3));
        setPulse((p) => p + 1);
        tick();
      }, delay);
    };
    tick();
    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-gradient-to-r from-red-900/80 via-black/60 to-red-900/80 backdrop-blur border border-yellow-500/40 ${className}`}
      style={{
        boxShadow: "0 0 24px rgba(218,165,32,0.35), inset 0 0 12px rgba(218,165,32,0.18)",
      }}
      data-testid="badge-guest-counter"
    >
      <motion.div
        animate={{ scale: [1, 1.18, 1], rotate: [0, -8, 8, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        className="text-orange-400"
      >
        <Flame size={18} fill="currentColor" />
      </motion.div>
      <span className="font-semibold text-yellow-200 text-sm">
        <AnimatePresence mode="popLayout">
          <motion.span
            key={count}
            initial={{ y: -10, opacity: 0, color: "#FFE082" }}
            animate={{ y: 0, opacity: 1, color: "#FFD54F" }}
            exit={{ y: 10, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="font-bold tabular-nums"
            style={{ textShadow: pulse % 2 === 0 ? "0 0 8px rgba(255,200,80,0.8)" : "0 0 8px rgba(255,80,80,0.7)" }}
          >
            {count}+
          </motion.span>
        </AnimatePresence>{" "}
        Royal Guests are craving this right now
      </span>
    </motion.div>
  );
}
