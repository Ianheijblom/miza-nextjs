"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";

import { cn } from "@/lib/utils/cn";
import type { Project } from "@/types/cms";

interface ProjectsFilterProps {
  projects: Project[];
}

const TYPE_LABELS: Record<string, string> = {
  aanbouw: "Aanbouw",
  dakopbouw: "Dakopbouw",
  dakkapel: "Dakkapel",
  renovatie: "Renovatie",
  kelderbouw: "Kelderbouw",
  transformatie: "Transformatie",
  splitsing: "Splitsing",
  commercieel: "Commercieel",
  mjop: "Onderhoud",
};

const TYPE_ORDER = Object.keys(TYPE_LABELS);

/**
 * Projectenoverzicht met multi-group AND-filter (doelgroep + type).
 * Bron: projecten.html .filter-bar + scripts.js filter-logica.
 * Ondersteunt URL-param ?filter=particulier|zakelijk|<type>.
 */
export default function ProjectsFilter({ projects }: ProjectsFilterProps) {
  const params = useSearchParams();
  const initialFilter = params.get("filter") ?? "";
  const initialType = params.get("type") ?? "";

  const typesPresent = useMemo(
    () =>
      TYPE_ORDER.filter((t) => projects.some((p) => p.filterType === t)),
    [projects],
  );

  const audienceFromUrl =
    initialFilter === "particulier" || initialFilter === "zakelijk"
      ? initialFilter
      : "all";
  const typeFromUrl =
    initialType ||
    (typesPresent.includes(initialFilter) ? initialFilter : "all");

  const [audience, setAudience] = useState<string>(audienceFromUrl);
  const [type, setType] = useState<string>(typeFromUrl || "all");

  const visible = projects.filter(
    (p) =>
      (audience === "all" || p.filterCategory === audience) &&
      (type === "all" || p.filterType === type),
  );

  return (
    <>
      <div className="mb-10 flex flex-col gap-3.5 border-b border-line pb-7">
        <FilterRow label="Doelgroep" count={`${visible.length} ${visible.length === 1 ? "project" : "projecten"}`}>
          <FilterButton active={audience === "all"} onClick={() => setAudience("all")}>
            Alle
          </FilterButton>
          <FilterButton
            active={audience === "particulier"}
            accent="particulier"
            onClick={() => setAudience("particulier")}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent-yellow" /> Particulier
          </FilterButton>
          <FilterButton
            active={audience === "zakelijk"}
            accent="zakelijk"
            onClick={() => setAudience("zakelijk")}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent-graphite" /> Zakelijk
          </FilterButton>
        </FilterRow>

        <FilterRow label="Type">
          <FilterButton active={type === "all"} onClick={() => setType("all")}>
            Alle types
          </FilterButton>
          {typesPresent.map((t) => (
            <FilterButton key={t} active={type === t} onClick={() => setType(t)}>
              {TYPE_LABELS[t]}
            </FilterButton>
          ))}
        </FilterRow>
      </div>

      {visible.length === 0 ? (
        <p className="py-12 text-center text-steel">
          Geen projecten gevonden voor deze combinatie.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {visible.map((p) => (
            <Link
              key={p._id}
              href={`/projecten/${p.slug}`}
              className="group relative block h-[340px] overflow-hidden rounded-xl transition-transform duration-[400ms] hover:scale-[1.005]"
            >
              <Image
                src={p.heroImage.src}
                alt={p.heroImage.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent from-40% to-black/[0.92]" />
              <div className="absolute inset-x-7 bottom-7 z-[2] text-paper">
                <div className="mb-2.5 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-hairline">
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      p.audience === "particulier"
                        ? "bg-accent-yellow"
                        : "bg-accent-graphite",
                    )}
                  />
                  {p.audience === "particulier" ? "Particulier" : "Zakelijk"} ·{" "}
                  {p.type}
                </div>
                <div className="text-[19px] font-medium leading-[1.2] tracking-[-0.015em]">
                  {p.title}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}

function FilterRow({
  label,
  count,
  children,
}: {
  label: string;
  count?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <span className="min-w-0 basis-full text-[11px] font-medium uppercase tracking-[0.18em] text-steel md:min-w-[90px] md:basis-auto">
        {label}
      </span>
      <div className="flex flex-wrap gap-2">{children}</div>
      {count && (
        <span className="text-[13px] tabular-nums text-steel md:ml-auto">
          {count}
        </span>
      )}
    </div>
  );
}

function FilterButton({
  active,
  accent,
  onClick,
  children,
}: {
  active: boolean;
  accent?: "particulier" | "zakelijk";
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-4 py-[9px] text-[13px] font-medium transition-all",
        active
          ? accent === "particulier"
            ? "border-accent-yellow bg-accent-yellow text-paper"
            : accent === "zakelijk"
              ? "border-accent-graphite bg-accent-graphite text-paper"
              : "border-black bg-black text-paper"
          : "border-line-strong bg-snow text-black hover:border-black",
      )}
    >
      {children}
    </button>
  );
}
