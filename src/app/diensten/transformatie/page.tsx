import type { Metadata } from "next";

import Benefits from "@/components/sections/Benefits";
import CtaSection from "@/components/sections/CtaSection";
import Faq from "@/components/sections/Faq";
import IntroStrip from "@/components/sections/IntroStrip";
import Process from "@/components/sections/Process";
import ProjectsGridTriple from "@/components/sections/ProjectsGridTriple";
import RecognitionCards from "@/components/sections/RecognitionCards";
import Split from "@/components/sections/Split";
import SubHero from "@/components/sections/SubHero";
import { settings } from "@/data/settings";
import { projects } from "@/data/mock/projects";

export const metadata: Metadata = {
  title: "Transformatie",
  description:
    "Bestaand vastgoed dat een nieuwe functie krijgt. Miza begeleidt transformaties van haalbaarheidsstudie tot oplevering, bouwbesluit- en NEN-conform.",
};

const voorWie = [
  {
    title: "Vastgoedontwikkelaars",
    description:
      "Voor ontwikkelaars met een transformatieproject in voorbereiding of uitvoering. Wij zijn de bouwkundige partij die het project van haalbaarheid tot oplevering kan dragen, inclusief afstemming met architect, constructeur en gemeente.",
  },
  {
    title: "Beleggers en eigenaar-investeerders",
    description:
      "Voor beleggers die hun bezit willen herpositioneren, bijvoorbeeld van leegstaand kantoor naar verhuurde appartementen. We rekenen vooraf transparant aan welke ingrepen nodig zijn en wat het verwachte rendement betekent.",
  },
  {
    title: "Vastgoedbeheerders met opdrachtgever",
    description:
      "Voor beheerders die namens hun opdrachtgever een transformatie aansturen. We rapporteren conform uw interne procedures en sluiten aan op uw bestaande projectmanagement.",
  },
];

const scope = [
  {
    number: "01",
    title: "Haalbaarheidsstudie",
    description:
      "Bouwkundige opname, beoordeling van constructieve randvoorwaarden en eerste inschatting van het bouwbesluit-traject.",
  },
  {
    number: "02",
    title: "Vergunningstraject",
    description:
      "Coördinatie van omgevingsvergunning, eventuele bestemmingsplan-procedure, en afstemming met de gemeente en welstand.",
  },
  {
    number: "03",
    title: "Constructie en casco",
    description:
      "Aanpassing van constructieve elementen, plaatsing van scheidingswanden, vloerconstructies en gevelingrepen.",
  },
  {
    number: "04",
    title: "Installaties",
    description:
      "Elektra, water, ventilatie, verwarming en eventueel data, ontworpen en uitgevoerd per woonunit of functie.",
  },
  {
    number: "05",
    title: "Brandscheiding en geluid",
    description:
      "Brandwerende scheidingen, akoestische isolatie tussen units, en alle bouwbesluit-vereisten voor verblijfsruimten.",
  },
  {
    number: "06",
    title: "Oplevering en dossier",
    description:
      "Eindinspectie, opleveringsdossier voor de gemeente, garantieverklaringen, en overdracht naar beheerder of huurder.",
  },
];

const steps = [
  {
    number: "01",
    title: "Verkenning",
    description:
      "Opname van het bestaande gebouw, beoordeling constructie en installaties, eerste richtgetal voor investering en doorlooptijd.",
  },
  {
    number: "02",
    title: "Voorbereiding",
    description:
      "Ontwerp definitief, bouwbesluit-toets, omgevingsvergunning aangevraagd. Begroting onderbouwd per scope-onderdeel.",
  },
  {
    number: "03",
    title: "Uitvoering",
    description:
      "Casco, installaties, afwerking. Wekelijkse projectoverleggen, maandelijkse voortgangsrapportages naar opdrachtgever.",
  },
  {
    number: "04",
    title: "Oplevering",
    description:
      "Inspectie samen, opleveringsdossier, garantieverklaringen schriftelijk vastgelegd, overdracht naar beheer.",
  },
];

const faqs = [
  {
    question: "Hoe verloopt het vergunningstraject bij een functiewijziging?",
    answer:
      "Een transformatie van kantoor naar wonen vergt vrijwel altijd een omgevingsvergunning voor bouw én een bestemmingsplan-procedure of buitenplanse afwijking. Wij coördineren beide trajecten en stemmen voorafgaand af met de gemeente om de slagingskans en doorlooptijd in te schatten. Reken op 4 tot 8 maanden voor het volledige vergunningstraject, afhankelijk van de gemeente en complexiteit.",
  },
  {
    question: "Welke bouwbesluit-vereisten gelden bij transformatie?",
    answer:
      "Bij functiewijziging naar wonen geldt het rechtens verkregen niveau aangevuld met bouwbesluit-eisen voor nieuwbouw op specifieke punten, zoals brandveiligheid, ventilatie en daglicht. Wij brengen vooraf in kaart welke ingrepen noodzakelijk zijn en welke optimalisaties verstandig zijn, zodat u een onderbouwd beeld heeft van de impact op investering en planning.",
  },
  {
    question: "Hoe lang duurt een transformatie gemiddeld?",
    answer:
      "Voor een transformatie van kantoor naar circa 8 appartementen rekenen we doorgaans op 6 tot 9 maanden uitvoering, voorafgegaan door circa 4 tot 8 maanden voorbereiding. De totale doorlooptijd ligt tussen 10 en 18 maanden, afhankelijk van vergunningstraject en complexiteit. Voor uw specifieke project geven we een onderbouwde planning na de haalbaarheidsstudie.",
  },
  {
    question: "Kan een transformatie gefaseerd worden uitgevoerd?",
    answer:
      "Ja. Bij grotere panden of mixed-use complexen werken we vaak in fasen, zodat een deel van het pand verhuurd kan blijven of in gebruik kan komen voordat het hele project gereed is. We stemmen de fasering vooraf af met huurders, beheer en gemeente, en leggen de logistiek schriftelijk vast.",
  },
  {
    question: "Welk dossier leveren jullie op aan het eind?",
    answer:
      "Bij oplevering ontvangt u een compleet projectdossier: opleveringsrapport, as-built tekeningen, installatietekeningen en certificaten, brandveiligheidsdossier, garantieverklaringen en de stukken voor de gemeente. Dit dossier is opgesteld zodat u het direct kunt overdragen aan beheer, verhuur of vastgoedeigenaar.",
  },
];

