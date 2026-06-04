import KbCard from "@/components/ui/KbCard";
import type { KbArticle } from "@/types/cms";

interface KbGridProps {
  articles: KbArticle[];
}

/**
 * Responsief kennisbank-grid (3 koloms op desktop).
 * Bron: styles.css .kb-grid.
 */
export default function KbGrid({ articles }: KbGridProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {articles.map((article) => (
        <KbCard key={article._id} article={article} />
      ))}
    </div>
  );
}
