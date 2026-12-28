import Link from "next/link";
import { LocationDropdown } from "./LocationDropdown";
import { ProfilDropdown } from "./ProfilDropdown";
import { WeatherWidget } from "./WeatherWidget";

function Brand() {
  return <Link className="brand" href="/" aria-label="Portal Resmi DISKOMINFOSP, Beranda"><span className="brand-mark"><i /><i /><i /><i /><i /></span><span className="brand-copy"><strong>Portal Resmi DISKOMINFOSP</strong><small>Pemerintah Kabupaten Muara Enim</small></span></Link>;
}

export function Navbar() {
  return <header className="site-header"><Brand /><nav className="desktop-nav" aria-label="Navigasi utama"><Link href="/">Beranda</Link><Link href="/artikel">Artikel</Link><ProfilDropdown /></nav><div className="header-tools"><WeatherWidget /><LocationDropdown /></div><details className="mobile-nav"><summary aria-label="Buka menu"><span /><span /><span /></summary><nav aria-label="Menu"><Link href="/">Beranda</Link><Link href="/artikel">Artikel</Link><Link href="/profil">Profil</Link><a href="#program">Program</a><a href="#kontak">Kontak</a></nav></details></header>;
}
