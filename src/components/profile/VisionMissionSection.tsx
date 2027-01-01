import { MissionCard } from "@/components/profile/MissionCard";
import type { IconName } from "@/components/ui/Icon";

const missions: Array<{ number: string; icon: IconName; text: string }> = [
  {
    number: "01",
    icon: "people",
    text: "Meningkatkan Kualitas Sumber Daya Manusia yang Mandiri dan Berdaya Saing",
  },
  {
    number: "02",
    icon: "building",
    text: "Mewujudkan Pertumbuhan Ekonomi Daerah yang Tangguh dan Inklusif",
  },
  {
    number: "03",
    icon: "globe",
    text: "Meningkatkan Infrastruktur dan Suprastruktur Dasar yang Unggul dan Merata",
  },
  {
    number: "04",
    icon: "shield",
    text: "Meningkatkan Kualitas Lingkungan Hidup, Memperkuat Ketahanan Bencana dan Menjamin Stabilitas Keamanan dan Ketertiban Umum",
  },
  {
    number: "05",
    icon: "megaphone",
    text: "Mewujudkan Tata Kelola Pemerintahan yang Profesional, Kredibel dan Berorientasi pada Peningkatan Pelayanan Publik",
  },
];

export function VisionMissionSection() {
  return (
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
          <MissionCard mission={mission} key={mission.number} />
        ))}
      </div>
    </section>
  );
}
