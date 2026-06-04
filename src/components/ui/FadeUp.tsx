"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils/cn";

interface FadeUpProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Wrapper die kinderen fade-in animeert wanneer ze in beeld komen.
 * Gebruikt de `.fade-up` utility uit globals.css (IntersectionObserver,
 * threshold 0.12, rootMargin -40px). Respecteert prefers-reduced-motion
 * doordat globals.css de animatie dan uitschakelt.
 */
export default function FadeUp({ children, delay, className }: FadeUpProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!("IntersectionObserver" in window)) {
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn("fade-up", visible && "visible", className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
