import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { formatArticleDate } from "@/lib/types/article";
import type { ArticleSummary } from "@/lib/types/article";

export function DokumentasiSection({ article }: { article?: ArticleSummary }) {
  return (
    <section className="news-section" aria-labelledby="news-title">
      <div className="news-inner">
        <div className="news-heading">
          <div>
            <span className="eyebrow">Sorotan terbaru</span>
            <h2 id="news-title">Berita &amp; Kegiatan Hari Ini</h2>
          </div>
          <Link href="/artikel" className="all-news-link">
            Semua artikel <Icon name="arrow" size={18} />
          </Link>
        </div>
        <article className="news-feature">
          <div className="news-visual">
            {article && (
              <Image
                className="news-visual-image"
                src={article.imageUrl}
                alt=""
                fill
                sizes="(max-width: 760px) 100vw, 520px"
              />
            )}
            <div className="news-visual-grid" />
            <div className="news-visual-content">
              <span className="news-label">Artikel terbaru</span>
              <strong>{article?.title ?? "Belum ada artikel terbaru"}</strong>
            </div>
            <span className="news-visual-date">
              {article
                ? formatArticleDate(article.publishedAt)
                : "DISKOMINFOSP"}
            </span>
          </div>
          <div className="news-copy">
            <span className="eyebrow">Berita pilihan</span>
            <h3>{article?.title ?? "Informasi dan kegiatan terbaru"}</h3>
            <p>
              {article?.summary ??
                "Artikel dan informasi terbaru Pemerintah Kabupaten Muara Enim akan tampil di sini."}
            </p>
            <Link
              href={article ? `/artikel/${article.slug}` : "/artikel"}
              className="news-button"
            >
              <Icon name="arrow" size={22} /> Baca Selengkapnya
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
