import { Icon } from "@/components/ui/Icon";
import { WaveDivider } from "@/components/ui/WaveDivider";

export function KataPengantar() {
  return (
    <section className="welcome-section" aria-labelledby="welcome-title">
      <WaveDivider />
      <div className="welcome-inner">
        <article className="welcome-message">
          <h2 id="welcome-title">Kata Pengantar</h2>
          <p>
            Selamat datang di Portal Resmi Dinas Komunikasi, Informatika,
            Statistik dan Persandian Kabupaten Muara Enim. Kami menghadirkan
            informasi, layanan, dan dokumentasi kegiatan pemerintah daerah
            secara terbuka dan mudah diakses.
          </p>
          <p>
            Semoga portal ini menjadi jembatan informasi yang bermanfaat bagi
            masyarakat dan seluruh pemangku kepentingan.
          </p>
          <span className="welcome-signature">Salam,</span>
        </article>
        <aside className="leader-card">
          <div className="leader-portrait">
            <div className="portrait-halo">
              <Icon name="user" size={82} />
            </div>
            <span className="portrait-caption">Kepala Dinas</span>
          </div>
          <strong>Vivi Mariani, S.Si., M.Bmd., A.Pt.</strong>
        </aside>
      </div>
    </section>
  );
}
