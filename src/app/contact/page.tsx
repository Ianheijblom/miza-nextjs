import type { Metadata } from "next";

import ContactForm from "@/components/sections/ContactForm";
import SubHero from "@/components/sections/SubHero";
import SectionHeader from "@/components/ui/SectionHeader";
import Container from "@/components/ui/Container";
import { settings } from "@/data/settings";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Bel, mail of stuur een aanvraag. Miza Group reageert binnen één werkdag. Een eerste gesprek is altijd vrijblijvend.",
};

const contactBlocks = [
  {
    heading: "Bel direct",
    main: (
      <a href={`tel:${settings.phoneRaw}`} className="font-medium">
        {settings.phone}
      </a>
    ),
    sub: "Maandag tot vrijdag, 8.00 tot 17.30 uur. Buiten kantooruren voor calamiteiten: 06 12 34 56 78",
  },
  {
    heading: "E-mail",
    main: (
      <a href={`mailto:${settings.email}`} className="font-medium">
        {settings.email}
      </a>
    ),
    sub: "Voor zakelijke aanvragen: zakelijk@mizagroup.nl",
  },
  {
    heading: "Vestiging",
    main: (
      <>
        Bouwhuis Capelle
        <br />
        Industrieweg 42
        <br />
        2906 AZ Capelle aan den IJssel
      </>
    ),
    sub: "Bezoek op afspraak. Onze projectleiders zijn doorgaans op locatie bij projecten.",
  },
  {
    heading: "KvK en BTW",
    main: (
      <>
        KvK {settings.kvk}
        <br />
        BTW NL001234567B01
      </>
    ),
  },
];

export default function ContactPage() {
  return (
    <>
      <SubHero
        eyebrow="Contact"
        title="Een gesprek begint hier."
        lead="Bel ons direct, mail je vraag, of vul het formulier hieronder in. We reageren binnen één werkdag, en een eerste gesprek is altijd vrijblijvend en zonder verplichtingen."
      />

      <section className="bg-snow py-24 md:py-32">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeader eyebrow="Bereikbaar" title="Hoe je ons bereikt." className="mb-10" />
              <div className="space-y-8">
                {contactBlocks.map((block) => (
                  <div key={block.heading}>
                    <h4 className="mb-2 text-xs font-medium uppercase tracking-[0.18em] text-steel">
                      {block.heading}
                    </h4>
                    <p className="text-[17px] text-black">{block.main}</p>
                    {block.sub && (
                      <div className="mt-2 text-sm leading-[1.55] text-steel">
                        {block.sub}
                      </div>
                    )}
                  </div>
                ))}

                <div className="rounded-xl border border-line bg-snow p-6">
                  <h4 className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-steel">
                    Werkgebied
                  </h4>
                  <p className="text-sm leading-[1.55] text-steel">
                    We werken in de hele Randstad en de directe omgeving daarvan,
                    ruwweg van Rotterdam tot Apeldoorn. Buiten dit gebied bekijken
                    we in overleg of een project haalbaar is.
                  </p>
                </div>
              </div>
            </div>

            <ContactForm
              eyebrow="Stuur een aanvraag"
              title="Vertel ons over je project."
              variant="light"
              fields={["naam", "telefoon", "email", "plaats", "projectType", "bericht"]}
            />
          </div>
        </Container>
      </section>
    </>
  );
}
