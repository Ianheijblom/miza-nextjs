import Link from "next/link";

import CtaSection from "@/components/sections/CtaSection";
import DualAudience from "@/components/sections/DualAudience";
import Hero from "@/components/sections/Hero";
import IntroStrip from "@/components/sections/IntroStrip";
import KbGrid from "@/components/sections/KbGrid";
import Marquee from "@/components/sections/Marquee";
import Process from "@/components/sections/Process";
import ProjectsGridFeature from "@/components/sections/ProjectsGridFeature";
import SmFeed from "@/components/sections/SmFeed";
import Stats from "@/components/sections/Stats";
import TestimonialCarousel from "@/components/sections/TestimonialCarousel";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import { settings } from "@/data/settings";
import { homeContent } from "@/data/mock/home";
import { kbArticles } from "@/data/mock/kbArticles";
import { projects } from "@/data/mock/projects";
import { testimonials } from "@/data/mock/testimonials";

export default function Home() {
  const c = homeContent;
  return (
    <>
      <Hero
        eyebrow={c.hero.eyebrow}
        title={[...c.hero.title]}
        lead={c.hero.lead}
        primaryCta={c.hero.primaryCta}
        secondaryCta={c.hero.secondaryCta}
        meta={[...c.hero.meta]}
      />

      <IntroStrip items={[...c.introItems]} />

      <Marquee eyebrow={c.marquee.eyebrow} items={[...c.marquee.items]} />

      <DualAudience
        eyebrow={c.dualAudience.eyebrow}
        title={c.dualAudience.title}
        description={c.dualAudience.description}
        particulier={c.dualAudience.particulier}
        zakelijk={c.dualAudience.zakelijk}
      />

      <Stats items={[...c.stats]} />

      <ProjectsGridFeature
        projects={projects.slice(0, 5)}
        headerEyebrow="Recent werk"
        headerTitle={
          <>
            Vakmanschap,
            <br />
            zichtbaar gemaakt.
          </>
        }
        cta={{ label: "Alle projecten bekijken →", href: "/projecten" }}
      />

      <Process
        headerEyebrow={c.process.eyebrow}
        headerTitle={
          <>
            {c.process.title[0]}
            <br />
            {c.process.title[1]}
          </>
        }
        headerDescription={c.process.description}
        steps={[...c.process.steps]}
        variant="dark"
      />

      <TestimonialCarousel
        headerEyebrow="Wat opdrachtgevers zeggen"
        headerTitle={
          <>
            Werk dat zich bewijst
            <br />
            in de praktijk.
          </>
        }
        testimonials={testimonials}
      />

      <SmFeed
        handle={c.smFeed.handle}
        posts={[...c.smFeed.posts]}
        placeholderNote={c.smFeed.placeholderNote}
      />

      {/* Kennisbank-teaser */}
      <section className="bg-snow py-24 md:py-32">
        <Container>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-8">
            <div className="max-w-[520px]">
              <Eyebrow className="mb-4">Kennisbank</Eyebrow>
              <h2 className="text-4xl font-medium leading-[1.1] tracking-tight md:text-5xl">
                Begrijp je project
                <br />
                voordat je begint.
              </h2>
            </div>
            <Link
              href="/kennisbank"
              className="inline-flex items-center gap-2 border-b border-black pb-1 text-sm font-medium text-black transition-all hover:gap-3"
            >
              Alle artikelen →
            </Link>
          </div>
          <KbGrid articles={kbArticles.slice(0, 3)} />
        </Container>
      </section>

      <CtaSection
        eyebrow={c.cta.eyebrow}
        title={
          <>
            {c.cta.title[0]}
            <br />
            {c.cta.title[1]}
          </>
        }
        description={c.cta.description}
        settings={settings}
      />
    </>
  );
}
