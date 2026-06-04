import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils/cn";
import type { KbArticle } from "@/types/cms";

interface KbCardProps {
  article: KbArticle;
}

/**
 * Kennisbank-kaart. Bron: index.html .kb-card + styles.css .kb-card.
 */
export default function KbCard({ article }: KbCardProps) {
  return (
    <Link
      href={`/kennisbank/${article.slug}`}
      className="block overflow-hidden rounded-xl border border-line bg-snow transition-transform duration-300 hover:-translate-y-[3px]"
    >
      <div className="relative h-[200px]">
        <Image
          src={article.coverImage.src}
          alt={article.coverImage.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
      </div>
      <div className="p-7">
        <div className="mb-3.5 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.15em] text-steel">
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              article.audience === "particulier"
                ? "bg-accent-yellow"
                : "bg-accent-graphite",
            )}
          />
          {article.audience === "particulier" ? "Particulier" : "Zakelijk"} ·{" "}
          {article.readTime}
        </div>
        <div className="mb-3 text-xl font-medium leading-[1.25] tracking-[-0.015em]">
          {article.title}
        </div>
        <p className="text-sm leading-relaxed text-steel">{article.excerpt}</p>
      </div>
    </Link>
  );
}
