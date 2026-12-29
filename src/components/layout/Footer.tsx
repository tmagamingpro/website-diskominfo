import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import AnimatedContent from "@/components/ui/AnimatedContent";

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
            <Link className="footer-brand" href="/">
              <Image
                className="footer-brand-logo"
                src="/images/brand/logo-diskominfo.png"
                alt=""
                width={56}
                height={56}
              />
              <span className="footer-brand-copy">
                <strong>Portal Resmi DISKOMINFO-SP</strong>
                <small>Pemerintah Kabupaten Muara Enim</small>
              </span>
            </Link>
            <div className="footer-socials" aria-label="Media sosial">
              <span
                className="footer-social-icon"
                role="img"
                aria-label="Instagram"
              >
                <Icon name="instagram" size={19} />
              </span>
              <span
                className="footer-social-icon"
                role="img"
                aria-label="YouTube"
              >
                <Icon name="youtube" size={20} />
              </span>
            </div>
          </section>

          <nav className="footer-explore" aria-label="Jelajahi">
            <h2>Jelajahi</h2>
            <Link href="/">Beranda</Link>
            <Link href="/artikel">Artikel</Link>
            <Link href="/aboutme">Profil</Link>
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
