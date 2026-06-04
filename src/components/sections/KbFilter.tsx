"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";

import KbCard from "@/components/ui/KbCard";
import { cn } from "@/lib/utils/cn";
import type { KbArticle } from "@/types/cms";

interface KbFilterProps {
  articles: KbArticle[];
}

/**
 * Kennisbank-overzicht met doelgroep-filter. Bron: kennisbank.html .filter-bar.
 */
export default function KbFilter({ articles }: KbFilterProps) {
  const params = useSearchParams();
  const initial = params.get("filter");
  const [audience, setAudience] = useState<string>(
    initial === "particulier" || initial === "zakelijk" ? initial : "all",
  );

  const visible = articles.filter(
    (a) => audience === "all" || a.audience === audience,
  );

  return (
    <>
      <div className="mb-10 flex flex-col gap-3.5 border-b border-line pb-7">
        <div className="flex flex-wrap items-center gap-4">
          <span className="min-w-0 basis-full text-[11px] font-medium uppercase tracking-[0.18em] text-steel md:min-w-[90px] md:basis-auto">
            Doelgroep
          </span>
          <div className="flex flex-wrap gap-2">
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
          </div>
          <span className="text-[13px] tabular-nums text-steel md:ml-auto">
            {visible.length} {visible.length === 1 ? "artikel" : "artikelen"}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((a) => (
          <KbCard key={a._id} article={a} />
        ))}
      </div>
    </>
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
