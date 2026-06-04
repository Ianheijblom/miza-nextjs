import Image from "next/image";

import Eyebrow from "@/components/ui/Eyebrow";
import Container from "@/components/ui/Container";

interface SmFeedPost {
  image: string;
  platform: "instagram" | "facebook";
  caption: string;
  likes: number;
  url: string;
}

interface SmFeedProps {
  handle: string;
  posts: SmFeedPost[];
  placeholderNote?: string;
  eyebrow?: string;
  title?: React.ReactNode;
}

const PLATFORM_PATHS = {
  instagram:
    "M12 2c2.717 0 3.056.01 4.122.06 1.065.05 1.79.217 2.428.465.66.254 1.216.598 1.772 1.153a4.908 4.908 0 0 1 1.153 1.772c.247.637.415 1.363.465 2.428.047 1.066.06 1.405.06 4.122 0 2.717-.01 3.056-.06 4.122-.05 1.065-.218 1.79-.465 2.428a4.883 4.883 0 0 1-1.153 1.772 4.915 4.915 0 0 1-1.772 1.153c-.637.247-1.363.415-2.428.465-1.066.047-1.405.06-4.122.06-2.717 0-3.056-.01-4.122-.06-1.065-.05-1.79-.218-2.428-.465a4.89 4.89 0 0 1-1.772-1.153 4.904 4.904 0 0 1-1.153-1.772c-.248-.637-.415-1.363-.465-2.428C2.013 15.056 2 14.717 2 12c0-2.717.01-3.056.06-4.122.05-1.066.217-1.79.465-2.428a4.88 4.88 0 0 1 1.153-1.772A4.897 4.897 0 0 1 5.45 2.525c.638-.248 1.362-.415 2.428-.465C8.944 2.013 9.283 2 12 2zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm6.5-.25a1.25 1.25 0 0 0-2.5 0 1.25 1.25 0 0 0 2.5 0zM12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z",
  facebook:
    "M9.198 21.5h4v-8.01h3.604l.396-3.98h-4V7.5a1 1 0 0 1 1-1h3v-4h-3a5 5 0 0 0-5 5v2.01h-2l-.396 3.98h2.396v8.01z",
} as const;

/**
 * Social-media feed (placeholder). Wordt later vervangen door Elfsight/Instagram API.
 * Bron: index.html sm-feed-section + styles.css .sm-feed-*.
 */
export default function SmFeed({
  handle,
  posts,
  placeholderNote,
  eyebrow = "Volg ons mee",
  title,
}: SmFeedProps) {
  return (
    <section className="bg-snow py-24 md:py-32">
      <Container>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow className="mb-4">{eyebrow}</Eyebrow>
            <h2 className="text-4xl font-medium leading-[1.1] tracking-tight">
              {title ?? (
                <>
                  Wat er nu speelt
                  <br />
                  op de bouw.
                </>
              )}
            </h2>
          </div>
          <a
            href={posts[0]?.url ?? "#"}
            target="_blank"
            rel="noopener"
            className="flex items-center gap-1.5 text-sm text-steel"
          >
            <span className="h-2 w-2 rounded-full bg-accent-yellow-bright animate-sm-pulse" />
            {handle}
          </a>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {posts.map((post, i) => (
            <a
              key={i}
              href={post.url}
              target="_blank"
              rel="noopener"
              className="group relative aspect-square overflow-hidden rounded-lg"
            >
              <Image
                src={post.image}
                alt={post.caption}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-300 group-hover:-translate-y-1"
              />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent from-50% to-black/70" />
              <span className="absolute right-3 top-3 z-[1] flex h-6 w-6 items-center justify-center rounded-full bg-white/95 text-graphite">
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
                  <path d={PLATFORM_PATHS[post.platform]} />
                </svg>
              </span>
              <span className="absolute inset-x-3 bottom-3 z-[1] flex items-center justify-between text-xs text-snow">
                <span>{post.caption}</span>
                <span>♥ {post.likes}</span>
              </span>
            </a>
          ))}
        </div>

        {placeholderNote && (
          <p className="mt-4 text-center text-xs text-mist">{placeholderNote}</p>
        )}
      </Container>
    </section>
  );
}
