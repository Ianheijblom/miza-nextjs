import Container from "@/components/ui/Container";

interface IntroStripProps {
  items: Array<{ label: string }>;
}

/**
 * Lichte strip met USP-items + groene check-iconen.
 * Bron: index.html .intro-strip + styles.css .intro-strip.
 */
export default function IntroStrip({ items }: IntroStripProps) {
  return (
    <div className="border-b border-line bg-snow py-7">
      <Container className="flex flex-col flex-wrap items-start gap-3.5 text-sm text-steel md:flex-row md:items-center md:justify-between md:gap-8">
        {items.map((item) => (
          <div key={item.label} className="flex items-center gap-2.5">
            <span className="inline-flex h-[18px] w-[18px] items-center justify-center rounded-full bg-accent-yellow-soft text-[11px] font-bold text-accent-yellow">
              ✓
            </span>
            {item.label}
          </div>
        ))}
      </Container>
    </div>
  );
}
