import type { Metadata } from "next";

import Benefits from "@/components/sections/Benefits";
import CtaSection from "@/components/sections/CtaSection";
import Faq from "@/components/sections/Faq";
import IntroStrip from "@/components/sections/IntroStrip";
import Process from "@/components/sections/Process";
import ProjectsGridTriple from "@/components/sections/ProjectsGridTriple";
import Split from "@/components/sections/Split";
import SubHero from "@/components/sections/SubHero";
import { settings } from "@/data/settings";
import { projects } from "@/data/mock/projects";

export const metadata: Metadata = {
  title: "Aanbouw",
  description:
    "Een aanbouw die je woning groter en lichter maakt. Miza verzorgt ontwerp, vergunning en uitvoering — doorlooptijd 8 tot 14 weken, met garantie.",
};

const benefits = [
  {
    number: "01",
    title: "Een woonkamer die werkt",
    description:
      "Eindelijk plek voor de bank, de eettafel en een werkplek tegelijk. Minder geschuif, meer rust in huis.",
  },
  {
    number: "02",
    title: "Daglicht door het hele huis",
    description:
      "Grote glaspuien en een doordachte oriëntatie zorgen dat ook de oorspronkelijke ruimtes meeprofiteren.",
  },
  {
    number: "03",
    title: "Verbinding met je tuin",
    description:
      "Een vloeiende overgang van binnen naar buiten, met een drempelloze aansluiting waar je het hele jaar door van geniet.",
  },
];

const steps = [
  {
    number: "01 · Week 1",
    title: "Kennismaking",
    description:
      "We komen bij je thuis, bespreken je wensen en kijken wat er mogelijk is binnen je situatie en bestemmingsplan.",
  },
  {
    number: "02 · Week 2 tot 4",
    title: "Ontwerp",
    description:
      "Bouwtekeningen op maat, indien gewenst met onze vaste architect. We laten zien hoe de aanbouw eruit komt te zien.",
  },
  {
    number: "03 · Week 4 tot 8",
    title: "Vergunning",
    description:
      "We regelen de omgevingsvergunning bij de gemeente, inclusief afstemming met welstand waar nodig.",
  },
  {
    number: "04 · Uitvoering",
    title: "Bouw",
    description:
      "Fundering, casco, glaspui, dak en afwerking. Doorgaans 8 tot 14 weken op locatie, met wekelijkse updates.",
  },
  {
    number: "05 · Oplevering",
    title: "Nazorg",
    description:
      "Samen door het werk, eventuele punten direct afwerken, garanties schriftelijk vastgelegd. Ook ná oplevering bereikbaar.",
  },
];

const faqs = [
  {
    question: "Heb ik een vergunning nodig voor een aanbouw?",
    answer:
      "In de meeste gevallen wel. Aanbouwen op de begane grond aan de achterkant van een woning vallen soms onder vergunningsvrij bouwen, maar dat hangt af van de afmetingen, het bestemmingsplan en of het een beschermd stadsgezicht betreft. Wij brengen dit vooraf voor jouw situatie in kaart en regelen de aanvraag wanneer die nodig is.",
  },
  {
    question: "Wat kost een aanbouw gemiddeld?",
    answer:
      "De richtprijs voor een aanbouw begint rond de 50.000 euro voor een eenvoudige uitbreiding van circa 15 m², en loopt op naar 90.000 tot 130.000 euro voor een grotere aanbouw met glaspuien, vloerverwarming en hoogwaardige afwerking. Een eerlijke richtprijs voor jouw situatie krijg je in het eerste gesprek.",
  },
  {
    question: "Hoe lang duurt een aanbouw van begin tot eind?",
    answer:
      "Het volledige traject duurt gemiddeld 4 tot 7 maanden, waarvan circa 3 maanden voor ontwerp en vergunning, en 8 tot 14 weken voor de daadwerkelijke bouw. Bij complexere situaties of in een drukke gemeente kan het iets langer duren. We geven vooraf een realistische planning en houden je daarvan op de hoogte.",
  },
  {
    question: "Kan ik tijdens de aanbouw in mijn huis blijven wonen?",
    answer:
      "Ja, in vrijwel alle gevallen kun je gewoon thuis blijven wonen. Wel komen er momenten waarop een achtergevel kortstondig open is, bijvoorbeeld bij het doorbreken van de muur naar de aanbouw. Die momenten bespreken we vooraf en plannen we zo dat de overlast minimaal blijft.",
  },
  {
    question: "Werken jullie met een eigen architect?",
    answer:
      "We werken samen met vaste architectenpartners die ervaring hebben met aanbouwen en de stijl die bij jouw woning past. Heb je zelf al een ontwerp of architect? Dan stappen we daar naadloos in en verzorgen we de uitvoering rechtstreeks in overleg.",
  },
];

