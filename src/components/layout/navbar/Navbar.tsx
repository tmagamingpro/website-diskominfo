import Link from "next/link";
import Image from "next/image";
import { LocationDropdown } from "./LocationDropdown";
import { ProfilDropdown } from "./ProfilDropdown";
import { WeatherWidget } from "./WeatherWidget";
import AnimatedContent from "@/components/ui/AnimatedContent";

function Brand() {
  return (
    <Link
      className="brand"
      href="/"
      aria-label="Portal Resmi DISKOMINFOSP, Beranda"
    >
      <Image
        className="brand-logo"
        src="/images/brand/logo-diskominfo.png"
        alt=""
        width={56}
        height={56}
        priority
      />
      <span className="brand-copy">
        <strong>Portal Resmi DISKOMINFOSP</strong>
        <small>Pemerintah Kabupaten Muara Enim</small>
      </span>
    </Link>
  );
}

export function Navbar() {
  return (
    <header className="site-header">
      <AnimatedContent
        className="contents"
        distance={18}
        duration={0.7}
        stagger={0.08}
        trigger="mount"
      >
        <Brand />
        <nav className="desktop-nav" aria-label="Navigasi utama">
          <Link href="/">Beranda</Link>
          <Link href="/artikel">Artikel</Link>
          <ProfilDropdown />
        </nav>
        <div className="header-tools">
          <WeatherWidget />
          <LocationDropdown />
        </div>
        <details className="mobile-nav">
          <summary aria-label="Buka menu">
            <span />
            <span />
            <span />
          </summary>
          <nav aria-label="Menu">
            <Link href="/">Beranda</Link>
            <Link href="/artikel">Artikel</Link>
            <Link href="/profil">Profil</Link>
            <a href="#program">Program</a>
            <a href="#kontak">Kontak</a>
          </nav>
        </details>
      </AnimatedContent>
    </header>
  );
}
