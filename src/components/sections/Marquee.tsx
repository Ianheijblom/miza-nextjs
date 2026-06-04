import Image from "next/image";

interface MarqueeProps {
  eyebrow?: string;
  items: Array<{ image: string; label: string }>;
}

/**
 * Horizontale infinite-scroll strip met projectfoto's. Pauzeert op hover.
 * Bron: index.html .marquee + styles.css .marquee / @keyframes marquee-scroll.
 * Geen client-JS nodig: animatie en hover-pauze zijn puur CSS. De animatie
 * respecteert prefers-reduced-motion via globals.css (.animate-marquee).
 */
export default function Marquee({ eyebrow, items }: MarqueeProps) {
  // Render items twee keer voor een naadloze loop (translateX(-50%)).
  const loop = [...items, ...items];

  return (
    <section
      aria-label="Recente projecten in beeld"
      className="group relative overflow-hidden border-y border-line bg-paper py-9 md:py-12"
    >
      {eyebrow && (
        <div className="mb-7 text-center text-[11px] font-medium uppercase tracking-[0.22em] text-steel">
          {eyebrow}
        </div>
      )}

      <div className="flex w-max gap-6 animate-marquee group-hover:[animation-play-state:paused]">
        {loop.map((item, i) => (
          <div
            key={i}
            aria-hidden={i >= items.length}
            className="relative h-[130px] w-[180px] shrink-0 overflow-hidden rounded-lg grayscale-[0.15] transition duration-300 hover:scale-[1.02] hover:grayscale-0 sm:h-[160px] sm:w-[220px] lg:h-[200px] lg:w-[280px]"
          >
            <Image
              src={item.image}
              alt={item.label}
              fill
              sizes="280px"
              className="object-cover"
            />
            <span className="absolute inset-0 bg-gradient-to-b from-transparent from-50% to-black/55" />
            <span className="absolute bottom-3.5 left-4 z-[1] text-xs font-medium uppercase tracking-[0.12em] text-snow">
              {item.label}
            </span>
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-y-0 left-0 z-[2] w-[60px] bg-gradient-to-r from-paper to-transparent lg:w-[120px]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-[2] w-[60px] bg-gradient-to-l from-paper to-transparent lg:w-[120px]" />
    </section>
  );
}
