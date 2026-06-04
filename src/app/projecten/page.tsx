import type { Metadata } from "next";
import { Suspense } from "react";

import ProjectsFilter from "@/components/sections/ProjectsFilter";
import SubHero from "@/components/sections/SubHero";
import Container from "@/components/ui/Container";
import { projects } from "@/data/mock/projects";

export const metadata: Metadata = {
  title: "Projecten",
  description:
    "Een selectie van opgeleverd werk van Miza Group. Particuliere verbouwingen en zakelijke transformaties, gestructureerd en transparant uitgevoerd.",
};

export default function ProjectenPage() {
  return (
    <>
      <SubHero
        eyebrow="Recent opgeleverd werk"
        title="Projecten van Miza Group."
        lead="Een selectie van het werk dat we de afgelopen jaren hebben opgeleverd. Particuliere verbouwingen en zakelijke transformaties, allemaal vanuit dezelfde aanpak: gestructureerd, transparant, met aandacht voor vakmanschap en afwerking."
      />
      <section className="bg-snow py-24 md:py-32">
        <Container>
          <Suspense fallback={null}>
            <ProjectsFilter projects={projects} />
          </Suspense>
        </Container>
      </section>
    </>
  );
}
