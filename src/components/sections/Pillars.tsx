import SectionHeader from "@/components/ui/SectionHeader";
import Container from "@/components/ui/Container";

interface PillarsProps {
  headerEyebrow: string;
  headerTitle: React.ReactNode;
  headerDescription?: string;
  pillars: Array<{ number: string; title: string; description: string }>;
}

/**
 * 2-koloms pijler-grid (zakelijke aanpak).
 * Bron: zakelijk.html .pillar-grid + styles.css .pillar.
 */
export default function Pillars({
  headerEyebrow,
  headerTitle,
  headerDescription,
  pillars,
}: PillarsProps) {
  return (
    <section className="bg-paper py-24 md:py-32">
      <Container>
        <SectionHeader
          eyebrow={headerEyebrow}
          title={headerTitle}
          description={headerDescription}
          variant="zakelijk"
          className="mb-12 lg:mb-16"
        />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {pillars.map((pillar) => (
            <div
              key={pillar.number}
              className="rounded-2xl border border-line bg-snow p-10"
            >
              <div className="mb-5 text-[13px] font-medium tracking-[0.18em] text-accent-graphite">
                {pillar.number}
              </div>
              <h3 className="mb-3.5 text-2xl font-medium tracking-[-0.015em]">
                {pillar.title}
              </h3>
              <p className="text-[15px] leading-relaxed text-steel">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
