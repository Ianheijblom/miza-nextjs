import type { Metadata } from "next";

import CtaSection from "@/components/sections/CtaSection";
import DetailStrip from "@/components/sections/DetailStrip";
import Faq from "@/components/sections/Faq";
import Process from "@/components/sections/Process";
import ProjectsGridFeature from "@/components/sections/ProjectsGridFeature";
import RecognitionCards from "@/components/sections/RecognitionCards";
import ServiceShowcase from "@/components/sections/ServiceShowcase";
import Split from "@/components/sections/Split";
import SubHero from "@/components/sections/SubHero";
import TestimonialGrid from "@/components/sections/TestimonialGrid";
import IntroStrip from "@/components/sections/IntroStrip";
import SectionHeader from "@/components/ui/SectionHeader";
import Container from "@/components/ui/Container";
import { settings } from "@/data/settings";
import { particulierShowcase } from "@/data/mock/services";
import { projects } from "@/data/mock/projects";
import { testimonials } from "@/data/mock/testimonials";

export const metadata: Metadata = {
  title: "Voor particulieren",
  description:
    "Aanbouw, dakopbouw, dakkapel, renovatie, nieuwbouw, kelderbouw en technische installaties. Miza begeleidt je verbouwing van eerste idee tot oplevering.",
};

const recognitionCards = [
  {
    title: '"We hebben de ruimte gewoon nodig."',
    description:
      "De kinderen worden groter, er komt een werkplek bij, of de keuken is gewoon te krap. Verhuizen voelt te groot, en eigenlijk past het huis nog goed bij hoe je leeft. Er moet alleen meer ruimte komen.",
  },
  {
    title: '"De woning verdient een opfrisbeurt."',
    description:
      "Een huis van een paar decennia oud, met een indeling die niet meer klopt of een afwerking die toe is aan vernieuwing. Je weet dat je veel wilt veranderen, maar niet precies hoe je dat aanpakt.",
  },
  {
    title: '"Ik weet wat ik wil, maar niet wat dat kost."',
    description:
      "De plannen liggen in hoofdlijnen klaar, soms zelfs met een architect erbij. Wat ontbreekt is een aannemer die eerlijk meekijkt naar wat realistisch is, en die de uitvoering volledig kan dragen.",
  },
];

const detailItems = [
  {
    image:
      "https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=1200&q=85",
    caption: "Vakmanschap",
  },
  {
    image:
      "https://images.unsplash.com/photo-1503594655686-23c47cdb3b91?w=1000&q=85",
    caption: "Materialen",
  },
  {
    image:
      "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1000&q=85",
    caption: "Afwerking",
  },
  {
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&q=85",
    caption: "Oplevering",
  },
];

const stappen = [
  {
    number: "01 · Week 1",
    title: "Kennismaking & advies",
    description:
      "We komen langs, kijken mee en bespreken wat haalbaar is. Vrijblijvend, en eerlijk over de bandbreedte van het budget waar we het over hebben.",
  },
  {
    number: "02 · Week 2 tot 4",
    title: "Ontwerp & vergunning",
    description:
      "Bouwtekeningen, eventueel architect, en de aanvraag van de omgevingsvergunning als die nodig is. We regelen het traject met de gemeente.",
  },
  {
    number: "03 · Week 4 tot 6",
    title: "Offerte & planning",
    description:
      "Concrete offerte met onderbouwde posten, en een planning met duidelijke startdatum, mijlpalen en opleveringsmoment.",
  },
  {
    number: "04 · Uitvoering",
    title: "Bouw",
    description:
      "Wij coördineren vakmensen en leveringen, met wekelijkse updates over voortgang. Doorlooptijden variëren per project, gemiddeld 8 tot 16 weken.",
  },
  {
    number: "05 · Oplevering",
    title: "Inspectie & nazorg",
    description:
      "Samen door het werk, eventuele puntenlijst direct afwerken, en garantievoorwaarden schriftelijk vastgelegd. Ook ná oplevering bereikbaar.",
  },
];

const faqs = [
  {
    question: "Heb ik een omgevingsvergunning nodig?",
    answer:
      "Voor sommige verbouwingen wel, voor andere niet. Een aanbouw of dakopbouw is vaak vergunningsplichtig, een dakkapel aan de achterkant van een woning soms juist niet. We brengen de situatie voor jouw woning vooraf in kaart en regelen de aanvraag waar nodig, inclusief afstemming met de gemeente en welstand.",
  },
  {
    question: "Hoe lang duurt een verbouwing gemiddeld?",
    answer:
      "De doorlooptijd hangt sterk af van de aard van het werk. Een dakkapel staat doorgaans in 2 tot 4 weken, een aanbouw kost tussen de 8 en 14 weken, en een complete renovatie of dakopbouw gemiddeld 14 tot 20 weken. We geven vooraf een realistische bandbreedte en houden je tijdens het traject op de hoogte.",
  },
  {
    question: "Kan ik tijdens de verbouwing in mijn huis blijven wonen?",
    answer:
      "Dat hangt af van de omvang. Bij een aanbouw of dakkapel kun je vaak gewoon thuis blijven, met wat overlast op specifieke werkdagen. Bij een complete renovatie of dakopbouw bespreken we vooraf welke periode in elk geval onbewoonbaar is, zodat je dat tijdig kunt regelen.",
  },
  {
    question: "Wat zijn realistische kosten?",
    answer:
      "Te veel om in één zin te zeggen: een aanbouw begint rond de 50.000 euro, een dakkapel rond de 9.000, een grondige renovatie loopt al snel naar de 1.500 tot 2.500 euro per m². In de kennisbank vind je per dienst gedetailleerde indicaties. In een eerste gesprek geven we vrijwel altijd een onderbouwde richtprijs op basis van jouw situatie.",
  },
  {
    question: "Werken jullie ook met een eigen architect of ontwerper?",
    answer:
      "Ja, we werken samen met vaste architectenpartners en kunnen het ontwerp volledig voor je begeleiden. Heb je al een architect? Dan stappen we daar naadloos in en stemmen we de uitvoering rechtstreeks met hem of haar af.",
  },
];

