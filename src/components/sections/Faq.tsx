import SectionHeader from "@/components/ui/SectionHeader";
import Container from "@/components/ui/Container";

interface FaqProps {
  headerEyebrow?: string;
  headerTitle?: React.ReactNode;
  headerDescription?: string;
  items: Array<{ question: string; answer: string }>;
  variant?: "default" | "particulier" | "zakelijk";
  background?: "paper" | "snow";
}

/**
 * FAQ-lijst met native <details>/<summary> accordions.
 * Bron: particulier.html .faq + styles.css .faq-item / .faq-q / .faq-a.
 */
export default function Faq({
  headerEyebrow,
  headerTitle,
  headerDescription,
  items,
  variant = "default",
  background = "paper",
}: FaqProps) {
  return (
    <section
      className={background === "snow" ? "bg-snow py-24 md:py-32" : "bg-paper py-24 md:py-32"}
    >
      <Container>
        {(headerEyebrow || headerTitle) && (
          <SectionHeader
            eyebrow={headerEyebrow}
            title={headerTitle}
            description={headerDescription}
            variant={variant}
            className="mb-12 lg:mb-16"
          />
        )}
        <div className="max-w-narrow border-t border-line-strong">
          {items.map((item) => (
            <details key={item.question} className="group border-b border-line-strong py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium tracking-[-0.01em] [&::-webkit-details-marker]:hidden">
                {item.question}
                <span className="shrink-0 text-2xl font-normal text-steel after:content-['+'] group-open:after:content-['−']" />
              </summary>
              <div className="mt-4 max-w-[720px] text-[15px] leading-[1.65] text-steel">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
