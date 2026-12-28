import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

export function ProfilDropdown() {
  return (
    <details className="nav-dropdown">
      <summary>
        Profil <Icon name="chevron" size={16} />
      </summary>
      <div className="dropdown-panel">
        <Link href="/profil">Tentang Kami</Link>
        <Link href="/profil/sejarah-visi-misi">Sejarah, Visi & Misi</Link>
        <Link href="/profil/pegawai">Pegawai</Link>
        <Link href="/profil/struktur-organisasi">Struktur Organisasi</Link>
      </div>
    </details>
  );
}
