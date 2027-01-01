import type { Metadata } from "next";
import { ArticleBrowser } from "@/components/articles/ArticleBrowser";
import AnimatedContent from "@/components/ui/AnimatedContent";
import { listPublishedArticles } from "@/lib/repositories/article-repository";

export const metadata: Metadata = {
  title: "Artikel | Portal Resmi DISKOMINFOSP",
  description:
    "Berita dan informasi terbaru dari Pemerintah Kabupaten Muara Enim.",
};

export default async function ArticleIndexPage() {
  const articles = await listPublishedArticles();

  return (
    <main className="article-index-page" id="main-content">
      <AnimatedContent className="contents" distance={28} duration={0.75}>
        <div className="article-index-inner">
          <h1>Berita Terkini</h1>
          <ArticleBrowser articles={articles} />
        </div>
      </AnimatedContent>
    </main>
  );
}
