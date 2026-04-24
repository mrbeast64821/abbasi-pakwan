import { useEffect, useRef, useState } from "react";

/**
 * Golden Gate closing animation — sits at the bottom of the page.
 * Two ornate gold doors slide in from left and right when the user scrolls into view,
 * meeting in the middle to reveal "Abbasi Pakwan — The End of Hunger" in glowing gold.
 */
export default function GoldenGate() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="relative h-[55vh] min-h-[420px] overflow-hidden flex items-center justify-center bg-gradient-to-b from-[#0a0000] to-black"
      data-testid="section-golden-gate"
    >
      {/* Gold glow background */}
      <div
        className="absolute inset-0 transition-opacity duration-[2000ms]"
        style={{
          opacity: visible ? 1 : 0,
          background:
            "radial-gradient(ellipse at center, rgba(218,165,32,0.25), rgba(139,0,0,0.1) 40%, transparent 70%)",
        }}
      />

      {/* Left door */}
      <div
        className="absolute top-0 bottom-0 left-0 w-1/2"
        style={{
          transform: visible ? "translateX(0)" : "translateX(-100%)",
          transition: "transform 1.8s cubic-bezier(.7,.05,.2,1)",
          background:
            "linear-gradient(90deg, #1a0000 0%, #3d1300 35%, #6b3a00 70%, #b8860b 95%, transparent 100%)",
          boxShadow: "inset -2px 0 12px rgba(218,165,32,0.6)",
        }}
      >
        {/* Decorative ornament */}
        <div className="absolute right-2 top-1/2 -translate-y-1/2 h-3/4 w-px bg-gradient-to-b from-transparent via-yellow-400 to-transparent opacity-80" />
        <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-8 text-yellow-500/30 font-serif text-2xl">
          <span>✦</span>
          <span>❋</span>
          <span>✦</span>
          <span>❋</span>
          <span>✦</span>
        </div>
      </div>

      {/* Right door */}
      <div
        className="absolute top-0 bottom-0 right-0 w-1/2"
        style={{
          transform: visible ? "translateX(0)" : "translateX(100%)",
          transition: "transform 1.8s cubic-bezier(.7,.05,.2,1)",
          background:
            "linear-gradient(270deg, #1a0000 0%, #3d1300 35%, #6b3a00 70%, #b8860b 95%, transparent 100%)",
          boxShadow: "inset 2px 0 12px rgba(218,165,32,0.6)",
        }}
      >
        <div className="absolute left-2 top-1/2 -translate-y-1/2 h-3/4 w-px bg-gradient-to-b from-transparent via-yellow-400 to-transparent opacity-80" />
        <div className="absolute left-6 top-1/2 -translate-y-1/2 flex flex-col gap-8 text-yellow-500/30 font-serif text-2xl">
          <span>✦</span>
          <span>❋</span>
          <span>✦</span>
          <span>❋</span>
          <span>✦</span>
        </div>
      </div>

      {/* Center reveal text — appears after doors close */}
      <div
        className="relative z-10 text-center px-6 transition-all duration-[1400ms]"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0) scale(1)" : "translateY(20px) scale(0.92)",
          transitionDelay: visible ? "1.4s" : "0s",
        }}
      >
        <div className="text-yellow-400/60 tracking-[0.5em] text-xs sm:text-sm mb-3 font-serif">
          ✦ ✦ ✦
        </div>
        <h2
          className="font-serif text-3xl sm:text-5xl font-bold mb-3 leading-tight"
          style={{
            background:
              "linear-gradient(135deg, #b8860b 0%, #ffd770 40%, #f5d060 60%, #b8860b 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            textShadow: "0 0 30px rgba(218,165,32,0.4)",
            filter: "drop-shadow(0 0 20px rgba(218,165,32,0.5))",
          }}
        >
          Abbasi Pakwan
        </h2>
        <p
          className="text-yellow-200/80 italic text-sm sm:text-base tracking-[0.3em] uppercase"
          style={{
            textShadow: "0 0 12px rgba(218,165,32,0.6)",
          }}
        >
          The End of Hunger
        </p>
        <p className="font-amiri text-yellow-300/60 text-base sm:text-lg mt-3">
          بھوک کا اختتام
        </p>
      </div>

      {/* Bottom gold bar */}
      <div
        className="absolute bottom-0 left-0 right-0 h-1"
        style={{
          background: "linear-gradient(90deg, transparent, #b8860b, #ffd770, #b8860b, transparent)",
          opacity: visible ? 1 : 0,
          transition: "opacity 1.5s ease 1.6s",
        }}
      />
    </section>
  );
}
