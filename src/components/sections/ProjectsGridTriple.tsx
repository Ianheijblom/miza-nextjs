import Link from "next/link";

import ProjectCard from "@/components/ui/ProjectCard";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import type { Project } from "@/types/cms";

interface ProjectsGridTripleProps {
  projects: Project[]; // 3 verwacht
  headerEyebrow?: string;
  headerTitle?: React.ReactNode;
  headerVariant?: "default" | "particulier" | "zakelijk";
  cta?: { label: string; href: string };
  background?: "paper" | "snow";
}

/**
 * 3-koloms project-grid ("Vergelijkbaar werk").
 * Bron: project-detail.html .projects-grid-3.
 */
export default function ProjectsGridTriple({
  projects,
  headerEyebrow,
  headerTitle,
  headerVariant = "default",
  cta,
  background = "paper",
}: ProjectsGridTripleProps) {
  return (
    <section
      className={background === "snow" ? "bg-snow py-24 md:py-32" : "bg-paper py-24 md:py-32"}
    >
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
                className="inline-flex items-center gap-2 border-b border-black pb-1 text-sm font-medium text-black transition-all hover:gap-3"
              >
                {cta.label}
              </Link>
            )}
          </div>
        )}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p._id} project={p} size="tile" />
          ))}
        </div>
      </Container>
    </section>
  );
}
