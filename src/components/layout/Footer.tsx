import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { SiteBrand } from "@/components/layout/SiteBrand";
import AnimatedContent from "@/components/ui/AnimatedContent";
import GlassIcons from "@/components/GlassIcons";

export function Footer() {
  return (
    <AnimatedContent
      className="contents"
      distance={24}
      duration={0.7}
      threshold={0.12}
    >
      <footer className="site-footer">
        <div className="footer-inner">
          <section
            className="footer-identity"
            aria-label="Identitas DISKOMINFOSP"
          >
            <SiteBrand variant="footer" title="Portal Resmi DISKOMINFO-SP" />
            <div className="footer-socials" aria-label="Media sosial">
              <GlassIcons
                items={[
                  {
                    icon: <Icon name="instagram" size={22 } />,
                    label: "Instagram",
                    href: "https://www.instagram.com/diskominfosp_muaraenim/",
                    target: "_blank",
                  },
                  {
                    icon: <Icon name="youtube" size={23} />,
                    label: "YouTube",
                    href: "https://www.youtube.com/@kominfo.muaraenim",
                    target: "_blank",
                  },
                ]}
                size={40}
                gap={16}
                columns={2}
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
                <address>
                  Jl. Ahmad Yani No.16, Ps. II Muara Enim, Kec. Muara Enim,
                  Kabupaten Muara Enim, Sumatera Selatan 31313, Indonesia
                </address>
              </div>
            </div>
            <div className="footer-contact-item">
              <Icon name="phone" size={21} />
              <div>
                <strong>Telepon</strong>
                <span>Belum Diatur</span>
              </div>
            </div>
            <div className="footer-contact-item">
              <Icon name="mail" size={22} />
              <div>
                <strong>Email</strong>
                <span>Belum Diatur</span>
              </div>
            </div>
          </section>
        </div>
        <p className="footer-bottom">
          2026 PORTAL RESMI DISKOMINFO SP. Hak Cipta Dilindungi
        </p>
      </footer>
    </AnimatedContent>
  );
}
