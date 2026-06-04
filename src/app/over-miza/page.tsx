import type { Metadata } from "next";
import Image from "next/image";

import CtaSection from "@/components/sections/CtaSection";
import DetailStrip from "@/components/sections/DetailStrip";
import Process from "@/components/sections/Process";
import Split from "@/components/sections/Split";
import Stats from "@/components/sections/Stats";
import SubHero from "@/components/sections/SubHero";
import SectionHeader from "@/components/ui/SectionHeader";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import { settings } from "@/data/settings";

export const metadata: Metadata = {
  title: "Over Miza",
  description:
    "Miza Group: opgericht in 2014, gevestigd in Rotterdam. Een vast team voor particuliere verbouwingen en zakelijke transformaties in de hele Randstad.",
};

const values = [
  {
    number: "01",
    title: "Vakmanschap",
    description:
      "Het werk wordt uitgevoerd door vaste mensen met bouwkundige opleiding en ervaring. Geen wisselend onderaanneemcircus dat per week verandert.",
  },
  {
    number: "02",
    title: "Structuur",
    description:
      "Elke fase heeft een eigenaar, elke afspraak een datum, elke wijziging een schriftelijke bevestiging. Het lijkt formeel, maar het voorkomt 90 procent van de problemen.",
  },
  {
    number: "03",
    title: "Communicatie",
    description:
      "Eén vaste contactpersoon per project, wekelijkse updates over voortgang, en eerlijk zijn als iets tegenvalt. Beter een lastig gesprek vooraf dan een verrassing achteraf.",
  },
  {
    number: "04",
    title: "Garantie",
    description:
      "Op casco minimaal vijf jaar, op installaties twee jaar, op specifieke producten volgens fabrikant. Schriftelijk vastgelegd in het opleveringsdossier.",
  },
];

