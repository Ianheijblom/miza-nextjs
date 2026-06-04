import SectionHeader from "@/components/ui/SectionHeader";
import Container from "@/components/ui/Container";
import { cn } from "@/lib/utils/cn";

interface BenefitsProps {
  headerEyebrow: string;
  headerTitle: React.ReactNode;
  headerDescription?: string;
  benefits: Array<{ number: string; title: string; description: string }>;
  accent?: "particulier" | "zakelijk";
}

/**
 * 3-koloms voordeel-grid met genummerde kaarten.
 * Bron: dienst-aanbouw.html .benefit-grid.
 */
export default function Benefits({
  headerEyebrow,
  headerTitle,
  headerDescription,
  benefits,
  accent = "particulier",
}: BenefitsProps) {
  return (
    <section className="bg-paper py-24 md:py-32">
      <Container>
        <SectionHeader
          eyebrow={headerEyebrow}
          title={headerTitle}
          description={headerDescription}
          variant={accent}
          className="mb-12 lg:mb-16"
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {benefits.map((b) => (
            <div
              key={b.number}
              className="rounded-xl border border-line bg-snow p-9"
            >
              <div
                className={cn(
                  "mb-4 text-[13px] font-medium tracking-[0.18em]",
                  accent === "particulier"
                    ? "text-accent-yellow-deep"
                    : "text-accent-graphite-deep",
                )}
              >
                {b.number}
              </div>
              <h3 className="mb-3 text-xl font-medium tracking-[-0.015em]">
                {b.title}
              </h3>
              <p className="text-[15px] leading-relaxed text-steel">
                {b.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
