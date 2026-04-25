import { useEffect, useRef, useState } from "react";

export default function CalligraphySign({ className = "" }: { className?: string }) {
  const ref = useRef<SVGSVGElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setVisible(true);
            io.disconnect();
            break;
          }
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className={`flex flex-col items-center gap-1 ${className}`} data-testid="calligraphy-sign">
      <svg
        ref={ref}
        viewBox="0 0 600 130"
        className="w-full max-w-md h-auto"
        aria-label="Abbasi Pakwan signed in golden calligraphy"
      >
        <defs>
          <linearGradient id="penInk" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#b8860b" />
            <stop offset="0.5" stopColor="#f5d060" />
            <stop offset="1" stopColor="#b8860b" />
          </linearGradient>
          <filter id="penGlow">
            <feGaussianBlur stdDeviation="1.6" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          d="M 30 95
             C 40 50, 70 30, 95 70
             C 110 92, 70 100, 65 80
             C 90 88, 110 60, 130 75
             C 145 85, 130 100, 120 95
             C 145 85, 165 60, 175 90
             C 178 100, 165 100, 168 90
             C 175 80, 195 60, 205 90
             C 208 100, 195 100, 198 90
             C 208 75, 230 70, 232 92
             C 234 102, 218 102, 220 92
             C 222 80, 240 70, 250 80
             C 260 90, 250 100, 245 95
             M 280 70
             C 295 55, 320 60, 318 82
             C 316 95, 295 95, 298 82
             C 305 70, 330 70, 340 82
             C 348 92, 332 100, 330 90
             C 340 75, 370 65, 380 85
             C 388 98, 365 102, 365 88
             C 372 76, 395 72, 400 88
             C 405 100, 388 100, 388 90
             C 398 78, 425 68, 432 88
             C 438 100, 418 102, 420 90
             C 432 80, 460 75, 470 90
             C 478 102, 458 100, 460 92
             C 472 80, 500 76, 510 92
             C 516 102, 498 102, 500 94"
          fill="none"
          stroke="url(#penInk)"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#penGlow)"
          style={{
            strokeDasharray: 1800,
            strokeDashoffset: visible ? 0 : 1800,
            transition: "stroke-dashoffset 3.2s cubic-bezier(.6,.05,.35,1)",
          }}
        />
        <text
          x="100"
          y="120"
          fontFamily="'Playfair Display', serif"
          fontStyle="italic"
          fontSize="16"
          fill="#daa520"
          opacity={visible ? 0.7 : 0}
          style={{ transition: "opacity 0.8s ease 2.6s" }}
        >
          Abbasi
        </text>
        <text
          x="290"
          y="120"
          fontFamily="'Playfair Display', serif"
          fontStyle="italic"
          fontSize="16"
          fill="#daa520"
          opacity={visible ? 0.7 : 0}
          style={{ transition: "opacity 0.8s ease 3s" }}
        >
          Pakwan
        </text>
      </svg>
      <div className="font-amiri text-yellow-400/80 text-sm tracking-wider" style={{
        opacity: visible ? 1 : 0,
        transition: "opacity 0.8s ease 3.4s",
      }}>
        ✦ دستخطِ خاص — Ustad's Signature ✦
      </div>
    </div>
  );
}
