import Image from "next/image";

import Button from "@/components/ui/Button";
import SectionHeader from "@/components/ui/SectionHeader";
import Container from "@/components/ui/Container";
import { cn } from "@/lib/utils/cn";

interface SplitProps {
  eyebrow: string;
  title: React.ReactNode;
  paragraphs: string[];
  cta?: { label: string; href: string };
  image: { src: string; alt: string };
  imagePosition?: "left" | "right";
  variant?: "dark" | "light";
}

/**
 * Tekst + beeld naast elkaar. Bron: particulier.html / zakelijk.html .split.
 */
export default function Split({
  eyebrow,
  title,
  paragraphs,
  cta,
  image,
  imagePosition = "right",
  variant = "dark",
}: SplitProps) {
  const isDark = variant === "dark";
  const imageEl = (
    <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-cover"
      />
    </div>
  );

  return (
    <section className={cn("py-24 md:py-32", isDark ? "bg-black text-paper" : "bg-snow")}>
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {imagePosition === "left" && (
            <div className="order-2 lg:order-1">{imageEl}</div>
          )}
          <div className={imagePosition === "left" ? "order-1 lg:order-2" : ""}>
            <SectionHeader
              eyebrow={eyebrow}
              title={title}
              variant={isDark ? "light" : "default"}
            />
            <div className="mt-6 space-y-5">
              {paragraphs.map((p, i) => (
                <p
                  key={i}
                  className={cn(
                    "text-[17px] leading-[1.6]",
                    isDark ? "text-hairline" : "text-steel",
                  )}
                >
                  {p}
                </p>
              ))}
            </div>
            {cta && (
              <Button href={cta.href} variant="cta" className="mt-6">
                {cta.label}
              </Button>
            )}
          </div>
          {imagePosition === "right" && imageEl}
        </div>
      </Container>
    </section>
  );
}
