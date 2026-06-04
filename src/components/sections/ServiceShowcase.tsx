"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { cn } from "@/lib/utils/cn";
import type { ShowcaseItem } from "@/data/mock/services";

interface ServiceShowcaseProps {
  items: ShowcaseItem[];
}

/**
 * Interactieve dienst-lijst links + grote fotowissel rechts (crossfade).
 * Bron: particulier.html .showcase + scripts.js showcase-logica.
 * Hover/focus activeert een item; klik navigeert naar de detailpagina.
 */
export default function ServiceShowcase({ items }: ServiceShowcaseProps) {
  const [active, setActive] = useState(0);
  const router = useRouter();

  return (
    <div className="mt-14 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2 lg:gap-14">
      <div className="flex flex-col">
        {items.map((item, i) => {
          const isActive = i === active;
          return (
            <button
              key={item.title}
              type="button"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => {
                setActive(i);
                if (item.href) router.push(item.href);
              }}
              className={cn(
                "block w-full border-t border-line py-6 text-left transition-all duration-300 last:border-b",
                isActive && "pl-4",
              )}
            >
              <span
                className={cn(
                  "mb-2 block text-[11px] font-medium tracking-[0.18em]",
                  isActive ? "text-accent-yellow-deep" : "text-mist",
                )}
              >
                {item.number}
              </span>
              <span
                className={cn(
                  "block text-2xl font-medium leading-[1.2] tracking-[-0.02em] transition-colors",
                  isActive
                    ? "text-accent-yellow-deep"
                    : "text-black group-hover:text-accent-yellow",
                )}
              >
                {item.title}
              </span>
              <span
                className={cn(
                  "block overflow-hidden text-[15px] text-steel transition-all duration-[400ms]",
                  isActive
                    ? "mt-2.5 max-h-40 opacity-100"
                    : "max-h-0 opacity-0",
                )}
              >
                {item.description}
              </span>
            </button>
          );
        })}
      </div>

      <div className="relative min-h-[360px] overflow-hidden rounded-xl bg-paper-deep lg:min-h-[480px]">
        {items.map((item, i) => (
          <Image
            key={item.title}
            src={item.image}
            alt={item.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className={cn(
              "object-cover transition-opacity duration-[600ms]",
              i === active ? "opacity-100" : "opacity-0",
            )}
          />
        ))}
        <div className="absolute bottom-5 left-5 z-[3] rounded-md bg-white/[0.92] px-4 py-2.5 text-[13px] font-medium backdrop-blur-sm">
          {items[active].stageTag}
        </div>
      </div>
    </div>
  );
}
