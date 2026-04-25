import { useRef, type CSSProperties, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export default function Tilt3D({
  children,
  className = "",
  style,
  testId,
  intensity = 18,
  glare = true,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  testId?: string;
  intensity?: number;
  glare?: boolean;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useTransform(my, [0, 1], [intensity, -intensity]);
  const ry = useTransform(mx, [0, 1], [-intensity, intensity]);
  const sx = useSpring(rx, { stiffness: 220, damping: 22, mass: 0.4 });
  const sy = useSpring(ry, { stiffness: 220, damping: 22, mass: 0.4 });
  const glareX = useTransform(mx, [0, 1], ["10%", "90%"]);
  const glareY = useTransform(my, [0, 1], ["10%", "90%"]);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={className}
      data-testid={testId}
      style={{
        ...style,
        rotateX: sx,
        rotateY: sy,
        transformStyle: "preserve-3d",
        perspective: 1000,
        willChange: "transform",
      }}
    >
      {children}
      {glare && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
          style={{
            background: useTransform(
              [glareX, glareY] as any,
              ([x, y]: any) =>
                `radial-gradient(circle at ${x} ${y}, rgba(255,235,150,0.35), rgba(255,235,150,0) 55%)`,
            ),
            mixBlendMode: "screen",
            opacity: 0.7,
          }}
        />
      )}
    </motion.div>
  );
}
