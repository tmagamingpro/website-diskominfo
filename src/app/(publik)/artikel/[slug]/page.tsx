import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getPublishedArticleBySlug,
  listPublishedArticles,
} from "@/lib/repositories/article-repository";
import { formatArticleDate } from "@/lib/types/article";
import AnimatedContent from "@/components/ui/AnimatedContent";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const articles = await listPublishedArticles();
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPublishedArticleBySlug(slug);

  return {
    title: article
      ? `${article.title} | Portal Resmi DISKOMINFOSP`
      : "Artikel | Portal Resmi DISKOMINFOSP",
    description: article?.summary,
  };
}

export default async function ArticleDetailPage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = await getPublishedArticleBySlug(slug);

  if (!article) notFound();

  return (
    <main className="article-detail-page" id="main-content">
      <AnimatedContent className="contents" distance={28} duration={0.75}>
        <article className="article-detail-inner">
          <div className="article-detail-cover">
            <Image
              src={article.imageUrl}
              alt={article.imageAlt || "Ilustrasi artikel"}
              fill
              priority
              sizes="(max-width: 760px) 100vw, 1120px"
            />
          </div>
          <div className="article-detail-content">
            <time dateTime={article.publishedAt}>
              {formatArticleDate(article.publishedAt)}
            </time>
            <h1>{article.title}</h1>
            {article.content
              .split(/\n\s*\n/)
              .filter(Boolean)
              .map((paragraph, index) => (
                <p key={`${article.slug}-${index}`}>{paragraph}</p>
              ))}
            <Link className="article-back-link" href="/artikel">
              &larr; Kembali ke artikel
            </Link>
          </div>
        </article>
      </AnimatedContent>
    </main>
  );
}
