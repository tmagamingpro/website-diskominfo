import Link from "next/link";
import { Icon, type IconName } from "@/components/ui/Icon";

const services: {
  title: string;
  description: string;
  icon: IconName;
  href: string;
}[] = [
  {
    title: "Pengaduan dan Aspirasi",
    description:
      "Sampaikan laporan, keluhan layanan publik, dan aspirasi untuk Muara Enim.",
    icon: "megaphone",
    href: "https://latihan.lapor.go.id/instansi/pemerintah-kabupaten-muara-enim",
  },
  {
    title: "Informasi Publik",
    description:
      "Akses keterbukaan informasi PPID dan data statistik Kabupaten Muara Enim.",
    icon: "search",
    href: "https://ppid.muaraenimkab.go.id/alur-layanan",
  },
  {
    title: "Pemerintah",
    description:
      "Fasilitasi subdomain, email dinas, dan jaringan internet untuk OPD dan desa.",
    icon: "building",
    href: "/profil",
  },
  {
    title: "Keamanan Siber",
    description: "Dukungan keamanan informasi dan tanda tangan elektronik.",
    icon: "shield",
    href: "#kontak",
  },
  {
    title: "Umum",
    description:
      "Layanan edukasi literasi digital masyarakat.",
    icon: "people",
    href: "https://perpustakaan.muaraenimkab.go.id/opac",
  },
];

export function LayananInformasi() {
  return (
    <section className="services-section" aria-labelledby="services-title">
      <div className="services-inner">
        <div className="services-heading">
          <span className="eyebrow">Untuk masyarakat dan pemerintah</span>
          <h2 id="services-title">
            Layanan &amp; <em>Informasi</em>
          </h2>
        </div>
        <div className="services-grid">
          {services.map((service) => (
            <Link
              href={service.href}
              className="service-card"
              key={service.title}
            >
              <Icon name={service.icon} size={44} />
              <span className="service-copy">
                <strong>{service.title}</strong>
                <small>{service.description}</small>
              </span>
              <span className="service-arrow">
                <Icon name="arrow" size={18} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
