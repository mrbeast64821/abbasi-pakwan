import { motion } from "framer-motion";

export function SteamingDeg({ className = "" }: { className?: string }) {
  return (
    <div className={`relative w-full aspect-square max-w-[280px] mx-auto ${className}`} aria-hidden="true" data-testid="anim-deg">
      <div className="absolute left-1/2 -translate-x-1/2 bottom-2 w-1/2 h-2 bg-black/40 rounded-full blur-md" />
      <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full">
        <defs>
          <linearGradient id="degBody" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3a2010" />
            <stop offset="0.5" stopColor="#1a0a04" />
            <stop offset="1" stopColor="#0a0402" />
          </linearGradient>
          <linearGradient id="degRim" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f5d060" />
            <stop offset="1" stopColor="#a07008" />
          </linearGradient>
          <radialGradient id="contentGlow" cx="0.5" cy="0.4" r="0.5">
            <stop offset="0" stopColor="#ffb347" stopOpacity="0.85" />
            <stop offset="1" stopColor="#7a2200" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="100" cy="170" rx="78" ry="14" fill="#000" opacity="0.5" />
        <path d="M 30 90 Q 30 170 100 175 Q 170 170 170 90 Z" fill="url(#degBody)" />
        <ellipse cx="100" cy="90" rx="70" ry="14" fill="url(#degRim)" />
        <ellipse cx="100" cy="86" rx="64" ry="10" fill="#1a0a04" />
        <ellipse cx="100" cy="86" rx="64" ry="10" fill="url(#contentGlow)" />
        <circle cx="74" cy="86" r="2" fill="#ffd9a0" />
        <circle cx="118" cy="84" r="1.5" fill="#ffd9a0" />
        <circle cx="100" cy="88" r="1.6" fill="#ffd9a0" />
      </svg>
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${42 + i * 4}%`,
            bottom: "55%",
            width: 28 + i * 6,
            height: 28 + i * 6,
            background: "radial-gradient(closest-side, rgba(255,250,235,0.7), rgba(255,250,235,0))",
            filter: "blur(8px)",
            mixBlendMode: "screen",
          }}
          animate={{
            y: [-0, -120, -180],
            x: [0, (i % 2 ? -1 : 1) * 18, (i % 2 ? -1 : 1) * 30],
            opacity: [0, 0.6, 0],
            scale: [0.6, 1.2, 1.5],
          }}
          transition={{
            duration: 3.6 + i * 0.4,
            repeat: Infinity,
            delay: i * 0.7,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}

export function ChefKnife({ className = "" }: { className?: string }) {
  return (
    <div className={`relative w-full aspect-square max-w-[260px] mx-auto ${className}`} aria-hidden="true" data-testid="anim-chef-knife">
      <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full">
        <defs>
          <linearGradient id="boardWood" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#8b5a2b" />
            <stop offset="0.5" stopColor="#a06a35" />
            <stop offset="1" stopColor="#754a22" />
          </linearGradient>
          <linearGradient id="bladeMetal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff8e1" />
            <stop offset="0.5" stopColor="#cfd8dc" />
            <stop offset="1" stopColor="#90a4ae" />
          </linearGradient>
        </defs>
        <rect x="20" y="120" width="160" height="50" rx="4" fill="url(#boardWood)" />
        <line x1="20" y1="135" x2="180" y2="135" stroke="#5a3a18" strokeWidth="0.6" />
        <line x1="20" y1="155" x2="180" y2="155" stroke="#5a3a18" strokeWidth="0.6" />
        {[60, 95, 130].map((cx, i) => (
          <g key={i}>
            <ellipse cx={cx} cy="123" rx="8" ry="2.4" fill="#e7c590" />
            <ellipse cx={cx} cy="123" rx="6" ry="1.4" fill="#fff5d6" />
          </g>
        ))}
      </svg>
      <motion.svg
        viewBox="0 0 200 200"
        className="absolute inset-0 w-full h-full"
        style={{ originX: "75%", originY: "20%" }}
        animate={{ rotate: [-12, 22, -12] }}
        transition={{ duration: 0.9, repeat: Infinity, ease: [0.5, 0, 0.5, 1] }}
      >
        <rect x="40" y="70" width="100" height="22" rx="2" fill="url(#bladeMetal)" />
        <path d="M 40 92 L 140 92 L 130 100 L 50 100 Z" fill="#7a8a92" />
        <rect x="135" y="76" width="32" height="14" rx="3" fill="#3a1a0a" />
        <rect x="135" y="76" width="32" height="14" rx="3" fill="url(#contentGlow)" opacity="0.3" />
        <circle cx="143" cy="83" r="1.5" fill="#a07008" />
        <circle cx="155" cy="83" r="1.5" fill="#a07008" />
      </motion.svg>
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-yellow-200"
          style={{ left: `${55 + i * 18}%`, top: "60%" }}
          animate={{
            y: [0, -18, 6],
            opacity: [0, 0.9, 0],
            scale: [0.6, 1, 0.4],
          }}
          transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.3, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}

export function FallingRice({ className = "" }: { className?: string }) {
  return (
    <div className={`relative w-full aspect-square max-w-[260px] mx-auto overflow-hidden ${className}`} aria-hidden="true" data-testid="anim-rice">
      <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full">
        <defs>
          <linearGradient id="potBody" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5a3a18" />
            <stop offset="1" stopColor="#1a0a04" />
          </linearGradient>
          <linearGradient id="potRim" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f5d060" />
            <stop offset="1" stopColor="#a07008" />
          </linearGradient>
        </defs>
        <ellipse cx="100" cy="180" rx="70" ry="10" fill="#000" opacity="0.4" />
        <path d="M 50 130 Q 50 175 100 180 Q 150 175 150 130 Z" fill="url(#potBody)" />
        <ellipse cx="100" cy="130" rx="50" ry="9" fill="url(#potRim)" />
        <ellipse cx="100" cy="128" rx="46" ry="6" fill="#0a0402" />
      </svg>
      {Array.from({ length: 14 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${44 + (i % 5) * 3 + (i % 2 ? 1 : -1) * 1.5}%`,
            top: "0%",
            width: 4,
            height: 9,
            background: "linear-gradient(180deg, #fff8e1, #f0d9a5)",
            boxShadow: "0 0 4px rgba(255,240,180,0.7)",
          }}
          animate={{
            y: [-30, 130],
            opacity: [0, 1, 1, 0],
            rotate: [(i % 2 ? 12 : -12), (i % 2 ? -8 : 8)],
          }}
          transition={{
            duration: 1.6,
            repeat: Infinity,
            delay: (i * 0.18) % 1.6,
            ease: "easeIn",
            times: [0, 0.1, 0.85, 1],
          }}
        />
      ))}
    </div>
  );
}