export default function ParticulierPage() {
  const particulierProjects = projects.filter(
    (p) => p.audience === "particulier",
  );
  const particulierTestimonials = testimonials
    .filter((t) => t.audience === "particulier")
    .slice(0, 2);

  return (
    <>
      <SubHero
        eyebrow="Voor particuliere opdrachtgevers"
        title="Meer ruimte, meer licht, en een huis dat blijft passen."
        lead="Of je nu een aanbouw overweegt, je zolder wilt benutten of je hele woning aanpakt. Wij begeleiden je traject van eerste idee tot oplevering, met een vaste contactpersoon, een duidelijke planning en het vakmanschap dat je verwacht."
        audienceAccent="particulier"
        photo={{
          src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=2000&q=85",
          alt: "Lichte woonkamer met aanbouw",
        }}
        ctas={[
          { label: "Bespreek je plannen →", href: "/contact", variant: "primary-bright" },
          { label: "Bekijk projecten", href: "#projecten", variant: "ghost" },
        ]}
      />

      <IntroStrip
        items={[
          { label: "Vaste contactpersoon" },
          { label: "Heldere planning vooraf" },
          { label: "Garantie op het werk" },
          { label: "9,2 gemiddelde beoordeling" },
        ]}
      />

      <section className="bg-snow py-24 md:py-32">
        <Container>
          <SectionHeader
            eyebrow="Onze diensten"
            title="Eén partner voor elke verbouwing."
            description="Van een dakkapel die de slaapkamer eindelijk leefbaar maakt tot een complete renovatie van een jaren-30 woning. We werken aan projecten van iedere omvang, met dezelfde aandacht voor afwerking en planning."
            variant="particulier"
          />
          <ServiceShowcase items={particulierShowcase} />
        </Container>
      </section>

      <RecognitionCards
        headerEyebrow="Misschien herkenbaar"
        headerTitle={
          <>
            Het idee is er.
            <br />
            Maar waar begin je?
          </>
        }
        headerDescription="De meeste mensen die ons bellen, zitten met een specifieke situatie. Hieronder de drie die we het vaakst horen. Herken je iets? Dan weet je dat we al duizenden keren naast iemand hebben gestaan met dezelfde vraag."
        cards={recognitionCards}
        variant="particulier"
      />

      <DetailStrip items={detailItems} />

      <Split
        eyebrow="Hoe we werken"
        title={
          <>
            Eén traject,
            <br />
            één aanspreekpunt.
          </>
        }
        paragraphs={[
          "Een verbouwing is voor de meeste mensen een ingrijpend traject. Daarom houden we het overzichtelijk: één vaste contactpersoon van eerste gesprek tot oplevering, een planning die we vooraf afspreken en houden, en een transparante prijsopbouw waarin geen verrassingen verstopt zitten.",
          "We werken stap voor stap, vertellen onderweg wat er gebeurt, en zorgen dat jij niet hoeft te coördineren. Architect, vergunningen, vakmensen en leveringen: dat regelen wij. Jij houdt overzicht en het idee dat je in goede handen zit.",
        ]}
        cta={{ label: "Lees meer over onze werkwijze →", href: "/over-miza" }}
        image={{
          src: "https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=1600&q=85",
          alt: "Vakman aan het werk",
        }}
        imagePosition="right"
        variant="dark"
      />

      <Process
        headerEyebrow="Van eerste gesprek tot opgeleverd"
        headerTitle={
          <>
            Wat komt erbij kijken,
            <br />
            en wanneer.
          </>
        }
        headerDescription="Iedere verbouwing heeft zijn eigen ritme, maar het traject volgt voor bijna iedereen dezelfde vijf fasen. Hieronder zie je wat we per fase oppakken, zodat je vooraf weet wat je kunt verwachten."
        steps={stappen}
        variant="light"
      />

      <Faq
        headerEyebrow="Wat we vaak horen"
        headerTitle={
          <>
            Praktische vragen,
            <br />
            eerlijke antwoorden.
          </>
        }
        headerDescription="Dit zijn de vragen die voorafgaand aan een verbouwing het vaakst spelen. Mocht je vraag er niet bij staan, dan beantwoorden we hem in een eerste gesprek."
        items={faqs}
        variant="particulier"
      />

      <div id="projecten">
        <ProjectsGridFeature
          projects={particulierProjects}
          headerEyebrow="Recent particulier werk"
          headerVariant="particulier"
          headerTitle="Werk dat je kunt zien staan."
          cta={{
            label: "Alle particuliere projecten →",
            href: "/projecten?filter=particulier",
          }}
        />
      </div>

      <TestimonialGrid
        headerEyebrow="Wat opdrachtgevers zeggen"
        headerTitle={
          <>
            Mensen die ons al hebben
            <br />
            laten verbouwen.
          </>
        }
        testimonials={particulierTestimonials}
        variant="particulier"
      />

      <CtaSection
        eyebrow="Eerste stap"
        title={
          <>
            Bespreek je plannen,
            <br />
            vrijblijvend.
          </>
        }
        description="Een eerste gesprek is gratis en geeft je direct duidelijkheid. We luisteren naar wat je in gedachten hebt, kijken mee naar wat haalbaar is, en zijn eerlijk over wat het kost. Geen verkooppraat."
        settings={settings}
        formEyebrow="Bespreek je plannen"
        formTitle="Vertel waar je aan denkt."
      />
    </>
  );
}
