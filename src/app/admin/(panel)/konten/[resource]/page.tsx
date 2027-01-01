import Link from "next/link";
import { notFound } from "next/navigation";
import { button, card } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin/auth";
import { resources } from "@/lib/admin/resources";

export default async function ListPage({ params }: { params: Promise<{ resource: string }> }) {
  const { resource: key } = await params;
  const resource = resources[key];
  if (!resource) notFound();
  const { supabase } = await requireAdmin(resource.role);
  const { data, error } = await supabase.from(resource.table).select("*")
    .order(resource.order!.column, { ascending: resource.order!.ascending });
  if (error) throw new Error(error.message);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{resource.title}</h1>
        <Link className={button} href={`/admin/konten/${key}/baru`}>Tambah</Link>
      </div>
      <ul className={`${card} divide-y divide-slate-200`}>
        {data.length === 0 && <li>Belum ada data.</li>}
        {data.map((row) => (
          <li key={row.id} className="flex justify-between gap-4 py-2">
            <Link className="font-medium text-blue-700" href={`/admin/konten/${key}/${row.id}`}>{row[resource.titleColumn!]}</Link>
            <span className="text-sm text-slate-500">
              {row.status ?? ("is_active" in row ? (row.is_active ? "aktif" : "nonaktif") : `urutan ${row.sort_order}`)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
