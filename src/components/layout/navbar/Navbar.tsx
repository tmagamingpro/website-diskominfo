"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ProfilDropdown } from "./ProfilDropdown";
import { WeatherLocation } from "./WeatherLocation";
import { SiteBrand } from "@/components/layout/SiteBrand";
import AnimatedContent from "@/components/ui/AnimatedContent";

const primaryLinks = [
  { href: "/", label: "Beranda" },
  { href: "/artikel", label: "Artikel" },
] as const;

const mobileLinks = [
  { href: "/#program", label: "Program" },
  { href: "/#kontak", label: "Kontak" },
] as const;

function NavigationLinks({ mobile = false }: { mobile?: boolean }) {
  return (
    <>
      {primaryLinks.map(({ href, label }) => (
        <Link href={href} key={label}>
          {label}
        </Link>
      ))}
      {mobile ? <Link href="/profil">Profil</Link> : <ProfilDropdown />}
      {mobile &&
        mobileLinks.map(({ href, label }) => (
          <Link href={href} key={label}>
            {label}
          </Link>
        ))}
    </>
  );
}

export function Navbar({ logoUrl }: { logoUrl?: string | null }) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 24);

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  return (
    <header className={`site-header${isScrolled ? " is-scrolled" : ""}`}>
      <AnimatedContent
        className="contents"
        distance={18}
        duration={0.7}
        stagger={0.08}
        trigger="mount"
      >
        <SiteBrand
          variant="header"
          title="Portal Resmi DISKOMINFOSP"
          ariaLabel="Portal Resmi DISKOMINFOSP, Beranda"
          preload
          logoUrl={logoUrl}
        />
        <nav className="desktop-nav" aria-label="Navigasi utama">
          <NavigationLinks />
        </nav>
        <div className="header-tools">
          <WeatherLocation />
        </div>
        <details className="mobile-nav">
          <summary aria-label="Buka menu">
            <span />
            <span />
            <span />
          </summary>
          <nav aria-label="Menu">
            <NavigationLinks mobile />
          </nav>
        </details>
      </AnimatedContent>
    </header>
  );
}
