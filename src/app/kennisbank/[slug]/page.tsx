import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { cn } from "@/lib/utils/cn";
import { getArticleBySlug, kbArticles } from "@/data/mock/kbArticles";

interface Params {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return kbArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return { title: article.title, description: article.excerpt };
}

export default async function ArticlePage({ params }: Params) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const related = (article.related ?? [])
    .map((s) => getArticleBySlug(s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <article className="bg-snow">
      <header className="mx-auto max-w-narrow px-5 pb-12 pt-20 md:px-8">
        <div className="mb-6 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.15em] text-steel">
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              article.audience === "particulier"
                ? "bg-accent-yellow"
                : "bg-accent-graphite",
            )}
          />
          {article.audience === "particulier" ? "Particulier" : "Zakelijk"} ·{" "}
          {article.category} · {article.readTime}
        </div>
        <h1 className="text-[length:clamp(36px,4.5vw,56px)] font-medium leading-[1.05] tracking-tighter text-black">
          {article.title}
        </h1>
        <p className="mt-6 text-xl leading-[1.55] text-steel">{article.excerpt}</p>
      </header>

      <div className="mx-auto mb-16 max-w-container px-5 md:px-8">
        <div className="relative h-[clamp(320px,50vw,560px)] overflow-hidden rounded-2xl">
          <Image
            src={article.coverImage.src}
            alt={article.coverImage.alt}
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1216px"
            className="object-cover"
          />
        </div>
      </div>

      <div className="mx-auto grid max-w-container grid-cols-1 gap-12 px-5 pb-24 md:px-8 lg:grid-cols-[1fr_280px] lg:gap-20 lg:pb-32">
        <div className="max-w-[720px] text-[17px] leading-[1.7] text-graphite">
          <p className="mb-5">{article.body}</p>
          <p className="mb-5">
            Wil je dit specifiek voor jouw situatie laten doorrekenen? Neem
            contact op voor een vrijblijvend gesprek — we kijken graag mee.
          </p>
        </div>

        <aside className="lg:sticky lg:top-[100px] lg:self-start">
          {related.length > 0 && (
            <>
              <h4 className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-steel">
                Gerelateerde artikelen
              </h4>
              <ul className="mb-8 list-none">
                {related.map((r) => (
                  <li key={r._id} className="mb-3 text-sm leading-[1.5]">
                    <Link
                      href={`/kennisbank/${r.slug}`}
                      className="text-graphite transition-colors hover:text-black"
                    >
                      {r.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
          <div className="rounded-xl border border-line bg-snow p-6">
            <h4 className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-steel">
              Vraag over je project?
            </h4>
            <p className="mb-4 text-sm leading-relaxed text-steel">
              Een eerste gesprek is gratis en geeft direct duidelijkheid.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md bg-black px-4 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-graphite"
            >
              Plan een gesprek →
            </Link>
          </div>
        </aside>
      </div>
    </article>
  );
}
