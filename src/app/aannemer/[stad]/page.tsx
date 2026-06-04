import type { Metadata } from "next";
import { notFound } from "next/navigation";

import CityHero from "@/components/sections/CityHero";
import CtaSection from "@/components/sections/CtaSection";
import Faq from "@/components/sections/Faq";
import IntroStrip from "@/components/sections/IntroStrip";
import PullQuote from "@/components/sections/PullQuote";
import SectionHeader from "@/components/ui/SectionHeader";
import Container from "@/components/ui/Container";
import NeighborhoodCard from "@/components/ui/NeighborhoodCard";
import { settings } from "@/data/settings";
import { cities, getCityBySlug } from "@/data/mock/cities";

interface Params {
  params: Promise<{ stad: string }>;
}

export function generateStaticParams() {
  return cities.map((c) => ({ stad: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { stad } = await params;
  const city = getCityBySlug(stad);
  if (!city) return {};
  return {
    title: `Aannemer ${city.name}`,
    description: city.heroLead,
  };
}

export default async function CityPage({ params }: Params) {
  const { stad } = await params;
  const city = getCityBySlug(stad);
  if (!city) notFound();

  const otherCities = cities.filter((c) => c.slug !== city.slug);

  return (
    <>
      <CityHero
        cityName={city.name}
        eyebrow={city.heroEyebrow}
        title={city.heroTitle}
        lead={city.heroLead}
        ctas={[
          { label: "Plan een gesprek →", href: "/contact", variant: "cta" },
          { label: `Bekijk projecten`, href: "/projecten", variant: "ghost" },
        ]}
        stats={city.cityStats}
      />

      {city.trustItems && <IntroStrip items={city.trustItems} />}

      <section className="bg-snow py-24 md:py-32">
        <Container>
          <SectionHeader
            eyebrow={city.expertiseEyebrow}
            title={city.expertiseTitle}
            description={city.expertiseDescription}
            className="mb-12 lg:mb-16"
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {city.housingTypes.map((h) => (
              <div key={h.title} className="rounded-xl border border-line bg-snow p-8">
                <div className="mb-3 text-xs font-medium uppercase tracking-[0.15em] text-accent-yellow-deep">
                  {h.era}
                </div>
                <h3 className="mb-3 text-2xl font-medium leading-[1.2] tracking-[-0.015em]">
                  {h.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-steel">
                  {h.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-paper py-24 md:py-32">
        <Container>
          <SectionHeader
            eyebrow={city.neighborhoodsEyebrow}
            title={city.neighborhoodsTitle}
            description={city.neighborhoodsDescription}
            className="mb-8"
          />
          <h3 className="mb-4 mt-8 text-xl font-medium">{city.name} — stadsdelen</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {city.neighborhoods.inCity.map((n) => (
              <NeighborhoodCard key={n.name} name={n.name} note={n.note} />
            ))}
          </div>
          {city.neighborhoods.nearby.length > 0 && (
            <>
              <h3 className="mb-4 mt-12 text-xl font-medium">
                Direct buiten {city.name}
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {city.neighborhoods.nearby.map((n) => (
                  <NeighborhoodCard key={n.name} name={n.name} note={n.note} />
                ))}
              </div>
            </>
          )}
        </Container>
      </section>

      {city.testimonial && (
        <PullQuote
          quote={city.testimonial.quote}
          authorName={city.testimonial.authorName}
          authorRole={city.testimonial.authorRole}
        />
      )}

      <Faq
        headerEyebrow="Veelgestelde vragen"
        headerTitle={
          <>
            Wat speelt er specifiek
            <br />
            bij verbouwen in {city.name}?
          </>
        }
        items={city.faqs}
        background="snow"
      />

      <section className="bg-paper py-24 md:py-32">
        <Container>
          <SectionHeader
            eyebrow="Werkgebied Randstad"
            title={
              <>
                Werkzaam in meer
                <br />
                steden in de Randstad.
              </>
            }
            description="Naast deze stad zijn we actief in onderstaande steden. Klik door voor lokale informatie per stad."
            className="mb-8"
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {otherCities.map((c) => (
              <NeighborhoodCard
                key={c.slug}
                name={c.name}
                note={`Aannemer in ${c.name}`}
                href={`/aannemer/${c.slug}`}
              />
            ))}
          </div>
        </Container>
      </section>

      <CtaSection
        eyebrow="Contact"
        title={
          <>
            Bespreek je project
            <br />
            in {city.name}.
          </>
        }
        description="Of het nu een eerste idee is of een concreet plan: in een vrijblijvend gesprek krijg je direct duidelijkheid over wat haalbaar is, wat het kost en hoe we het zouden aanpakken — met specifieke aandacht voor jouw wijk en woningtype."
        settings={settings}
      />
    </>
  );
}
