import SectionHeader from "@/components/ui/SectionHeader";
import Container from "@/components/ui/Container";
import TestimonialCard from "@/components/ui/TestimonialCard";
import type { Testimonial } from "@/types/cms";

interface TestimonialGridProps {
  headerEyebrow: string;
  headerTitle: React.ReactNode;
  testimonials: Testimonial[];
  variant?: "default" | "particulier" | "zakelijk";
}

/**
 * Statisch 2-koloms testimonial-grid (particulier/zakelijk pagina's).
 * Bron: particulier.html / zakelijk.html .testimonial-grid.
 */
export default function TestimonialGrid({
  headerEyebrow,
  headerTitle,
  testimonials,
  variant = "default",
}: TestimonialGridProps) {
  return (
    <section className="bg-paper py-24 md:py-32">
      <Container>
        <SectionHeader
          eyebrow={headerEyebrow}
          title={headerTitle}
          variant={variant}
          className="mb-12 lg:mb-16"
        />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {testimonials.map((t) => (
            <TestimonialCard key={t._id} testimonial={t} />
          ))}
        </div>
      </Container>
    </section>
  );
}
