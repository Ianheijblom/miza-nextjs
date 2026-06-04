import type { Metadata } from "next";
import { Suspense } from "react";

import CtaSection from "@/components/sections/CtaSection";
import KbFilter from "@/components/sections/KbFilter";
import SubHero from "@/components/sections/SubHero";
import Container from "@/components/ui/Container";
import { settings } from "@/data/settings";
import { kbArticles } from "@/data/mock/kbArticles";

export const metadata: Metadata = {
  title: "Kennisbank",
  description:
    "Praktische artikelen over verbouwen, transformeren en onderhouden. Met realistische cijfers en concrete adviezen voor particulier en zakelijk.",
};

export default function KennisbankPage() {
  return (
    <>
      <SubHero
        eyebrow="Kennis en achtergrond"
        title="Begrijp je project, voordat je begint."
        lead="Praktische artikelen over verbouwen, transformeren en onderhouden. Geschreven door onze projectleiders, met realistische cijfers en concrete adviezen voor zowel particuliere woningeigenaren als zakelijke opdrachtgevers."
      />
      <section className="bg-snow py-24 md:py-32">
        <Container>
          <Suspense fallback={null}>
            <KbFilter articles={kbArticles} />
          </Suspense>
        </Container>
      </section>
      <CtaSection
        eyebrow="Mis je een onderwerp?"
        title={
          <>
            Specifieke vraag
            <br />
            over je project?
          </>
        }
        description="Staat je vraag niet in de kennisbank? Stel hem direct. We denken graag mee, ook als je nog niet zeker weet of je gaat verbouwen."
        settings={settings}
        formEyebrow="Stel een vraag"
        formTitle="Stel je vraag."
      />
    </>
  );
}
