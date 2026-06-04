import { cn } from "@/lib/utils/cn";

interface TrustbarProps {
  items?: Array<{ label: string }>;
}

const defaultItems = [
  { label: "5-sterren reviews" },
  { label: "Duidelijke communicatie" },
  { label: "Vrijblijvende offerte" },
  { label: "Garantie op werkzaamheden" },
];

/**
 * Dunne zwarte balk boven het menu met USP-items + groene check-iconen.
 * Bron: styles.css .trustbar. Niet sticky; scrollt mee weg met de pagina.
 * Onder 540px verbergt het laatste item (max-[540px]:hidden op nth-child 4).
 */
export default function Trustbar({ items = defaultItems }: TrustbarProps) {
  return (
    <div className="relative z-[101] border-b border-line-on-dark bg-black text-paper">
      <div className="mx-auto flex max-w-container flex-wrap items-center justify-center gap-3 px-4 py-2 text-xs md:gap-9 md:px-8 md:py-2.5 md:text-[13px]">
        {items.map((item, i) => (
          <div
            key={item.label}
            className={cn(
              "flex items-center gap-2 whitespace-nowrap tracking-[0.01em] text-paper",
              i === 3 && "max-[540px]:hidden",
            )}
          >
            <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent-yellow-bright text-[10px] font-bold text-black">
              ✓
            </span>
            {item.label}
          </div>
        ))}
      </div>
    </div>
  );
}
