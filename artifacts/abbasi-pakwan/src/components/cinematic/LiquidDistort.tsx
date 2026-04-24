import { useEffect, useId, useRef, type ReactNode } from "react";

/**
 * Wrap any element (image, card, video) and it will appear to ripple under water.
 * Uses an SVG <feTurbulence> + <feDisplacementMap> filter and animates the seed/scale.
 */
export default function LiquidDistort({
  children,
  intensity = 14,
  speed = 5,
  className = "",
}: {
  children: ReactNode;
  intensity?: number;
  speed?: number;
  className?: string;
}) {
  const filterId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const turbRef = useRef<SVGFETurbulenceElement | null>(null);

  useEffect(() => {
    const turb = turbRef.current;
    if (!turb) return;
    let raf = 0;
    let t = 0;
    const tick = () => {
      t += 0.005 * speed;
      // Animate baseFrequency for ripple flow
      const fx = 0.012 + Math.sin(t) * 0.004;
      const fy = 0.018 + Math.cos(t * 0.8) * 0.005;
      turb.setAttribute("baseFrequency", `${fx} ${fy}`);
      turb.setAttribute("seed", `${(t * 4) % 100 | 0}`);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [speed]);

  const id = `liquid-${filterId}`;

  return (
    <div className={`relative ${className}`} style={{ filter: `url(#${id})` }}>
      <svg
        aria-hidden="true"
        className="absolute -inset-1 pointer-events-none"
        style={{ width: 0, height: 0, position: "absolute" }}
      >
        <defs>
          <filter id={id} x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              ref={turbRef}
              type="fractalNoise"
              baseFrequency="0.012 0.02"
              numOctaves={2}
              seed={1}
              result="turb"
            />
            <feDisplacementMap in="SourceGraphic" in2="turb" scale={intensity} xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>
      {children}
    </div>
  );
}
