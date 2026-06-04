import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils/cn";
import type { Project } from "@/types/cms";

interface ProjectCardProps {
  project: Project;
  size: "large" | "medium" | "small" | "tile";
}

const heights: Record<ProjectCardProps["size"], string> = {
  large: "h-[440px]",
  medium: "h-[440px]",
  small: "h-[280px]",
  tile: "h-[340px]",
};

const titleSizes: Record<ProjectCardProps["size"], string> = {
  large: "text-2xl",
  medium: "text-2xl",
  small: "text-[17px]",
  tile: "text-[19px]",
};

/**
 * Projectkaart met achtergrondbeeld, gradient-overlay en meta-regel.
 * Bron: index.html .project-card + styles.css .project-card.
 */
export default function ProjectCard({ project, size }: ProjectCardProps) {
  const isSmall = size === "small";
  return (
    <Link
      href={`/projecten/${project.slug}`}
      className={cn(
        "group relative block overflow-hidden rounded-xl transition-transform duration-[400ms] hover:scale-[1.005]",
        heights[size],
      )}
    >
      <Image
        src={project.heroImage.src}
        alt={project.heroImage.alt}
        fill
        sizes={size === "large" ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 1024px) 100vw, 33vw"}
        className="object-cover"
      />
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent from-40% to-black/[0.92]" />
      <div
        className={cn(
          "absolute z-[2] text-paper",
          isSmall ? "bottom-5 left-5 right-5" : "bottom-7 left-7 right-7",
        )}
      >
        <div className="mb-2.5 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-hairline">
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              project.audience === "particulier"
                ? "bg-accent-yellow"
                : "bg-accent-graphite",
            )}
          />
          {project.audience === "particulier" ? "Particulier" : "Zakelijk"} ·{" "}
          {project.type}
        </div>
        <div
          className={cn(
            "font-medium leading-[1.2] tracking-[-0.015em]",
            titleSizes[size],
          )}
        >
          {project.title}
        </div>
      </div>
    </Link>
  );
}
