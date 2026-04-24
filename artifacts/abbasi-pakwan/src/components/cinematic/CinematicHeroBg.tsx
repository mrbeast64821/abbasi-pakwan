import { useEffect, useRef, type ReactNode } from "react";

/**
 * Movie-trailer hero treatment:
 * - Ken Burns slow-zoom + drift on the background image
 * - CRT scanline overlay
 * - Animated film grain (canvas, regenerated each frame)
 * - Soft vignette + cinematic letterbox bars
 *
 * Wrap your hero section content with <CinematicHeroBg image="..."> ... </CinematicHeroBg>.
 */
export default function CinematicHeroBg({
  image,
  children,
  letterbox = true,
}: {
  image: string;
  children: ReactNode;
  letterbox?: boolean;
}) {
  const grainRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = grainRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let raf = 0;
    let frame = 0;
    const W = 220;
    const H = 220;
    canvas.width = W;
    canvas.height = H;

    const tick = () => {
      // Throttle grain regeneration to ~24fps for that authentic film feel
      if (frame % 2 === 0) {
        const img = ctx.createImageData(W, H);
        const data = img.data;
        for (let i = 0; i < data.length; i += 4) {
          const v = (Math.random() * 255) | 0;
          data[i] = v;
          data[i + 1] = v;
          data[i + 2] = v;
          data[i + 3] = 26 + ((Math.random() * 35) | 0);
        }
        ctx.putImageData(img, 0, 0);
      }
      frame++;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="relative isolate overflow-hidden">
      {/* Ken Burns background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: `url('${image}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          animation: "kenBurns 28s ease-in-out infinite alternate",
          transformOrigin: "center center",
          willChange: "transform",
        }}
      />

      {/* Cinema color grade — warm shadows + crushed blacks */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(40,5,5,0.55) 0%, rgba(15,0,0,0.45) 40%, rgba(0,0,0,0.7) 100%)",
          mixBlendMode: "multiply",
        }}
      />

      {/* CRT scanlines */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-[2]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, rgba(0,0,0,0.30) 0px, rgba(0,0,0,0.30) 1px, transparent 1px, transparent 3px)",
          mixBlendMode: "multiply",
          opacity: 0.55,
        }}
      />

      {/* Subtle horizontal sweep — TV interlace */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-[2]"
        style={{
          background:
            "linear-gradient(to bottom, transparent 0%, rgba(255,210,120,0.04) 50%, transparent 100%)",
          backgroundSize: "100% 6px",
          animation: "scanSweep 8s linear infinite",
        }}
      />

      {/* Film grain canvas — tiled */}
      <canvas
        ref={grainRef}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-[3] mix-blend-overlay opacity-60"
        style={{
          width: "100%",
          height: "100%",
          imageRendering: "pixelated",
        }}
      />

      {/* Vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-[3]"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 35%, rgba(0,0,0,0.35) 70%, rgba(0,0,0,0.85) 100%)",
        }}
      />

      {/* Top + bottom letterbox bars — auto-retract on small screens */}
      {letterbox && (
        <>
          <div
            aria-hidden="true"
            className="absolute top-0 left-0 right-0 h-8 sm:h-10 bg-black z-[4] pointer-events-none"
            style={{ animation: "letterboxIn 1.4s ease-out 0.4s both" }}
          />
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0 right-0 h-8 sm:h-10 bg-black z-[4] pointer-events-none"
            style={{ animation: "letterboxIn 1.4s ease-out 0.4s both" }}
          />
        </>
      )}

      <style>{`
        @keyframes kenBurns {
          0%   { transform: scale(1.05) translate(0, 0); filter: saturate(1.1) contrast(1.05); }
          50%  { transform: scale(1.18) translate(-2.5%, -1.5%); filter: saturate(1.25) contrast(1.12); }
          100% { transform: scale(1.10) translate(2.5%, 1.5%); filter: saturate(1.15) contrast(1.08); }
        }
        @keyframes scanSweep {
          0%   { transform: translateY(-10%); }
          100% { transform: translateY(110%); }
        }
        @keyframes letterboxIn {
          0%   { transform: translateY(-100%); }
          100% { transform: translateY(0); }
        }
      `}</style>

      {/* Content slot */}
      <div className="relative z-[5]">{children}</div>
    </div>
  );
}
