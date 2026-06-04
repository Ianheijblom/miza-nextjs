import Counter from "@/components/ui/Counter";
import Container from "@/components/ui/Container";

interface StatItem {
  value: number | string;
  decimals?: number;
  suffix?: string;
  label: string;
}

interface StatsProps {
  items: StatItem[];
}

/**
 * 4-koloms stats-grid met count-up (numerieke waarden).
 * Bron: index.html .stats + styles.css .stats / .stat-value.
 * Count-up zit in de client-component Counter (IntersectionObserver).
 */
export default function Stats({ items }: StatsProps) {
  return (
    <section className="border-y border-line bg-paper py-20">
      <Container>
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 md:gap-8 lg:grid-cols-4 lg:gap-12">
          {items.map((item) => (
            <div key={item.label} className="border-l border-line pl-6">
              <div
                className={
                  typeof item.value === "string"
                    ? "mb-3 pt-4 text-[36px] font-medium leading-none tracking-[-0.035em] text-black"
                    : "mb-3 text-[56px] font-medium leading-none tracking-[-0.035em] text-black"
                }
              >
                {typeof item.value === "number" ? (
                  <>
                    <Counter target={item.value} decimals={item.decimals} />
                    {item.suffix && (
                      <span className="font-normal text-steel">
                        {item.suffix}
                      </span>
                    )}
                  </>
                ) : (
                  item.value
                )}
              </div>
              <div className="text-sm leading-[1.45] text-steel">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
