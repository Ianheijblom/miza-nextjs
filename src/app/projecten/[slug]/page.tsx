import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import BeforeAfter from "@/components/sections/BeforeAfter";
import CtaSection from "@/components/sections/CtaSection";
import ProjectHero from "@/components/sections/ProjectHero";
import ProjectsGridTriple from "@/components/sections/ProjectsGridTriple";
import PullQuote from "@/components/sections/PullQuote";
import SectionHeader from "@/components/ui/SectionHeader";
import Container from "@/components/ui/Container";
import { settings } from "@/data/settings";
import { getProjectBySlug, projects } from "@/data/mock/projects";

interface Params {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return { title: project.title, description: project.excerpt };
}

export default async function ProjectDetailPage({ params }: Params) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const accent = project.audience === "particulier" ? "particulier" : "zakelijk";
  const related = projects
    .filter((p) => p.audience === project.audience && p.slug !== project.slug)
    .slice(0, 3);

  return (
    <>
      <ProjectHero
        breadcrumb={[
          { label: "Projecten", href: "/projecten" },
          {
            label: project.audience === "particulier" ? "Particulier" : "Zakelijk",
            href: `/projecten?filter=${project.audience}`,
          },
          { label: project.city },
        ]}
        metaTag={{
          audience: project.audience,
          type: project.type,
          year: project.year,
        }}
        title={project.title}
        heroImage={project.heroImage}
      />

      <section className="bg-snow py-24 md:py-32">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_320px] lg:gap-20">
            <div>
              {project.blocks.map((block, i) => (
                <div key={block.number} className="mb-14 last:mb-0">
                  <div className="mb-3.5 text-[13px] font-medium tracking-[0.18em] text-steel">
                    {block.number}
                  </div>
                  <h2 className="mb-4 text-[28px] font-medium tracking-[-0.015em] text-black">
                    {block.title}
                  </h2>
                  {block.paragraphs.map((p, j) => (
                    <p
                      key={j}
                      className="mb-4 max-w-[680px] text-[17px] leading-[1.65] text-graphite"
                    >
                      {p}
                    </p>
                  ))}

                  {/* Voor/na-slider tonen na het tweede blok, indien aanwezig */}
                  {i === 1 && project.beforeAfter && (
                    <BeforeAfter
                      beforeImage={project.beforeAfter.beforeImage.src}
                      beforeAlt={project.beforeAfter.beforeImage.alt}
                      afterImage={project.beforeAfter.afterImage.src}
                      afterAlt={project.beforeAfter.afterImage.alt}
                      caption={project.beforeAfter.caption}
                    />
                  )}
                </div>
              ))}
            </div>

            <aside className="rounded-2xl border border-line bg-snow p-8 lg:sticky lg:top-[100px]">
              <h4 className="mb-6 text-xs font-medium uppercase tracking-[0.18em] text-steel">
                Projectfeiten
              </h4>
              {project.facts.map((fact, i) => (
                <div
                  key={fact.label}
                  className={i === 0 ? "py-3.5 pt-0" : "border-t border-line py-3.5"}
                >
                  <div className="mb-1 text-xs tracking-[0.05em] text-steel">
                    {fact.label}
                  </div>
                  <div className="text-[15px] font-medium text-black">
                    {fact.value}
                  </div>
                </div>
              ))}
              {project.relatedServiceSlug && (
                <Link
                  href={`/diensten/${project.relatedServiceSlug}`}
                  className="mt-7 flex w-full items-center justify-center rounded-md bg-accent-yellow px-5 py-[11px] text-sm font-medium text-paper transition-colors hover:bg-accent-yellow-deep"
                >
                  Meer over {project.type.toLowerCase()} →
                </Link>
              )}
            </aside>
          </div>
        </Container>
      </section>

      {project.gallery.length > 0 && (
        <section className="bg-paper py-24 md:py-32">
          <Container>
            <SectionHeader
              eyebrow="In beeld"
              title={`${project.type}, van detail tot geheel.`}
              variant={accent}
              className="mb-10"
            />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {project.gallery.map((img, i) => (
                <div
                  key={i}
                  className="relative h-[280px] overflow-hidden rounded-xl"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {project.testimonial && (
        <PullQuote
          quote={project.testimonial.quote}
          authorName={project.testimonial.authorName}
          authorRole="opdrachtgever"
        />
      )}

      {related.length > 0 && (
        <ProjectsGridTriple
          projects={related}
          headerEyebrow="Vergelijkbaar werk"
          headerVariant={accent}
          headerTitle={
            project.audience === "particulier" ? (
              <>
                Andere particuliere
                <br />
                verbouwingen.
              </>
            ) : (
              <>
                Ander zakelijk
                <br />
                vastgoedwerk.
              </>
            )
          }
          cta={{
            label: `Alle ${project.audience} projecten →`,
            href: `/projecten?filter=${project.audience}`,
          }}
        />
      )}

      <CtaSection
        eyebrow="Contact"
        title={
          <>
            Bespreek je project
            <br />
            met ons team.
          </>
        }
        description="Een goed gesprek geeft direct duidelijkheid over wat haalbaar is, wat het kost en hoe we het zouden aanpakken."
        settings={settings}
      />
    </>
  );
}
