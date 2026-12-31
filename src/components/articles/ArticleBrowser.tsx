"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Icon } from "@/components/ui/Icon";

import type { ArticleSummary } from "@/lib/types/article";
import { formatArticleDate } from "@/lib/types/article";

const pageSize = 4;

export function ArticleBrowser({ articles }: { articles: ArticleSummary[] }) {
  const [query, setQuery] = useState("");
  const [date, setDate] = useState("");
  const [page, setPage] = useState(1);
  const featuredArticle = articles[0];
  const listArticles = articles.slice(1);

  const filteredArticles = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("id-ID");

    return listArticles.filter((article) => {
      const matchesQuery =
        !normalizedQuery ||
        `${article.title} ${article.summary}`
          .toLocaleLowerCase("id-ID")
          .includes(normalizedQuery);
      const matchesDate = !date || article.publishedAt.slice(0, 10) === date;

      return matchesQuery && matchesDate;
    });
  }, [date, query]);

  const pageCount = Math.max(1, Math.ceil(filteredArticles.length / pageSize));
  const visibleArticles = filteredArticles.slice(
    (page - 1) * pageSize,
    page * pageSize,
  );

  const updateQuery = (value: string) => {
    setQuery(value);
    setPage(1);
  };

  const updateDate = (value: string) => {
    setDate(value);
    setPage(1);
  };

  return (
    <>
      {featuredArticle && (
        <section className="article-feature" aria-label="Artikel pilihan">
          <Link
            className="article-feature-link"
            href={`/artikel/${featuredArticle.slug}`}
            aria-label={`Baca artikel: ${featuredArticle.title}`}
          >
            <Image
              src={featuredArticle.imageUrl}
              alt="Ilustrasi untuk artikel pilihan"
              fill
              priority
              sizes="(max-width: 760px) 100vw, 1050px"
            />
            <span className="article-feature-shade" />
            <span className="article-feature-copy">
              <strong>{featuredArticle.title}</strong>
              <span>{featuredArticle.summary}</span>
              <span className="article-read-link">
                Baca Selengkapnya <Icon name="arrow" size={20} />
              </span>
            </span>
          </Link>
        </section>
      )}

      <section className="article-list-section" aria-label="Daftar artikel">
        <div className="article-filters">
          <label className="article-search">
            <Icon name="search" size={24} />
            <span className="sr-only">Cari artikel</span>
            <input
              type="search"
              placeholder="Cari Artikel"
              value={query}
              onChange={(event) => updateQuery(event.target.value)}
            />
          </label>
          <label className="article-date-filter">
            <span className="sr-only">Filter tanggal artikel</span>
            <Icon name="calendar" size={24} />
            <input
              type="date"
              aria-label="Pilih tanggal rilis artikel"
              value={date}
              onChange={(event) => updateDate(event.target.value)}
            />
          </label>
        </div>

        <div className="article-list">
          {visibleArticles.map((article) => (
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
          {visibleArticles.length === 0 && (
            <p className="article-empty-state">
              Artikel yang cocok tidak ditemukan. Coba kata kunci atau tanggal
              lain.
            </p>
          )}
        </div>

        {filteredArticles.length > 0 && (
          <nav className="article-pagination" aria-label="Halaman artikel">
            <button
              type="button"
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              disabled={page === 1}
            >
              <span aria-hidden="true">&larr;</span> Sebelumnya
            </button>
            <span aria-live="polite">
              {page} / {pageCount}
            </span>
            <button
              type="button"
              onClick={() =>
                setPage((current) => Math.min(pageCount, current + 1))
              }
              disabled={page === pageCount}
            >
              Selanjutnya <span aria-hidden="true">&rarr;</span>
            </button>
          </nav>
        )}
      </section>
    </>
  );
}
