import type { Metadata } from "next";

import CtaSection from "@/components/sections/CtaSection";
import DetailStrip from "@/components/sections/DetailStrip";
import IntroStrip from "@/components/sections/IntroStrip";
import Pillars from "@/components/sections/Pillars";
import ProjectsGridFeature from "@/components/sections/ProjectsGridFeature";
import ServiceGrid from "@/components/sections/ServiceGrid";
import Split from "@/components/sections/Split";
import SubHero from "@/components/sections/SubHero";
import TestimonialGrid from "@/components/sections/TestimonialGrid";
import SectionHeader from "@/components/ui/SectionHeader";
import Container from "@/components/ui/Container";
import { settings } from "@/data/settings";
import { zakelijkServices } from "@/data/mock/services";
import { projects } from "@/data/mock/projects";
import { testimonials } from "@/data/mock/testimonials";

export const metadata: Metadata = {
  title: "Voor zakelijke opdrachtgevers",
  description:
    "Transformatie, splitsing, commercieel & retail, planmatig onderhoud (MJOP), mutatieonderhoud en calamiteiten. Een bouwpartner voor VvE's, beheerders en beleggers.",
};

const pillars = [
  {
    number: "01 · Structuur",
    title: "Vaste contactpersonen en heldere rapportages.",
    description:
      "Per project één projectleider als aanspreekpunt, plus periodieke voortgangsrapportages waarin planning, budget en kwaliteit aantoonbaar worden gevolgd. Geen ad-hoc communicatie, geen verrassingen.",
  },
  {
    number: "02 · Schaalbaarheid",
    title: "Van losse mutatie tot volledige transformatie.",
    description:
      "We zijn ingericht voor projecten van iedere omvang en hebben aantoonbare ervaring met uiteenlopende vastgoedtypes, van wooncomplexen en VvE-gebonden onderhoud tot commercieel vastgoed, kantoren en retail.",
  },
  {
    number: "03 · Continuïteit",
    title: "Onderhoud dat het gebruik niet verstoort.",
    description:
      "Werkzaamheden gepland rond huurders, gebruikers en bedrijfsvoering, gericht op waardebehoud van het vastgoed. Lange-termijn samenwerking betekent dat we uw gebouw kennen.",
  },
  {
    number: "04 · Risicobeheersing",
    title: "Bouwbesluit, NEN, veiligheid, garanties.",
    description:
      "Wij werken VCA-gecertificeerd en conform geldende regelgeving. Bouwkundige beslissingen worden onderbouwd, opleveringsdossiers compleet aangeleverd, en garantietermijnen schriftelijk vastgelegd.",
  },
];

const detailItems = [
  {
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=85",
    caption: "Commercieel",
  },
  {
    image:
      "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=1000&q=85",
    caption: "Wonen",
  },
  {
    image:
      "https://images.unsplash.com/photo-1577412647305-991150c7d163?w=1000&q=85",
    caption: "Onderhoud",
  },
  {
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&q=85",
    caption: "Retail",
  },
];

export default function ZakelijkPage() {
  const zakelijkProjects = projects.filter((p) => p.audience === "zakelijk");
  const zakelijkTestimonials = testimonials
    .filter((t) => t.audience === "zakelijk")
    .slice(0, 2);

  return (
    <>
      <SubHero
        eyebrow="Voor VvE's, beheerders, beleggers en ontwikkelaars"
        title="Vastgoed dat blijft renderen, onderhoud dat klopt."
        lead="Een meedenkende bouwpartner voor wooncomplexen, commercieel vastgoed en retail. Voorspelbaar uitgevoerd, met vaste contactpersonen, heldere rapportages en de structuur die zakelijk vastgoed vraagt."
        audienceAccent="zakelijk"
        photo={{
          src: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=2000&q=85",
          alt: "Zakelijk vastgoedcomplex",
        }}
        ctas={[
          { label: "Plan een kennismaking →", href: "/contact", variant: "zakelijk-bright" },
          { label: "Bekijk projecten", href: "#projecten", variant: "ghost" },
        ]}
      />

      <IntroStrip
        items={[
          { label: "VCA-gecertificeerd" },
          { label: "Werken volgens NEN-normen" },
          { label: "Heldere voortgangsrapportages" },
          { label: "24/7 bereikbaar bij calamiteiten" },
        ]}
      />

      <section className="bg-snow py-24 md:py-32">
        <Container>
          <SectionHeader
            eyebrow="Onze diensten"
            title="Eén bouwpartner voor de hele portefeuille."
            description="Van kantoortransformatie tot mutatieonderhoud, van planmatig onderhoud tot snelle inzet bij calamiteiten. We zijn ingericht om mee te schalen met uw vastgoed, zowel in volume als in complexiteit."
            variant="zakelijk"
            className="mb-12 lg:mb-16"
          />
          <ServiceGrid services={zakelijkServices} audience="zakelijk" />
        </Container>
      </section>

      <Pillars
        headerEyebrow="Onze aanpak voor vastgoed"
        headerTitle="Grip op planning, budget en uitvoering."
        headerDescription="Zakelijk opdrachtgeverschap vraagt om structuur en voorspelbaarheid. Daarom werken we volgens vier vaste pijlers, los van de omvang of complexiteit van het werk."
        pillars={pillars}
      />

      <DetailStrip items={detailItems} />

      <Split
        eyebrow="Planmatig onderhoud"
        title="Onderhoud gericht op waardebehoud."
        paragraphs={[
          "Een goed onderhoudsplan begint bij realistische uitgangspunten en eindigt bij uitvoering die het plan ook waarmaakt. Wij vertalen uw MJOP naar concrete jaarschema's, plannen werkzaamheden in cycli die werken voor huurders en VvE, en rapporteren per jaar wat is uitgevoerd en wat is doorgeschoven.",
          "Voor mutatieonderhoud werken we met vaste standaarden en een vaste prijslijst per type ingreep, zodat leegstand minimaal blijft en facturatie voorspelbaar. Bij storingen en calamiteiten zijn we 24/7 bereikbaar, met directe registratie en terugkoppeling naar beheerder en verzekeraar.",
        ]}
        cta={{ label: "Bespreek een MJOP-traject →", href: "/contact" }}
        image={{
          src: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1600&q=85",
          alt: "Planmatig onderhoud aan vastgoed",
        }}
        imagePosition="left"
        variant="dark"
      />

      <div id="projecten">
        <ProjectsGridFeature
          projects={zakelijkProjects}
          headerEyebrow="Recent zakelijk werk"
          headerVariant="zakelijk"
          headerTitle="Vastgoed dat we hebben aangepakt."
          cta={{
            label: "Alle zakelijke projecten →",
            href: "/projecten?filter=zakelijk",
          }}
        />
      </div>

      <TestimonialGrid
        headerEyebrow="Wat opdrachtgevers zeggen"
        headerTitle={
          <>
            Vertrouwen dat zich
            <br />
            per kwartaal bewijst.
          </>
        }
        testimonials={zakelijkTestimonials}
        variant="zakelijk"
      />

      <CtaSection
        eyebrow="Kennismaken"
        title={
          <>
            Plan een kennismaking,
            <br />
            vrijblijvend.
          </>
        }
        description="Een eerste kennismaking duurt doorgaans drie kwartier en is altijd vrijblijvend. We luisteren naar de portefeuille of het project, lichten onze werkwijze toe en geven u inzicht in hoe een samenwerking eruit zou zien."
        settings={settings}
        formEyebrow="Kennismakingsverzoek"
        formTitle="Vertel ons over de opdracht."
      />
    </>
  );
}
