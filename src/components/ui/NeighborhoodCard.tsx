import Link from "next/link";

import { cn } from "@/lib/utils/cn";

interface NeighborhoodCardProps {
  name: string;
  note: string;
  href?: string;
}

/**
 * Wijk-/stadkaartje. Bron: aannemer-rotterdam.html .neighborhood.
 * Wordt een link wanneer href is opgegeven (lijst "andere steden").
 */
export default function NeighborhoodCard({
  name,
  note,
  href,
}: NeighborhoodCardProps) {
  const className = cn(
    "block rounded-[10px] border border-line bg-snow px-6 py-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-yellow",
  );
  const inner = (
    <>
      <div className="mb-1 font-semibold text-black">{name}</div>
      <div className="text-[13px] text-steel">{note}</div>
    </>
  );

  return href ? (
    <Link href={href} className={className}>
      {inner}
    </Link>
  ) : (
    <div className={className}>{inner}</div>
  );
}