const detailItems = [
  { image: "https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=1200&q=85", caption: "Op de bouwplaats" },
  { image: "https://images.unsplash.com/photo-1503594655686-23c47cdb3b91?w=1000&q=85", caption: "Vakmanschap" },
  { image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1000&q=85", caption: "Detail" },
  { image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&q=85", caption: "Oplevering" },
];

const team = [
  { name: "Joris van Donk", role: "Algemeen directeur en mede-oprichter", photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=85" },
  { name: "Sander Brouwer", role: "Operationeel directeur en mede-oprichter", photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&q=85" },
  { name: "Eva de Wit", role: "Projectleider particulier", photo: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&q=85" },
  { name: "Marc de Vries", role: "Projectleider zakelijk", photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=85" },
  { name: "Lisette Janssen", role: "Werkvoorbereider en calculator", photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&q=85" },
  { name: "Bart Hendriks", role: "Hoofduitvoerder", photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=85" },
  { name: "Anna van Riel", role: "Office manager en contactpersoon", photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=85" },
  { name: "Tom Bakker", role: "Uitvoerder zakelijk", photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=85" },
];

const certs = [
  { name: "VCA*", note: "Veiligheid en gezondheid op de bouwplaats, jaarlijks extern geaudit." },
  { name: "BouwGarant", note: "Aanvullende garantie en geschillenregeling op particuliere projecten." },
  { name: "Bouwend Nederland", note: "Brancheaansluiting met aanvullende kwaliteitsverplichtingen." },
  { name: "CO2-prestatieladder", note: "Niveau 3, gericht op duurzaam materiaalgebruik en logistiek." },
];

export default function OverMizaPage() {
  return (
    <>
      <SubHero
        eyebrow="Over Miza Group"
        title="Een aannemer die je naast je hebt staan."
        lead="Miza Group is opgericht in 2014 vanuit één overtuiging: bouwen moet voor opdrachtgevers helder en voorspelbaar voelen. Vandaag werken we vanuit Rotterdam aan particuliere verbouwingen en zakelijke transformaties in de hele Randstad, met dezelfde aanpak die we vanaf het begin hebben aangehouden."
      />

      <section className="bg-snow py-24 md:py-32">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <div>
              <Eyebrow className="mb-4">Ons verhaal</Eyebrow>
              <h2 className="text-4xl font-medium leading-[1.1] tracking-tight md:text-5xl">
                Van een bouwplaats in Capelle naar projecten in de hele Randstad.
              </h2>
            </div>
            <div className="space-y-5 text-[17px] leading-[1.65] text-steel">
              <p>Miza Group is in 2014 opgericht door twee bouwkundigen die elkaar tegenkwamen op een renovatieproject in Capelle aan den IJssel. Allebei kwamen uit de uitvoering, allebei hadden ze gezien hoe vaak projecten technisch goed liepen maar communicatief misliepen. Het idee voor Miza ontstond eigenlijk al op de eerste week samen: een aannemer beginnen die het werk goed doet én de opdrachtgever steeds in het verhaal houdt.</p>
              <p>Twaalf jaar later werken we vanuit Rotterdam met een vast team aan zowel particuliere woningverbouwingen als zakelijke trajecten voor VvE&apos;s, vastgoedbeheerders en beleggers. We groeiden organisch: van het eerste team van drie naar de huidige groep van veertien mensen, en van een vrachtwagen op de bouwplaats naar een werkomgeving waarin we projecten van honderdduizend tot een paar miljoen euro begeleiden.</p>
              <p>Wat in al die jaren niet veranderde is de aanpak. Vaste contactpersonen, heldere planningen, transparante rapportages, en een serieuze garantie op alles wat we opleveren. Niet omdat het verkooppraat is, maar omdat het in de dagelijkse praktijk gewoon werkt voor onze opdrachtgevers en voor onszelf.</p>
            </div>
          </div>
        </Container>
      </section>

      <Process
        headerEyebrow="Waar we naar werken"
        headerTitle="Vier dingen die we niet inleveren."
        headerDescription="Hoe groot of klein een project ook is, deze vier uitgangspunten gelden voor elk werk dat we aannemen. Geen marketingclaims, maar concrete dingen waar je ons als opdrachtgever op mag aanspreken."
        steps={values}
        variant="light"
      />

      <DetailStrip items={detailItems} />

      <section className="bg-snow py-24 md:py-32">
        <Container>
          <SectionHeader
            eyebrow="Het team"
            title={
              <>
                Vaste gezichten,
                <br />
                over het hele traject.
              </>
            }
            description="Wie aan jouw project werkt is wie aan jouw project blijft werken. Hieronder de mensen die je tijdens een traject het meest tegen zal komen."
            className="mb-12 lg:mb-16"
          />
          <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
            {team.map((member) => (
              <div key={member.name}>
                <div className="relative mb-4 aspect-[3/4] overflow-hidden rounded-xl bg-paper-deep">
                  <Image
                    src={member.photo}
                    alt={member.name}
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="text-[15px] font-medium">{member.name}</div>
                <div className="text-[13px] text-steel">{member.role}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Split
        eyebrow="Op de bouwplaats"
        title={
          <>
            Geen wisselende mannen,
            <br />
            geen ad-hoc oplossingen.
          </>
        }
        paragraphs={[
          "Onze uitvoerders en vakmensen zijn vrijwel allemaal in vaste dienst. Dat is ongebruikelijk in de bouw, maar het is bewust een keuze. Wij geloven dat een team dat al jaren samenwerkt sneller schakelt, beter communiceert, en minder fouten maakt dan een steeds wisselende ploeg.",
          "Onderaanneming gebruiken we voor specifieke specialismen, zoals installatietechniek of geveltechniek. Maar de kernploeg op je project bestaat altijd uit onze eigen mensen. Datzelfde geldt voor de projectleider: dezelfde persoon van eerste gesprek tot oplevering. Daarom kunnen we voortgang en kwaliteit beter borgen.",
        ]}
        cta={{ label: "Plan een gesprek →", href: "/contact" }}
        image={{
          src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=85",
          alt: "Het team op de bouwplaats",
        }}
        imagePosition="right"
        variant="dark"
      />

      <section className="bg-paper py-24 md:py-32">
        <Container>
          <SectionHeader
            eyebrow="Aansluitingen en certificering"
            title="Aangesloten waar het ertoe doet."
            description="Certificering klinkt als formaliteit, maar in de praktijk betekent het concreet iets voor jou als opdrachtgever: aanvullende garantie, externe controle op kwaliteit en veiligheid, en aansprakelijkheid die geregeld is."
            className="mb-12 lg:mb-16"
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {certs.map((cert) => (
              <div key={cert.name} className="rounded-xl border border-line bg-snow p-7">
                <div className="mb-3 text-xl font-medium tracking-[-0.015em]">
                  {cert.name}
                </div>
                <div className="text-sm leading-relaxed text-steel">
                  {cert.note}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Stats
        items={[
          { value: 12, suffix: "+", label: "Jaar in renovatie en onderhoud" },
          { value: 250, suffix: "+", label: "Projecten opgeleverd" },
          { value: 14, label: "Mensen in vaste dienst" },
          { value: 9.2, decimals: 1, label: "Gemiddelde klantbeoordeling" },
        ]}
      />

      <CtaSection
        eyebrow="Kennismaken"
        title={
          <>
            Eerst kennismaken,
            <br />
            dan pas tekenen.
          </>
        }
        description="De beste manier om te zien of we bij elkaar passen is een eerste gesprek. Bij jou thuis, of bij ons op kantoor in Rotterdam. We hebben dan geen pakket of voorgedrukte presentatie, maar luisteren naar je situatie en geven een eerlijke richting voor wat haalbaar is."
        settings={settings}
        formEyebrow="Plan een kennismaking"
        formTitle="Vertel iets over je project."
      />
    </>
  );
}
