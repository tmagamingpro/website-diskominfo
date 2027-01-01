import { Footer } from "@/components/layout/Footer";
import Link from "next/link";
import AnimatedContent from "@/components/ui/AnimatedContent";

export default function NotFound() {
  return (
    <>
    <main className="not-found-page">
      <AnimatedContent
        className="contents"
        distance={24}
        duration={0.65}
        trigger="mount"
      >
        <div className="not-found-card">
          <span className="not-found-code">404</span>
          <h1>Halaman tidak ditemukan</h1>
          <p>
            Halaman yang Anda cari mungkin sudah dipindahkan atau alamatnya
            tidak tersedia.
          </p>
          <Link className="not-found-link" href="/">
            Kembali ke Beranda
          </Link>
        </div>
      </AnimatedContent>
    </main>
    <Footer />
    </>
  );
}
