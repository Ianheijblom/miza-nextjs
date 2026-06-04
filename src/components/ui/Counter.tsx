"use client";

import { useEffect, useRef, useState } from "react";

interface CounterProps {
  target: number;
  decimals?: number;
  duration?: number;
  className?: string;
}

function formatNumber(value: number, decimals: number): string {
  if (decimals > 0) {
    return value.toFixed(decimals).replace(".", ",");
  }
  return Math.floor(value).toString();
}

/**
 * Count-up nummer met IntersectionObserver-trigger.
 * Gedrag 1-op-1 met bron-scripts.js animateCounter: easeOutCubic, NL-notatie.
 */
export default function Counter({
  target,
  decimals = 0,
  duration = 1600,
  className,
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(() => formatNumber(0, decimals));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced || !("IntersectionObserver" in window)) {
      const id = requestAnimationFrame(() =>
        setDisplay(formatNumber(target, decimals)),
      );
      return () => cancelAnimationFrame(id);
    }

    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplay(formatNumber(target * eased, decimals));
            if (progress < 1) {
              frame = requestAnimationFrame(tick);
            } else {
              setDisplay(formatNumber(target, decimals));
            }
          };
          frame = requestAnimationFrame(tick);
        });
      },
      { threshold: 0.45 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target, decimals, duration]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
