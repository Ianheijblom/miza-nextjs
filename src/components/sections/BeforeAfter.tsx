"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";

interface BeforeAfterProps {
  beforeImage: string;
  beforeAlt: string;
  afterImage: string;
  afterAlt: string;
  beforeLabel?: string;
  afterLabel?: string;
  caption?: string;
}

/**
 * Sleepbare voor/na-slider. Bron: project-detail.html .beforeafter + scripts.js.
 * Reageert op muis en touch; voor-beeld wordt geclipt op de sleeppositie.
 */
export default function BeforeAfter({
  beforeImage,
  beforeAlt,
  afterImage,
  afterAlt,
  beforeLabel = "Voor",
  afterLabel = "Na",
  caption,
}: BeforeAfterProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const [pos, setPos] = useState(50);

  const setFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, x)));
  }, []);

  return (
    <div className="my-8">
      <div
        ref={containerRef}
        className="relative aspect-[4/3] touch-none select-none overflow-hidden rounded-xl bg-paper-deep md:aspect-[16/10]"
        onMouseDown={(e) => {
          dragging.current = true;
          setFromClientX(e.clientX);
        }}
        onMouseMove={(e) => dragging.current && setFromClientX(e.clientX)}
        onMouseUp={() => (dragging.current = false)}
        onMouseLeave={() => (dragging.current = false)}
        onTouchStart={(e) => setFromClientX(e.touches[0].clientX)}
        onTouchMove={(e) => setFromClientX(e.touches[0].clientX)}
      >
        <Image
          src={afterImage}
          alt={afterAlt}
          fill
          sizes="(max-width: 768px) 100vw, 720px"
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <Image
            src={beforeImage}
            alt={beforeAlt}
            fill
            sizes="(max-width: 768px) 100vw, 720px"
            className="object-cover"
          />
        </div>

        <span className="absolute left-4 top-4 z-[3] rounded bg-black/[0.78] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-snow backdrop-blur-sm">
          {beforeLabel}
        </span>
        <span className="absolute right-4 top-4 z-[3] rounded bg-black/[0.78] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-snow backdrop-blur-sm">
          {afterLabel}
        </span>

        <div
          className="absolute bottom-0 top-0 z-[4] w-0.5 -translate-x-1/2 cursor-ew-resize bg-snow"
          style={{ left: `${pos}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-1 rounded-full bg-snow shadow-[0_4px_16px_rgba(0,0,0,0.25)]">
            <span className="h-0 w-0 border-y-[5px] border-r-[6px] border-y-transparent border-r-black" />
            <span className="h-0 w-0 border-y-[5px] border-l-[6px] border-y-transparent border-l-black" />
          </div>
        </div>
      </div>
      {caption && (
        <p className="mt-3.5 text-center text-sm text-steel">{caption}</p>
      )}
    </div>
  );
}
