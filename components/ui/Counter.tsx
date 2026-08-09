"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

type CounterProps = {
  to: number;
  /** Rendered after the number, e.g. "L+" or "+". */
  suffix?: string;
  duration?: number;
};

/**
 * Ticks up once when scrolled into view. The final value is what renders on the
 * server, without JS, and for reduced-motion visitors — the animation only ever
 * replaces it after the first frame, so the real number is never unavailable.
 */
export function Counter({ to, suffix = "", duration = 1600 }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduced = useReducedMotion();
  const [animated, setAnimated] = useState<number | null>(null);

  useEffect(() => {
    if (reduced || !inView) return;

    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      // easeOutExpo — fast start, gentle settle
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setAnimated(Math.round(eased * to));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, to, duration, reduced]);

  return (
    <span ref={ref}>
      {animated ?? to}
      {suffix}
    </span>
  );
}
