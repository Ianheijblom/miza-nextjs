import Link from "next/link";

import ProjectCard from "@/components/ui/ProjectCard";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import type { Project } from "@/types/cms";

interface ProjectsGridFeatureProps {
  projects: Project[]; // 5 verwacht: 1 large + 1 medium + 3 small
  cta?: { label: string; href: string };
  headerEyebrow?: string;
  headerTitle?: React.ReactNode;
  headerVariant?: "default" | "particulier" | "zakelijk";
}

/**
 * Featured project-layout: 1 grote + 1 medium (2fr/1fr), daaronder 3 kleine.
 * Bron: index.html projects-sectie + styles.css .projects-grid-1/2.
 */
export default function ProjectsGridFeature({
  projects,
  cta,
  headerEyebrow,
  headerTitle,
  headerVariant = "default",
}: ProjectsGridFeatureProps) {
  const [large, medium, ...rest] = projects;
  const small = rest.slice(0, 3);

  return (
    <section className="bg-snow py-24 md:py-32">
      <Container>
        {(headerEyebrow || headerTitle || cta) && (
          <div className="mb-12 flex flex-wrap items-end justify-between gap-8">
            <div className="max-w-[520px]">
              {headerEyebrow && (
                <Eyebrow variant={headerVariant} className="mb-4">
                  {headerEyebrow}
                </Eyebrow>
              )}
              {headerTitle && (
                <h2 className="text-4xl font-medium leading-[1.1] tracking-tight md:text-5xl">
                  {headerTitle}
                </h2>
              )}
            </div>
            {cta && (
              <Link
                href={cta.href}
                className="group inline-flex items-center gap-2 border-b border-black pb-1 text-sm font-medium text-black transition-all hover:gap-3"
              >
                {cta.label}
              </Link>
            )}
          </div>
        )}

        <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[2fr_1fr]">
          {large && <ProjectCard project={large} size="large" />}
          {medium && <ProjectCard project={medium} size="medium" />}
        </div>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {small.map((p) => (
            <ProjectCard key={p._id} project={p} size="small" />
          ))}
        </div>
      </Container>
    </section>
  );
}
