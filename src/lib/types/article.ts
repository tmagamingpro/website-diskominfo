export interface ArticleSummary {
  id: string;
  slug: string;
  title: string;
  summary: string;
  imageUrl: string;
  imageAlt?: string;
  publishedAt: string;
}

export interface ArticleRecord extends ArticleSummary {
  content: string;
}

export interface ArticleRepository {
  listPublished(): Promise<ArticleSummary[]>;
  getPublishedBySlug(slug: string): Promise<ArticleRecord | undefined>;
}

export function formatArticleDate(publishedAt: string): string {
  const date = new Date(`${publishedAt.slice(0, 10)}T00:00:00.000Z`);

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
