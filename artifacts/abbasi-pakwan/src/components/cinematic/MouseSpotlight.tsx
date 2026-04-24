import { useEffect, useRef, useState } from "react";
import { Flashlight, FlashlightOff } from "lucide-react";

/**
 * Cinema Mode: pitch-black overlay that only reveals content under a golden
 * spotlight following the cursor. Disabled by default (it would otherwise hide
 * the entire site). User toggles it on with a button — preference persisted in
 * localStorage["abbasi_cinema"].
 */
export default function MouseSpotlight() {
  const [enabled, setEnabled] = useState(false);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef({ x: -1000, y: -1000, tx: 0, ty: 0 });

  useEffect(() => {
    const stored = localStorage.getItem("abbasi_cinema");
    if (stored === "on") setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const el = overlayRef.current;
    if (!el) return;

    stateRef.current.tx = window.innerWidth / 2;
    stateRef.current.ty = window.innerHeight / 2;

    const onMove = (e: MouseEvent | TouchEvent) => {
      let cx = 0;
      let cy = 0;
      if ("touches" in e && e.touches.length) {
        cx = e.touches[0].clientX;
        cy = e.touches[0].clientY;
      } else if ("clientX" in e) {
        cx = e.clientX;
        cy = e.clientY;
      }
      stateRef.current.tx = cx;
      stateRef.current.ty = cy;
    };

    let raf = 0;
    const tick = () => {
      stateRef.current.x += (stateRef.current.tx - stateRef.current.x) * 0.18;
      stateRef.current.y += (stateRef.current.ty - stateRef.current.y) * 0.18;
      el.style.background = `radial-gradient(circle 240px at ${stateRef.current.x}px ${stateRef.current.y}px, transparent 0%, rgba(0,0,0,0.55) 35%, rgba(0,0,0,0.92) 70%, rgba(0,0,0,0.97) 100%)`;
      el.style.boxShadow = `inset ${stateRef.current.x - window.innerWidth / 2}px ${stateRef.current.y - window.innerHeight / 2}px 320px rgba(218,165,32,0.06)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("touchmove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchmove", onMove);
    };
  }, [enabled]);

  const toggle = () => {
    setEnabled((v) => {
      const next = !v;
      localStorage.setItem("abbasi_cinema", next ? "on" : "off");
      return next;
    });
  };

  return (
    <>
      {enabled && (
        <div
          ref={overlayRef}
          aria-hidden="true"
          className="fixed inset-0 z-[9990] pointer-events-none transition-opacity duration-500"
          style={{ mixBlendMode: "multiply" }}
        />
      )}
      <button
        onClick={toggle}
        data-testid="button-cinema-toggle"
        aria-label={enabled ? "Exit cinema spotlight" : "Enter cinema spotlight"}
        title={enabled ? "Exit cinema spotlight" : "Cinema spotlight mode"}
        className="fixed bottom-6 left-20 z-[9998] w-11 h-11 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur border border-yellow-500/40 text-yellow-400 flex items-center justify-center transition-all hover:scale-110 shadow-lg"
      >
        {enabled ? <FlashlightOff size={18} /> : <Flashlight size={18} />}
      </button>
    </>
  );
}
