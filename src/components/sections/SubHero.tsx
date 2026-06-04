import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";

import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { cn } from "@/lib/utils/cn";

type SubHeroCta = {
  label: string;
  href: string;
  variant?:
    | "primary"
    | "primary-bright"
    | "cta"
    | "ghost"
    | "zakelijk"
    | "zakelijk-bright"
    | "dark"
    | "outline";
};

interface SubHeroProps {
  eyebrow?: string;
  breadcrumb?: Array<{ label: string; href?: string }>;
  title: string;
  lead: string;
  ctas?: SubHeroCta[];
  audienceAccent?: "particulier" | "zakelijk";
  photo?: { src: string; alt: string };
}

/**
 * Compacte sub-hero voor binnenpagina's, optioneel met fotografische achtergrond.
 * Bron: styles.css .subhero / .subhero-photo / .subhero-content.
 */
export default function SubHero({
  eyebrow,
  breadcrumb,
  title,
  lead,
  ctas,
  audienceAccent,
  photo,
}: SubHeroProps) {
  const eyebrowColor =
    audienceAccent === "particulier"
      ? "text-accent-yellow-bright"
      : audienceAccent === "zakelijk"
        ? "text-accent-graphite-bright"
        : "text-mist";
  const eyebrowLine =
    audienceAccent === "particulier"
      ? "bg-accent-yellow-bright"
      : audienceAccent === "zakelijk"
        ? "bg-accent-graphite-bright"
        : "bg-mist";

  return (
    <section className="relative flex min-h-[420px] items-center overflow-hidden bg-black py-16 text-paper md:min-h-[480px] lg:min-h-[560px] lg:py-24 lg:pb-[72px] lg:pt-24">
      {photo && (
        <>
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-[0.55]"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/85 via-black/50 to-black/30" />
        </>
      )}
      <div
        className={cn(
          "absolute inset-0",
          photo ? "opacity-65" : "",
          audienceAccent === "particulier" ? "hero-bg-particulier" : "hero-bg",
        )}
      />
      <div className={cn("hero-grid absolute inset-0", photo && "opacity-40")} />
      <div
        className={cn(
          "absolute bottom-0 right-0 top-0 w-px",
          audienceAccent === "zakelijk"
            ? "hero-accent-line-zakelijk"
            : "hero-accent-line",
        )}
      />

      <Container className="relative z-[3] w-full">
        {breadcrumb && breadcrumb.length > 0 && (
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
        )}
        {eyebrow && (
          <div
            className={cn(
              "flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em]",
              eyebrowColor,
            )}
          >
            <span className={cn("inline-block h-px w-8", eyebrowLine)} />
            {eyebrow}
          </div>
        )}
        <h1 className="mt-6 max-w-[880px] text-[length:clamp(36px,4vw,56px)] font-medium leading-[1.05] tracking-tighter">
          {title}
        </h1>
        <p className="mt-6 max-w-[640px] text-lg leading-[1.55] text-hairline">
          {lead}
        </p>
        {ctas && ctas.length > 0 && (
          <div className="mt-10 flex flex-wrap gap-3">
            {ctas.map((cta) => (
              <Button
                key={cta.label}
                href={cta.href}
                variant={cta.variant ?? "primary-bright"}
              >
                {cta.label}
              </Button>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
