import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

interface CityHeroProps {
  cityName: string;
  eyebrow: string;
  title: React.ReactNode;
  lead: string;
  ctas: Array<{ label: string; href: string; variant?: "cta" | "ghost" }>;
  stats: Array<{ value: string; label: string }>;
}

/**
 * Hero voor stadspagina's met city-stats grid eronder.
 * Bron: aannemer-rotterdam.html .city-hero (inline <style>).
 */
export default function CityHero({
  eyebrow,
  title,
  lead,
  ctas,
  stats,
}: CityHeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-black to-graphite py-24 text-paper md:py-32 lg:pb-20 lg:pt-[120px]">
      <div className="hero-bg absolute inset-0 opacity-60" />
      <Container className="relative">
        <div className="max-w-[760px]">
        <div className="mb-5 text-[13px] font-medium uppercase tracking-[0.18em] text-mist">
          {eyebrow}
        </div>
        <h1 className="text-[length:clamp(32px,4.8vw,56px)] font-medium leading-[1.05] tracking-tighter">
          {title}
        </h1>
        <p className="mt-6 max-w-[640px] text-[19px] leading-[1.5] text-hairline">
          {lead}
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          {ctas.map((cta) => (
            <Button key={cta.label} href={cta.href} variant={cta.variant ?? "cta"}>
              {cta.label}
            </Button>
          ))}
        </div>
        <div className="mt-14 grid grid-cols-2 gap-8 border-t border-line-on-dark pt-9 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-[32px] font-medium leading-none tracking-[-0.02em]">
                {stat.value}
              </div>
              <div className="mt-2 text-[13px] text-mist">{stat.label}</div>
            </div>
          ))}
        </div>
        </div>
      </Container>
    </section>
  );
}
