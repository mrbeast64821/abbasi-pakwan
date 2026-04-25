import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSound } from "./SoundProvider";

type Ctx = { stamp: (label?: string) => void };
const SealCtx = createContext<Ctx>({ stamp: () => {} });
export const useWaxSeal = () => useContext(SealCtx);

export default function WaxSealProvider({ children }: { children: ReactNode }) {
  const [show, setShow] = useState(false);
  const [label, setLabel] = useState("ABBASI");
  const { playBassDrop, vibrate } = useSound();

  const stamp = useCallback((l?: string) => {
    if (l) setLabel(l);
    setShow(true);
    playBassDrop();
    vibrate([30, 60, 40]);
  }, [playBassDrop, vibrate]);

  useEffect(() => {
    if (!show) return;
    const id = window.setTimeout(() => setShow(false), 2400);
    return () => window.clearTimeout(id);
  }, [show]);

  return (
    <SealCtx.Provider value={{ stamp }}>
      {children}
      <AnimatePresence>
        {show && (
          <motion.div
            className="fixed inset-0 z-[9996] pointer-events-none flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 4.5, opacity: 0, rotate: -22, y: -150 }}
              animate={{ scale: 1, opacity: 1, rotate: -8, y: 0 }}
              exit={{ scale: 1.05, opacity: 0 }}
              transition={{
                scale: { duration: 0.42, ease: [0.7, 0.0, 0.2, 1] },
                opacity: { duration: 0.18 },
                rotate: { duration: 0.42 },
                y: { duration: 0.42, ease: [0.7, 0.0, 0.2, 1] },
              }}
              className="relative"
              style={{ filter: "drop-shadow(0 18px 40px rgba(0,0,0,0.55))" }}
            >
              <svg viewBox="0 0 200 200" className="w-44 h-44 sm:w-56 sm:h-56">
                <defs>
                  <radialGradient id="waxBody" cx="0.4" cy="0.35" r="0.7">
                    <stop offset="0" stopColor="#d62b2b" />
                    <stop offset="0.55" stopColor="#9b1010" />
                    <stop offset="1" stopColor="#420404" />
                  </radialGradient>
                  <radialGradient id="waxHi" cx="0.35" cy="0.3" r="0.3">
                    <stop offset="0" stopColor="#ffb6b6" stopOpacity="0.9" />
                    <stop offset="1" stopColor="#ffb6b6" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id="waxShadow" cx="0.55" cy="0.65" r="0.5">
                    <stop offset="0" stopColor="#000" stopOpacity="0" />
                    <stop offset="1" stopColor="#000" stopOpacity="0.5" />
                  </radialGradient>
                </defs>
                <path
                  d="M 100 12
                     C 138 14, 172 38, 184 78
                     C 192 110, 178 152, 142 178
                     C 122 192, 96 196, 72 188
                     C 42 178, 18 154, 12 122
                     C 6 88, 22 50, 56 24
                     C 70 14, 84 12, 100 12 Z"
                  fill="url(#waxBody)"
                />
                <path
                  d="M 100 12
                     C 138 14, 172 38, 184 78
                     C 192 110, 178 152, 142 178
                     C 122 192, 96 196, 72 188
                     C 42 178, 18 154, 12 122
                     C 6 88, 22 50, 56 24
                     C 70 14, 84 12, 100 12 Z"
                  fill="url(#waxShadow)"
                />
                <ellipse cx="80" cy="74" rx="36" ry="22" fill="url(#waxHi)" />
                <circle cx="100" cy="100" r="56" fill="none" stroke="#f5d060" strokeWidth="1.5" opacity="0.85" />
                <circle cx="100" cy="100" r="48" fill="none" stroke="#f5d060" strokeWidth="0.8" opacity="0.55" />
                <text
                  x="100"
                  y="92"
                  textAnchor="middle"
                  fill="#f8e7a8"
                  fontFamily="'Playfair Display', serif"
                  fontWeight="900"
                  fontSize="22"
                  letterSpacing="3"
                  style={{ filter: "drop-shadow(0 1px 1px rgba(0,0,0,0.5))" }}
                >
                  {label}
                </text>
                <text
                  x="100"
                  y="116"
                  textAnchor="middle"
                  fill="#f8e7a8"
                  fontFamily="'Playfair Display', serif"
                  fontWeight="700"
                  fontSize="11"
                  letterSpacing="4"
                  opacity="0.85"
                >
                  PAKWAN
                </text>
                <text
                  x="100"
                  y="140"
                  textAnchor="middle"
                  fill="#f8e7a8"
                  fontFamily="'Playfair Display', serif"
                  fontStyle="italic"
                  fontSize="9"
                  letterSpacing="2"
                  opacity="0.7"
                >
                  · Kahuta · Royal · Seal ·
                </text>
                <g opacity="0.85">
                  <path d="M 100 50 L 104 64 L 116 64 L 106 72 L 110 86 L 100 78 L 90 86 L 94 72 L 84 64 L 96 64 Z" fill="#f5d060" />
                </g>
              </svg>
            </motion.div>
            <motion.div
              className="absolute inset-0 rounded-full"
              initial={{ opacity: 0.6, scale: 0.4 }}
              animate={{ opacity: 0, scale: 1.6 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              style={{
                background: "radial-gradient(circle at center, rgba(218,165,32,0.45), transparent 60%)",
                pointerEvents: "none",
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </SealCtx.Provider>
  );
}
