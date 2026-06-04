import { Fragment } from "react";

import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

interface HeroProps {
  eyebrow: string;
  title: string[];
  lead: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  meta: Array<{ title: string; description: string }>;
}

/**
 * Donkere homepage-hero met radial-gradient achtergrond, grid-overlay,
 * accentlijn, eyebrow, grote H1, CTA's en meta-grid.
 * Bron: index.html .hero + styles.css .hero / .hero-content / .hero-meta.
 */
export default function Hero({
  eyebrow,
  title,
  lead,
  primaryCta,
  secondaryCta,
  meta,
}: HeroProps) {
  return (
    <section className="relative flex min-h-[620px] items-center overflow-hidden bg-black text-paper lg:min-h-[720px]">
      <div className="hero-bg absolute inset-0" />
      <div className="hero-grid absolute inset-0" />
      <div className="hero-accent-line absolute bottom-0 right-0 top-0 w-px" />

      <Container className="relative w-full pb-14 pt-16 md:pb-20 md:pt-24 lg:pb-[100px] lg:pt-[120px]">
        <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-mist">
          <span className="inline-block h-px w-8 bg-mist" />
          {eyebrow}
        </div>

        <h1 className="mt-7 max-w-[920px] text-[length:clamp(40px,4.8vw,68px)] font-medium leading-[1.05] tracking-tighter">
          {title.map((line, i) => (
            <Fragment key={i}>
              {line}
              {i < title.length - 1 && <br />}
            </Fragment>
          ))}
        </h1>

        <p className="mt-8 max-w-[580px] text-xl leading-normal text-hairline">
          {lead}
        </p>

        <div className="mt-11 flex flex-wrap gap-3">
          <Button href={primaryCta.href} variant="cta">
            {primaryCta.label}
          </Button>
          <Button href={secondaryCta.href} variant="ghost">
            {secondaryCta.label}
          </Button>
        </div>

        <div className="mt-20 flex flex-wrap gap-x-12 gap-y-6 border-t border-line-on-dark pt-10">
          {meta.map((item) => (
            <div key={item.title} className="max-w-[240px] text-[13px] text-mist">
              <strong className="mb-1 block text-[15px] font-medium text-paper">
                {item.title}
              </strong>
              {item.description}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
