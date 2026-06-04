import Link from "next/link";

import { cn } from "@/lib/utils/cn";
import type { Audience } from "@/types/cms";

interface ServiceCardProps {
  tag: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  audience: Audience;
}

/**
 * Dienstkaart met tag, titel, omschrijving en pijl-link.
 * Bron: zakelijk.html .service-card + styles.css .service-card.
 */
export default function ServiceCard({
  tag,
  title,
  description,
  ctaLabel,
  href,
  audience,
}: ServiceCardProps) {
  const isP = audience === "particulier";
  return (
    <Link
      href={href}
      className={cn(
        "group flex min-h-[240px] flex-col rounded-xl border border-line bg-snow p-8 transition-all duration-200 hover:-translate-y-[3px]",
        isP ? "hover:border-accent-yellow" : "hover:border-accent-graphite",
      )}
    >
      <div className="mb-5 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-steel">
        <span
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            isP ? "bg-accent-yellow" : "bg-accent-graphite",
          )}
        />
        {tag}
      </div>
      <h3 className="mb-3 text-[22px] font-medium tracking-[-0.015em]">{title}</h3>
      <p className="mb-6 flex-1 text-[15px] leading-[1.55] text-steel">
        {description}
      </p>
      <span
        className={cn(
          "inline-flex items-center gap-2 text-sm font-medium transition-all group-hover:gap-3.5",
          isP ? "text-accent-yellow" : "text-accent-graphite",
        )}
      >
        {ctaLabel}
      </span>
    </Link>
  );
}