export default function TransformatiePage() {
  const related = projects
    .filter((p) => p.filterType === "transformatie" || p.audience === "zakelijk")
    .slice(0, 3);

  return (
    <>
      <SubHero
        breadcrumb={[
          { label: "Zakelijk", href: "/zakelijk" },
          { label: "Transformatie" },
        ]}
        title="Bestaand vastgoed dat een nieuwe functie krijgt."
        lead="Voor ontwikkelaars, beleggers en eigenaren die kantoorgebouwen, bedrijfspanden of mixed-use vastgoed willen ombouwen naar wonen of een andere bestemming. Miza begeleidt het volledige traject, van haalbaarheidsstudie tot oplevering van het complete dossier."
        audienceAccent="zakelijk"
        photo={{
          src: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=2000&q=85",
          alt: "Transformatie van een kantoorpand",
        }}
        ctas={[
          { label: "Plan een kennismaking →", href: "/contact", variant: "zakelijk-bright" },
          { label: "Bekijk voorbeelden", href: "#projecten", variant: "ghost" },
        ]}
      />

      <IntroStrip
        items={[
          { label: "Bouwbesluit en NEN-conform" },
          { label: "Compleet opleveringsdossier" },
          { label: "Vaste projectleider" },
          { label: "Periodieke voortgangsrapportages" },
        ]}
      />

      <Split
        eyebrow="Wat is een transformatie"
        title="Nieuw leven voor bestaande gebouwen."
        paragraphs={[
          "Bij een transformatie krijgt een bestaand gebouw een fundamenteel andere functie. Een kantoorpand wordt omgebouwd naar appartementen, een loods wordt mixed-use met wonen op de bovenverdiepingen, of een retailpand verandert naar een combinatie van werken en wonen. Vrijwel altijd betekent dit dat het gebouw bouwkundig, installatietechnisch en juridisch tegen het licht moet worden gehouden.",
          "Wij verzorgen de volledige bouwkundige uitvoering en coördinatie van het traject. Van het in kaart brengen van de constructieve randvoorwaarden, het optrekken van scheidingswanden voor woonunits, en het aanpassen van installaties tot brandscheidingen, geluidsisolatie en bouwbesluit-conforme afwerking.",
        ]}
        image={{
          src: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=1600&q=85",
          alt: "Getransformeerd vastgoed",
        }}
        imagePosition="left"
        variant="light"
      />

      <RecognitionCards
        headerEyebrow="Voor wie"
        headerTitle="Opdrachtgevers met portefeuilles die meebewegen."
        headerDescription="Transformaties vragen om een partij die het hele traject kan dragen, inclusief afstemming met gemeente, constructeur en verhuurder. Wij werken voornamelijk met de volgende opdrachtgevers."
        cards={voorWie}
        variant="zakelijk"
      />

      <Benefits
        headerEyebrow="Wat we regelen"
        headerTitle="Van haalbaarheid tot oplevering."
        headerDescription="Een transformatie raakt zes domeinen tegelijk. Wij coördineren en voeren uit, zodat u één aanspreekpunt heeft door het volledige traject."
        benefits={scope}
        accent="zakelijk"
      />

      <Process
        headerEyebrow="Onze aanpak"
        headerTitle={
          <>
            Gestructureerd,
            <br />
            per fase rapportage.
          </>
        }
        headerDescription="Een transformatie is geen lineair traject, maar wij maken het wel beheersbaar. Vier fasen, vaste mijlpalen, transparante voortgangsrapportages naar opdrachtgever en stakeholders."
        steps={steps}
        variant="dark"
      />

      <div id="projecten">
        <ProjectsGridTriple
          projects={related}
          headerEyebrow="Recent uitgevoerd"
          headerVariant="zakelijk"
          headerTitle={
            <>
              Transformaties die we
              <br />
              opgeleverd hebben.
            </>
          }
          cta={{ label: "Meer transformatieprojecten →", href: "/projecten?filter=zakelijk" }}
          background="snow"
        />
      </div>

      <Faq
        headerEyebrow="Vaak gestelde vragen"
        headerTitle={
          <>
            Praktische zaken
            <br />
            rond transformatie.
          </>
        }
        headerDescription="De vragen die het vaakst terugkomen tijdens kennismakingsgesprekken. Specifieke situaties bespreken we graag persoonlijk."
        items={faqs}
        variant="zakelijk"
      />

      <CtaSection
        eyebrow="Volgende stap"
        title={
          <>
            Een kennismaking
            <br />
            over uw project.
          </>
        }
        description="Heeft u een transformatieproject in voorbereiding of overweegt u een herontwikkeling? Een eerste kennismaking duurt doorgaans drie kwartier en is vrijblijvend. We bespreken het pand, uw doelstellingen, en geven u een eerste inschatting van investering, doorlooptijd en risico."
        settings={settings}
        formEyebrow="Kennismakingsverzoek"
        formTitle="Vertel ons over de opdracht."
      />
    </>
  );
}
