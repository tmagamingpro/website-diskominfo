"use client";

import { useMemo, useState } from "react";
import type { ArticleSummary } from "@/lib/types/article";
import { ArticleFilters } from "@/components/articles/ArticleFilters";
import { ArticleList } from "@/components/articles/ArticleList";
import { ArticlePagination } from "@/components/articles/ArticlePagination";
import { FeaturedArticle } from "@/components/articles/FeaturedArticle";

const pageSize = 4;

export function ArticleBrowser({ articles }: { articles: ArticleSummary[] }) {
  const [query, setQuery] = useState("");
  const [date, setDate] = useState("");
  const [page, setPage] = useState(1);
  const featuredArticle = articles[0];

  const filteredArticles = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("id-ID");

    return articles.slice(1).filter((article) => {
      const matchesQuery =
        !normalizedQuery ||
        `${article.title} ${article.summary}`
          .toLocaleLowerCase("id-ID")
          .includes(normalizedQuery);
      const matchesDate = !date || article.publishedAt.slice(0, 10) === date;

      return matchesQuery && matchesDate;
    });
  }, [articles, date, query]);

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
      {featuredArticle && <FeaturedArticle article={featuredArticle} />}

      <section className="article-list-section" aria-label="Daftar artikel">
        <ArticleFilters
          query={query}
          date={date}
          onQueryChange={updateQuery}
          onDateChange={updateDate}
        />
        <ArticleList articles={visibleArticles} />
        <ArticlePagination
          page={page}
          pageCount={pageCount}
          hasArticles={filteredArticles.length > 0}
          onPrevious={() => setPage((current) => Math.max(1, current - 1))}
          onNext={() => setPage((current) => Math.min(pageCount, current + 1))}
        />
      </section>
    </>
  );
}
