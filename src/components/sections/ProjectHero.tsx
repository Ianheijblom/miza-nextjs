import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";

import Container from "@/components/ui/Container";
import { cn } from "@/lib/utils/cn";
import type { Audience } from "@/types/cms";

interface ProjectHeroProps {
  breadcrumb: Array<{ label: string; href?: string }>;
  metaTag: { audience: Audience; type: string; year?: number };
  title: string;
  heroImage: { src: string; alt: string };
}

/**
 * Project-detail hero met achtergrondbeeld, breadcrumb en project-meta.
 * Bron: project-detail.html .project-hero.
 */
export default function ProjectHero({
  breadcrumb,
  metaTag,
  title,
  heroImage,
}: ProjectHeroProps) {
  return (
    <section className="relative h-[clamp(360px,55vw,620px)] overflow-hidden">
      <Image
        src={heroImage.src}
        alt={heroImage.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/10 to-black/70" />
      <Container className="relative z-[2] flex h-full flex-col justify-end pb-14 text-paper">
        <nav className="mb-6 flex flex-wrap items-center gap-2.5 text-xs font-medium uppercase tracking-[0.18em] text-mist">
          {breadcrumb.map((crumb, i) => (
            <Fragment key={i}>
              {i > 0 && <span className="opacity-50">/</span>}
              {crumb.href ? (
                <Link href={crumb.href} className="transition-colors hover:text-paper">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-paper">{crumb.label}</span>
              )}
            </Fragment>
          ))}
        </nav>
        <div className="mb-4 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-hairline">
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              metaTag.audience === "particulier"
                ? "bg-accent-yellow"
                : "bg-accent-graphite",
            )}
          />
          {metaTag.audience === "particulier" ? "Particulier" : "Zakelijk"} ·{" "}
          {metaTag.type}
          {metaTag.year ? ` · ${metaTag.year}` : ""}
        </div>
        <h1 className="max-w-[880px] text-[length:clamp(36px,5vw,64px)] font-medium leading-[1.05] tracking-tighter">
          {title}
        </h1>
      </Container>
    </section>
  );
}
