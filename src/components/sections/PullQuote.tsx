import Container from "@/components/ui/Container";

interface PullQuoteProps {
  quote: string;
  authorName: string;
  authorRole?: string;
  background?: "paper" | "snow";
}

/**
 * Grote quote met attributie. Bron: project-detail.html .pull-quote.
 */
export default function PullQuote({
  quote,
  authorName,
  authorRole,
  background = "snow",
}: PullQuoteProps) {
  return (
    <section
      className={background === "snow" ? "bg-snow py-24 md:py-32" : "bg-paper py-24 md:py-32"}
    >
      <Container>
        <div className="rounded-2xl bg-paper p-8 md:p-14">
          <p className="mb-7 max-w-[880px] text-[length:clamp(22px,2.5vw,30px)] font-medium leading-[1.35] tracking-[-0.015em] text-black">
            {quote}
          </p>
          <div className="text-sm text-steel">
            <strong className="font-medium text-black">{authorName}</strong>
            {authorRole ? `, ${authorRole}` : ""}
          </div>
        </div>
      </Container>
    </section>
  );
}
