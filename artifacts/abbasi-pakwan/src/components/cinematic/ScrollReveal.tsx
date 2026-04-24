import { useEffect, useRef, type ReactNode } from "react";

/**
 * GSAP-style scroll reveal: when the element enters the viewport,
 * fades + translates in. Uses IntersectionObserver (native) — no GSAP runtime cost.
 */
export default function ScrollReveal({
  children,
  delay = 0,
  y = 30,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.opacity = "0";
    el.style.transform = `translateY(${y}px)`;
    el.style.transition = `opacity 0.9s cubic-bezier(.2,.8,.2,1) ${delay}s, transform 0.9s cubic-bezier(.2,.8,.2,1) ${delay}s`;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
