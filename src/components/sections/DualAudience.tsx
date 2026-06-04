import Image from "next/image";
import Link from "next/link";

import SectionHeader from "@/components/ui/SectionHeader";
import Container from "@/components/ui/Container";
import { cn } from "@/lib/utils/cn";

interface AudienceCard {
  image: string;
  imageAlt: string;
  title: string;
  description: string;
  serviceTags: readonly string[];
  ctaLabel: string;
  ctaHref: string;
}

interface DualAudienceProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  particulier: AudienceCard;
  zakelijk: AudienceCard;
}

function Card({
  card,
  audience,
}: {
  card: AudienceCard;
  audience: "particulier" | "zakelijk";
}) {
  const isP = audience === "particulier";
  return (
    <Link
      href={card.ctaHref}
      className={cn(
        "group block overflow-hidden rounded-2xl border border-line bg-snow transition-all duration-300 hover:-translate-y-1",
        isP ? "hover:border-accent-yellow" : "hover:border-accent-graphite",
      )}
    >
      <div className="relative h-[280px]">
        <Image
          src={card.image}
          alt={card.imageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
        <span className="absolute left-5 top-5 flex items-center gap-2 rounded bg-black/[0.88] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.15em] text-paper backdrop-blur-sm">
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              isP ? "bg-accent-yellow" : "bg-accent-graphite",
            )}
          />
          {isP ? "Particulier" : "Zakelijk"}
        </span>
      </div>
      <div className="p-7 md:p-9">
        <h3 className="mb-3.5 text-[28px] font-medium leading-[1.2] tracking-[-0.015em]">
          {card.title}
        </h3>
        <p className="mb-6 text-[15px] leading-relaxed text-steel">
          {card.description}
        </p>
        <div className="mb-7 flex flex-wrap gap-1.5">
          {card.serviceTags.map((tag) => (
            <span
              key={tag}
              className="rounded border border-line bg-paper px-3 py-[7px] text-xs text-graphite"
            >
              {tag}
            </span>
          ))}
        </div>
        <span
          className={cn(
            "inline-flex items-center gap-2.5 text-sm font-medium transition-all duration-200 group-hover:gap-4",
            isP ? "text-accent-yellow" : "text-accent-graphite",
          )}
        >
          {card.ctaLabel}
        </span>
      </div>
    </Link>
  );
}

/**
 * Twee grote audience-cards (Particulier + Zakelijk).
 * Bron: index.html dual-audience + styles.css .audience-grid / .audience-card.
 */
export default function DualAudience({
  eyebrow,
  title,
  description,
  particulier,
  zakelijk,
}: DualAudienceProps) {
  return (
    <section className="bg-snow py-24 md:py-32">
      <Container>
        {(eyebrow || title) && (
          <SectionHeader
            eyebrow={eyebrow}
            title={title}
            description={description}
            className="mb-12 lg:mb-16"
          />
        )}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card card={particulier} audience="particulier" />
          <Card card={zakelijk} audience="zakelijk" />
        </div>
      </Container>
    </section>
  );
}
