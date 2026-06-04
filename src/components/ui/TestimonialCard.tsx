import Image from "next/image";

import { cn } from "@/lib/utils/cn";
import type { Testimonial } from "@/types/cms";

interface TestimonialCardProps {
  testimonial: Testimonial;
  className?: string;
}

/**
 * Testimonial-kaart. Bron: styles.css .testimonial / .testimonial-author.
 * Gedeeld door TestimonialCarousel en TestimonialGrid.
 */
export default function TestimonialCard({
  testimonial: t,
  className,
}: TestimonialCardProps) {
  return (
    <div
      className={cn(
        "h-full rounded-2xl border border-line bg-snow p-7 md:p-10",
        className,
      )}
    >
      <p className="mb-8 text-[22px] leading-[1.4] tracking-[-0.015em] text-black">
        {t.quote}
      </p>
      <div className="flex items-center gap-3.5 border-t border-line pt-6">
        <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-paper">
          <Image
            src={t.authorAvatar.src}
            alt={t.authorAvatar.alt}
            fill
            sizes="44px"
            className="object-cover"
          />
        </div>
        <div className="flex-1">
          <div className="text-[15px] font-medium">{t.authorName}</div>
          <div className="text-[13px] text-steel">{t.authorRole}</div>
        </div>
        <span
          className={cn(
            "rounded px-2.5 py-[5px] text-[11px] font-medium uppercase tracking-[0.15em]",
            t.audience === "particulier"
              ? "bg-accent-yellow-soft text-accent-yellow-deep"
              : "bg-accent-graphite-soft text-accent-graphite-deep",
          )}
        >
          {t.audience === "particulier" ? "Particulier" : "Zakelijk"}
        </span>
      </div>
    </div>
  );
}