export default function AanbouwPage() {
  const related = projects
    .filter((p) => p.filterType === "aanbouw" || p.audience === "particulier")
    .slice(0, 3);

  return (
    <>
      <SubHero
        breadcrumb={[
          { label: "Particulier", href: "/particulier" },
          { label: "Aanbouw" },
        ]}
        title="Een aanbouw die je woning groter en lichter maakt."
        lead="Voor gezinnen die thuis blijven wonen en hun ruimte willen verdubbelen. Een aanbouw aan de achter- of zijkant van je woning geeft je een ruimere woonkamer of keuken, met een vloeiende overgang naar je tuin en aanzienlijk meer daglicht."
        audienceAccent="particulier"
        photo={{
          src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=2000&q=85",
          alt: "Aanbouw met glaspui",
        }}
        ctas={[
          { label: "Bespreek je aanbouw →", href: "/contact", variant: "primary-bright" },
          { label: "Bekijk voorbeelden", href: "#projecten", variant: "ghost" },
        ]}
      />

      <IntroStrip
        items={[
          { label: "Vergunningstraject geregeld" },
          { label: "Vaste contactpersoon" },
          { label: "Doorlooptijd 8 tot 14 weken" },
          { label: "Garantie op het werk" },
        ]}
      />

      <Split
        eyebrow="Wat is een aanbouw"
        title="Vierkante meters bijbouwen, zonder te verhuizen."
        paragraphs={[
          "Een aanbouw is een uitbreiding van je woning op de begane grond, meestal aan de achter- of zijkant. We verbinden de nieuwe ruimte direct met je bestaande woonkamer of keuken, zodat je het gevoel krijgt van één doorlopende ruimte. Veel mensen kiezen voor een open plek met grote glaspuien naar de tuin: meer licht, meer overzicht, meer plek om samen te zijn.",
          "Een aanbouw is geschikt voor vrijwel elke woning waar achter of naast het huis ruimte beschikbaar is. We werken aan tussenwoningen, hoekwoningen, twee-onder-een-kappers en vrijstaande huizen, zowel in Vinex-wijken als bij oudere woningen in de stad.",
        ]}
        image={{
          src: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1600&q=85",
          alt: "Aanbouw met glaspui en tuinverbinding",
        }}
        imagePosition="right"
        variant="light"
      />

      <Benefits
        headerEyebrow="Wat het je oplevert"
        headerTitle="Niet alleen meer ruimte."
        headerDescription="Een aanbouw gaat over hoe je woning aanvoelt na de verbouwing. De vierkante meters zijn het uitgangspunt, de leefkwaliteit het echte resultaat."
        benefits={benefits}
        accent="particulier"
      />

      <Process
        headerEyebrow="Onze werkwijze"
        headerTitle={
          <>
            Van eerste schets
            <br />
            tot oplevering.
          </>
        }
        headerDescription="Een aanbouw vraagt afstemming op meerdere fronten: ontwerp, vergunning, constructie, afwerking. Wij coördineren het hele traject zodat jij maar één partij hoeft te spreken."
        steps={steps}
        variant="dark"
      />

      <div id="projecten">
        <ProjectsGridTriple
          projects={related}
          headerEyebrow="Recent uitgevoerd"
          headerVariant="particulier"
          headerTitle={
            <>
              Aanbouwen die we
              <br />
              opgeleverd hebben.
            </>
          }
          cta={{ label: "Meer aanbouw-projecten →", href: "/projecten?filter=particulier" }}
          background="snow"
        />
      </div>

      <Faq
        headerEyebrow="Vaak gestelde vragen"
        headerTitle={
          <>
            Wat je over een aanbouw
            <br />
            moet weten.
          </>
        }
        headerDescription="Dit zijn de vragen die we het vaakst krijgen tijdens de eerste gesprekken. Mocht je vraag er niet bij staan, bel of mail ons gerust."
        items={faqs}
        variant="particulier"
      />

      <CtaSection
        eyebrow="Volgende stap"
        title={
          <>
            Een eerste gesprek
            <br />
            over jouw aanbouw.
          </>
        }
        description="Een vrijblijvende kennismaking duurt ongeveer een uur. We komen bij je thuis, bekijken de situatie, en geven je inzicht in wat haalbaar is binnen je budget en wensen. Geen verkoopgesprek, gewoon een eerlijk advies."
        settings={settings}
        formEyebrow="Bespreek je aanbouw"
        formTitle="Vertel waar je aan denkt."
      />
    </>
  );
}
