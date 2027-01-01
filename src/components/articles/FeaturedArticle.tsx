import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import type { ArticleSummary } from "@/lib/types/article";

export function FeaturedArticle({ article }: { article: ArticleSummary }) {
  return (
    <section className="article-feature" aria-label="Artikel pilihan">
      <Link
        className="article-feature-link"
        href={`/artikel/${article.slug}`}
        aria-label={`Baca artikel: ${article.title}`}
      >
        <Image
          src={article.imageUrl}
          alt={article.imageAlt || "Ilustrasi untuk artikel pilihan"}
          fill
          priority
          sizes="(max-width: 760px) 100vw, 1050px"
        />
        <span className="article-feature-shade" />
        <span className="article-feature-copy">
          <strong>{article.title}</strong>
          <span>{article.summary}</span>
          <span className="article-read-link">
            Baca Selengkapnya <Icon name="arrow" size={20} />
          </span>
        </span>
      </Link>
    </section>
  );
}
