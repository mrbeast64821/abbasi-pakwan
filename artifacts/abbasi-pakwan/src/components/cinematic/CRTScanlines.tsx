import { useEffect, useState } from "react";

export default function CRTScanlines() {
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("abbasi_crt");
    if (stored === "off") setEnabled(false);
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setEnabled(false);
    }
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none"
      style={{
        zIndex: 9994,
        backgroundImage:
          "repeating-linear-gradient(to bottom, rgba(0,0,0,0.06) 0px, rgba(0,0,0,0.06) 1px, transparent 1px, transparent 3px)",
        mixBlendMode: "multiply",
        opacity: 0.7,
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.35) 100%)",
        }}
      />
      <div
        className="absolute inset-x-0 h-[3px]"
        style={{
          background: "linear-gradient(to bottom, transparent, rgba(218,165,32,0.18), transparent)",
          animation: "crtSweep 9s linear infinite",
          willChange: "transform",
        }}
      />
      <style>{`
        @keyframes crtSweep {
          0%   { transform: translateY(-3vh); opacity: 0; }
          10%  { opacity: 1; }
          90%  { opacity: 1; }
          100% { transform: translateY(103vh); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
