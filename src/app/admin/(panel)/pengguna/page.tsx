import Link from "next/link";
import { button, card } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin/auth";

export default async function UsersPage() {
  const { supabase } = await requireAdmin("superadmin");
  const { data, error } = await supabase.from("admin_users").select("*").order("created_at");
  if (error) throw new Error(error.message);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Pengguna admin</h1>
        <Link className={button} href="/admin/pengguna/baru">Tambah</Link>
      </div>
      <ul className={`${card} divide-y divide-slate-200`}>
        {data.map((u) => (
          <li key={u.id} className="flex justify-between gap-4 py-2">
            <Link className="font-medium text-blue-700" href={`/admin/pengguna/${u.id}`}>{u.name} ({u.email})</Link>
            <span className="text-sm text-slate-500">{u.role} · {u.is_active ? "aktif" : "nonaktif"}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
