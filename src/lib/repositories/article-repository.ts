import { mockArticles } from "@/lib/data/articles";
import type {
  ArticleRecord,
  ArticleRepository,
  ArticleSummary,
} from "@/lib/types/article";

function toSummary(article: ArticleRecord): ArticleSummary {
  return {
    id: article.id,
    slug: article.slug,
    title: article.title,
    summary: article.summary,
    imageUrl: article.imageUrl,
    publishedAt: article.publishedAt,
  };
}

const mockRepository: ArticleRepository = {
  async listPublished() {
    return [...mockArticles]
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
      .map(toSummary);
  },
  async getPublishedBySlug(slug) {
    return mockArticles.find((article) => article.slug === slug);
  },
};

// UI code uses this boundary so a backend repository can replace the mock source later.
const repository: ArticleRepository = mockRepository;

export function listPublishedArticles(): Promise<ArticleSummary[]> {
  return repository.listPublished();
}

export async function getLatestArticles(limit = 4): Promise<ArticleSummary[]> {
  const articles = await repository.listPublished();
  return articles.slice(0, Math.max(0, limit));
}

export function getPublishedArticleBySlug(
  slug: string,
): Promise<ArticleRecord | undefined> {
  return repository.getPublishedBySlug(slug);
}
