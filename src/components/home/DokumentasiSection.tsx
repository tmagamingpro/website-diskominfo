import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

export function DokumentasiSection() {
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
            <div className="news-visual-grid" />
            <div className="news-visual-content">
              <span className="news-label">Dari Muara Enim</span>
              <Icon name="people" size={54} />
              <strong>
                Gerak bersama
                <br />
                melayani masyarakat
              </strong>
            </div>
            <span className="news-visual-date">Kegiatan Pemerintah Daerah</span>
          </div>
          <div className="news-copy">
            <span className="eyebrow">Berita pilihan</span>
            <h3>
              Informasi dan kegiatan terbaru Pemerintah Kabupaten Muara Enim
            </h3>
            <p>
              Ikuti kabar pelayanan publik, program daerah, dan berbagai
              kegiatan yang berlangsung di Kabupaten Muara Enim.
            </p>
            <Link href="/artikel" className="news-button">
              <Icon name="video" size={25} /> Tonton Selengkapnya
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
