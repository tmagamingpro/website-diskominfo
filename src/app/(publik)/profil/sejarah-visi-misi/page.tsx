import type { Metadata } from "next";
import { Icon } from "@/components/ui/Icon";
import AnimatedContent from "@/components/ui/AnimatedContent";

export const metadata: Metadata = {
  title: "Sejarah, Visi & Misi | Portal Resmi DISKOMINFOSP",
  description:
    "Sejarah, visi, dan misi Dinas Komunikasi, Informatika, Statistik dan Persandian Kabupaten Muara Enim.",
};

const missions = [
  {
    number: "01",
    icon: "people" as const,
    text: "Meningkatkan Kualitas Sumber Daya Manusia yang Mandiri dan Berdaya Saing",
  },
  {
    number: "02",
    icon: "building" as const,
    text: "Mewujudkan Pertumbuhan Ekonomi Daerah yang Tangguh dan Inklusif",
  },
  {
    number: "03",
    icon: "globe" as const,
    text: "Meningkatkan Infrastruktur dan Suprastruktur Dasar yang Unggul dan Merata",
  },
  {
    number: "04",
    icon: "shield" as const,
    text: "Meningkatkan Kualitas Lingkungan Hidup, Memperkuat Ketahanan Bencana dan Menjamin Stabilitas Keamanan dan Ketertiban Umum",
  },
  {
    number: "05",
    icon: "megaphone" as const,
    text: "Mewujudkan Tata Kelola Pemerintahan yang Profesional, Kredibel dan Berorientasi pada Peningkatan Pelayanan Publik",
  },
];

export default function SejarahVisiMisiPage() {
  return (
    <main className="profile-history-page" id="main-content">
      <AnimatedContent className="contents" distance={28} duration={0.75}>
        <div className="profile-history-inner">
          <div className="profile-rule" />

          <section className="history-section" aria-labelledby="history-title">
            <div className="history-heading-card">
              <p>Sejarah DISKOMINFOSP Muara Enim</p>
              <h1 id="history-title">
                Dinas Komunikasi, Informatika, Statistik dan Persandian
              </h1>
            </div>
            <div className="history-copy">
              <p>
                Dinas Komunikasi, Informatika, Statistik dan Persandian
                (Diskominfo-SP) Kabupaten Muara Enim merupakan Organisasi
                Perangkat Daerah (OPD) yang bertugas membantu Bupati dalam
                menyelenggarakan urusan pemerintahan di bidang komunikasi dan
                informatika, statistik sektoral, serta persandian daerah. Pada
                awal era otonomi daerah pasca-pembubaran Departemen Penerangan,
                fungsi pelayanan informasi publik, kehumasan, dan pengelolaan
                teknologi informasi di lingkungan Pemerintah Kabupaten Muara
                Enim masih melekat pada unit kerja di bawah Sekretariat Daerah.
              </p>
              <p>
                Seiring diberlakukannya Undang-Undang Nomor 23 Tahun 2014
                tentang Pemerintahan Daerah dan Peraturan Pemerintah Nomor 18
                Tahun 2016 tentang Perangkat Daerah, Pemerintah Kabupaten Muara
                Enim menetapkan Peraturan Daerah Nomor 2 Tahun 2016 yang menjadi
                tonggak resmi berdirinya Dinas Komunikasi dan Informatika
                sebagai dinas mandiri. Dalam perkembangannya, guna
                mengoptimalkan tata kelola Sistem Pemerintahan Berbasis
                Elektronik (SPBE), pengelolaan satu data daerah, dan keamanan
                informasi siber, kelembagaan instansi ini diperkuat dengan
                nomenklatur Dinas Komunikasi, Informatika, Statistik dan
                Persandian (Diskominfo-SP) yang kedudukan, tugas, fungsi, serta
                struktur organisasinya diatur lebih lanjut melalui Peraturan
                Bupati Muara Enim Nomor 18 Tahun 2023 dan Peraturan Daerah Nomor
                6 Tahun 2024.
              </p>
            </div>
          </section>

          <section className="vision-section" aria-labelledby="vision-title">
            <div className="vision-banner">
              <span className="vision-kicker" id="vision-title">
                Visi Dinas Komunikasi, Informatika, Statistik dan Persandian
              </span>
              <strong>
                MUARA ENIM BANGKIT RAKYAT SEJAHTERA, MAJU DAN BERKELANJUTAN
              </strong>
              <span className="vision-tagline">
                Dengan Tagline: MUARA ENIM BANGKIT RAKYAT SEJAHTERA
                &quot;MEMBARA&quot;
              </span>
            </div>
            <div className="missions-heading">
              <h2>5 MISI UTAMA</h2>
              <p>Visi tersebut diwujudkan melalui 5 misi strategis:</p>
            </div>
            <div className="missions-grid">
              {missions.map((mission) => (
                <article
                  className={`mission-card mission-card-${mission.number}`}
                  key={mission.number}
                >
                  <span className="mission-number">{mission.number}</span>
                  <Icon name={mission.icon} size={42} />
                  <h3>{mission.text}</h3>
                </article>
              ))}
            </div>
          </section>
        </div>
      </AnimatedContent>
    </main>
  );
}
