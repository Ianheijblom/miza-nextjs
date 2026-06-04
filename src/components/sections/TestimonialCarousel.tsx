"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import SectionHeader from "@/components/ui/SectionHeader";
import Container from "@/components/ui/Container";
import TestimonialCard from "@/components/ui/TestimonialCard";
import { cn } from "@/lib/utils/cn";
import type { Testimonial } from "@/types/cms";

interface TestimonialCarouselProps {
  headerEyebrow?: string;
  headerTitle?: React.ReactNode;
  testimonials: Testimonial[];
  autoplay?: boolean;
  interval?: number;
}

/**
 * Testimonial-carousel met dots, pijlen, autoplay en touch-swipe.
 * Bron: index.html testimonial-carousel + scripts.js carousel-logica.
 */
export default function TestimonialCarousel({
  headerEyebrow,
  headerTitle,
  testimonials,
  autoplay = true,
  interval = 7000,
}: TestimonialCarouselProps) {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const touchStartX = useRef(0);
  const touchDeltaX = useRef(0);

  const go = useCallback((i: number) => setIndex((i + total) % total), [total]);

  const stop = useCallback(() => {
    if (timer.current) {
      clearInterval(timer.current);
      timer.current = null;
    }
  }, []);

  const start = useCallback(() => {
    if (!autoplay || total < 2) return;
    stop();
    timer.current = setInterval(
      () => setIndex((i) => (i + 1) % total),
      interval,
    );
  }, [autoplay, interval, total, stop]);

  useEffect(() => {
    start();
    return stop;
  }, [start, stop]);

  if (total === 0) return null;

  return (
    <section className="bg-paper py-24 md:py-32">
      <Container>
        {(headerEyebrow || headerTitle) && (
          <SectionHeader
            eyebrow={headerEyebrow}
            title={headerTitle}
            className="mb-12 lg:mb-16"
          />
        )}

        <div
          className="relative mx-auto max-w-[920px]"
          onMouseEnter={stop}
          onMouseLeave={start}
        >
          <div className="overflow-hidden rounded-2xl">
            <div
              className="flex transition-transform duration-[600ms] ease-[cubic-bezier(0.65,0,0.35,1)] will-change-transform"
              style={{ transform: `translateX(-${index * 100}%)` }}
              onTouchStart={(e) => {
                touchStartX.current = e.touches[0].clientX;
                touchDeltaX.current = 0;
                stop();
              }}
              onTouchMove={(e) => {
                touchDeltaX.current = e.touches[0].clientX - touchStartX.current;
              }}
              onTouchEnd={() => {
                if (Math.abs(touchDeltaX.current) > 50) {
                  go(index + (touchDeltaX.current < 0 ? 1 : -1));
                }
                start();
              }}
            >
              {testimonials.map((t) => (
                <div key={t._id} className="w-full shrink-0 px-1">
                  <TestimonialCard testimonial={t} />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-7 flex items-center justify-between">
            <div className="flex flex-1 justify-start gap-2.5 md:justify-center">
              {testimonials.map((t, i) => (
                <button
                  key={t._id}
                  type="button"
                  aria-label={`Ga naar getuigenis ${i + 1}`}
                  onClick={() => {
                    go(i);
                    start();
                  }}
                  className={cn(
                    "h-2 w-2 rounded-full transition-all duration-200",
                    i === index
                      ? "scale-125 bg-black"
                      : "bg-hairline hover:bg-steel",
                  )}
                />
              ))}
            </div>
            <div className="hidden gap-2 md:flex">
              <button
                type="button"
                aria-label="Vorige"
                onClick={() => {
                  go(index - 1);
                  start();
                }}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-snow text-lg text-black transition-colors hover:border-black hover:bg-black hover:text-snow"
              >
                ‹
              </button>
              <button
                type="button"
                aria-label="Volgende"
                onClick={() => {
                  go(index + 1);
                  start();
                }}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-snow text-lg text-black transition-colors hover:border-black hover:bg-black hover:text-snow"
              >
                ›
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
