import SectionHeader from "@/components/ui/SectionHeader";
import Container from "@/components/ui/Container";
import { cn } from "@/lib/utils/cn";

interface RecognitionCardsProps {
  headerEyebrow: string;
  headerTitle: React.ReactNode;
  headerDescription?: string;
  cards: Array<{ title: string; description: string }>;
  variant?: "default" | "particulier" | "zakelijk";
  background?: "paper" | "snow";
}

/**
 * 3-koloms "Herken je dit?"-cards. Bron: particulier.html + styles.css .recognition-grid.
 */
export default function RecognitionCards({
  headerEyebrow,
  headerTitle,
  headerDescription,
  cards,
  variant = "default",
  background = "paper",
}: RecognitionCardsProps) {
  return (
    <section
      className={cn("py-24 md:py-32", background === "snow" ? "bg-snow" : "bg-paper")}
    >
      <Container>
        <SectionHeader
          eyebrow={headerEyebrow}
          title={headerTitle}
          description={headerDescription}
          variant={variant}
          className="mb-12 lg:mb-16"
        />
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-8">
          {cards.map((card) => (
            <div
              key={card.title}
              className="rounded-xl border border-line bg-paper p-9"
            >
              <h3 className="mb-3.5 text-xl font-medium tracking-[-0.015em]">
                {card.title}
              </h3>
              <p className="text-[15px] leading-relaxed text-steel">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
