import { mockArticles } from "@/lib/data/articles";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createPublicClient } from "@/lib/supabase/public";
import type { ArticleRecord, ArticleRepository, ArticleSummary } from "@/lib/types/article";

function toSummary(article: ArticleRecord): ArticleSummary {
  const { content: _content, ...summary } = article;
  return summary;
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

type Row = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  content?: string;
  image_url: string | null;
  image_alt: string;
  published_at: string;
};

const columns = "id, slug, title, summary, image_url, image_alt, published_at";

// Tanggal ditampilkan menurut WIB, bukan UTC.
const toJakartaDate = (iso: string) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta" }).format(new Date(iso));

const fromRow = (row: Row): ArticleSummary => ({
  id: row.id,
  slug: row.slug,
  title: row.title,
  summary: row.summary,
  imageUrl: row.image_url ?? "/images/beranda/hero-bg.webp",
  imageAlt: row.image_alt,
  publishedAt: toJakartaDate(row.published_at),
});

// Filter status/tanggal juga dipaksakan oleh RLS.
const supabaseRepository: ArticleRepository = {
  async listPublished() {
    const { data, error } = await createPublicClient()
      .from("articles")
      .select(columns)
      .eq("status", "published")
      .lte("published_at", new Date().toISOString())
      .order("published_at", { ascending: false });
    if (error) throw new Error(`Gagal memuat artikel: ${error.message}`);
    return (data as Row[]).map(fromRow);
  },
  async getPublishedBySlug(slug) {
    const { data, error } = await createPublicClient()
      .from("articles")
      .select(`${columns}, content`)
      .eq("slug", slug)
      .eq("status", "published")
      .lte("published_at", new Date().toISOString())
      .maybeSingle<Row>();
    if (error) throw new Error(`Gagal memuat artikel: ${error.message}`);
    return data ? { ...fromRow(data), content: data.content ?? "" } : undefined;
  },
};

const repository: ArticleRepository = isSupabaseConfigured ? supabaseRepository : mockRepository;

export function listPublishedArticles(): Promise<ArticleSummary[]> {
  return repository.listPublished();
}

export async function getLatestArticles(limit = 4): Promise<ArticleSummary[]> {
  const articles = await repository.listPublished();
  return articles.slice(0, Math.max(0, limit));
}

export function getPublishedArticleBySlug(slug: string): Promise<ArticleRecord | undefined> {
  return repository.getPublishedBySlug(slug);
}
