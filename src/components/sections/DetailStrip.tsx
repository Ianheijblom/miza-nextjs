import Image from "next/image";

interface DetailStripProps {
  items: Array<{ image: string; caption: string }>;
}

/**
 * Fotografische tussen-strip met 4 beelden + captions.
 * Bron: particulier.html .detail-strip + styles.css .detail-strip.
 */
export default function DetailStrip({ items }: DetailStripProps) {
  return (
    <section className="border-y border-line bg-snow">
      <div className="grid grid-cols-2 gap-1 lg:h-[360px] lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
        {items.map((item) => (
          <div
            key={item.caption}
            className="relative h-[200px] overflow-hidden md:h-[240px] lg:h-auto"
          >
            <Image
              src={item.image}
              alt={item.caption}
              fill
              sizes="(max-width: 1024px) 50vw, 25vw"
              className="object-cover"
            />
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent from-[55%] to-black/70" />
            <span className="absolute inset-x-[18px] bottom-[18px] z-[2] text-[11px] font-medium uppercase tracking-[0.18em] text-paper">
              {item.caption}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
