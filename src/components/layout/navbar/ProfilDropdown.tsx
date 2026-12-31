"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/Icon";

export function ProfilDropdown() {
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (dropdownRef.current) dropdownRef.current.open = false;
  }, [pathname]);

  useEffect(() => {
    function closeWhenClickedOutside(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        dropdownRef.current.open = false;
      }
    }

    document.addEventListener("pointerdown", closeWhenClickedOutside);
    return () =>
      document.removeEventListener("pointerdown", closeWhenClickedOutside);
  }, []);

  function closeDropdown() {
    if (dropdownRef.current) dropdownRef.current.open = false;
  }

  return (
    <details className="nav-dropdown" ref={dropdownRef}>
      <summary>
        Profil <Icon name="chevron" size={16} />
      </summary>
      <div className="dropdown-panel">
        <Link href="/profil" onClick={closeDropdown}>
          Tentang Kami
        </Link>
        <Link href="/profil/sejarah-visi-misi" onClick={closeDropdown}>
          Sejarah, Visi & Misi
        </Link>
        <Link href="/profil/struktur-organisasi" onClick={closeDropdown}>
          Struktur Organisasi
        </Link>
      </div>
    </details>
  );
}
