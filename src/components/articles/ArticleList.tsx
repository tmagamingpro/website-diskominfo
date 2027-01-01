import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import type { ArticleSummary } from "@/lib/types/article";
import { formatArticleDate } from "@/lib/types/article";

export function ArticleList({ articles }: { articles: ArticleSummary[] }) {
  return (
    <div className="article-list">
      {articles.map((article) => (
        <article className="article-list-card" key={article.id}>
          <Link
            className="article-list-image"
            href={`/artikel/${article.slug}`}
            aria-label={`Buka artikel: ${article.title}`}
          >
            <Image
              src={article.imageUrl}
              alt=""
              fill
              sizes="(max-width: 760px) 34vw, 240px"
            />
          </Link>
          <div className="article-list-copy">
            <h2>
              <Link href={`/artikel/${article.slug}`}>{article.title}</Link>
            </h2>
            <p>{article.summary}</p>
            <div className="article-list-meta">
              <span className="article-list-date">
                <Icon name="calendar" size={18} />
                <time dateTime={article.publishedAt}>
                  {formatArticleDate(article.publishedAt)}
                </time>
              </span>
              <Link
                className="article-read-link"
                href={`/artikel/${article.slug}`}
              >
                Baca Selengkapnya <Icon name="arrow" size={18} />
              </Link>
            </div>
          </div>
        </article>
      ))}
      {articles.length === 0 && (
        <p className="article-empty-state">
          Artikel yang cocok tidak ditemukan. Coba kata kunci atau tanggal lain.
        </p>
      )}
    </div>
  );
}
