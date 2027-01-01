import { getSettings } from "@/lib/repositories/content-repository";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { SiteBrand } from "@/components/layout/SiteBrand";
import GlassIcons from "@/components/GlassIcons";

export async function Footer() {
  const settings = await getSettings();
  const socials = (
    [
      ["instagram", "Instagram", settings.instagram_url],
      ["youtube", "YouTube", settings.youtube_url],
      ["globe", "Facebook", settings.facebook_url],
    ] as const
  ).flatMap(([icon, label, href]) =>
    href
      ? [
          {
            icon: <Icon name={icon} size={22} />,
            label,
            href,
            target: "_blank",
          },
        ]
      : [],
  );

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <section className="footer-identity" aria-label={settings.agency_name}>
          <SiteBrand
            variant="footer"
            title="Portal Resmi DISKOMINFO-SP"
            logoUrl={settings.logo_url}
          />
          <div className="footer-socials" aria-label="Media sosial">
            <GlassIcons
              items={socials}
              size={40}
              gap={16}
              columns={Math.max(1, socials.length)}
              roundness={0.6}
              refraction={0.8}
              bevel={0.6}
              dispersion={0}
              frost={0.2}
              shine={0.85}
              tint="#dfdfdf"
              tintOpacity={0.2}
              iconColor="#ffffff"
              plate="none"
              tilt={30}
              spread={0.5}
              hover="press"
              parallax={1}
              labels="hover"
              intro
              theme="dark"
              className="footer-glass-icons"
            />
          </div>
        </section>

        <nav className="footer-explore" aria-label="Jelajahi">
          <h2>Jelajahi</h2>
          <Link href="/">Beranda</Link>
          <Link href="/artikel">Artikel</Link>
          <Link href="/profil">Profil</Link>
        </nav>

        <section
          className="footer-services"
          aria-labelledby="footer-services-title"
        >
          <h2 id="footer-services-title">Layanan Informasi</h2>
          <div className="footer-contact-item">
            <Icon name="pin" size={22} />
            <div>
              <strong>Alamat</strong>
              <address className="whitespace-pre-line">
                {settings.address}
              </address>
            </div>
          </div>
          <div className="footer-contact-item">
            <Icon name="phone" size={21} />
            <div>
              <strong>Telepon</strong>
              <span>{settings.phone || "Belum Diatur"}</span>
            </div>
          </div>
          <div className="footer-contact-item">
            <Icon name="mail" size={22} />
            <div>
              <strong>Email</strong>
              <span>{settings.email || "Belum Diatur"}</span>
            </div>
          </div>
        </section>
      </div>
      <p className="footer-bottom">
        2026 PORTAL RESMI DISKOMINFO SP. Hak Cipta Dilindungi
      </p>
    </footer>
  );
}
