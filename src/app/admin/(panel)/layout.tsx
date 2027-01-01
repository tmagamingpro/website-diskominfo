import Link from "next/link";
import type { ReactNode } from "react";
import { logout } from "@/lib/admin/actions";
import { requireAdmin } from "@/lib/admin/auth";
import { resources, settingsPages } from "@/lib/admin/resources";

export default async function PanelLayout({ children }: { children: ReactNode }) {
  const { admin } = await requireAdmin();
  const isSuper = admin.role === "superadmin";
  const links = [
    ["/admin", "Ringkasan"],
    ...Object.entries(resources).filter(([, r]) => isSuper || r.role === "editor").map(([k, r]) => [`/admin/konten/${k}`, r.title]),
    ["/admin/pesan", "Pesan masuk"],
    ...(isSuper
      ? [...Object.entries(settingsPages).map(([k, r]) => [`/admin/pengaturan/${k}`, r.title]), ["/admin/pengguna", "Pengguna admin"]]
      : []),
  ];

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="flex flex-col gap-1 bg-slate-900 p-4 text-white md:w-64">
        <p className="mb-3 font-bold">{admin.name} <span className="block text-sm font-normal opacity-70">{admin.role}</span></p>
        <nav className="flex flex-wrap gap-1 md:flex-col">
          {links.map(([href, label]) => (
            <Link key={href} href={href} className="rounded px-2 py-1 hover:bg-white/10">{label}</Link>
          ))}
        </nav>
        <form action={logout} className="mt-4">
          <button className="cursor-pointer rounded border border-white/30 px-3 py-1">Keluar</button>
        </form>
      </aside>
      <main className="flex-1 p-4 md:p-8">{children}</main>
    </div>
  );
}
