import ServiceCard from "@/components/ui/ServiceCard";
import type { Audience } from "@/types/cms";
import type { ServiceCardData } from "@/data/mock/services";

interface ServiceGridProps {
  services: ServiceCardData[];
  audience: Audience;
}

/**
 * Statisch 3-koloms dienstengrid. Bron: zakelijk.html .service-grid.
 */
export default function ServiceGrid({ services, audience }: ServiceGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {services.map((s) => (
        <ServiceCard
          key={s.title}
          tag={s.tag}
          title={s.title}
          description={s.description}
          ctaLabel={s.ctaLabel}
          href={s.href}
          audience={audience}
        />
      ))}
    </div>
  );
}
