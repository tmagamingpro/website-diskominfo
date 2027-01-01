import Link from "next/link";
import { card } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin/auth";

export default async function MessagesPage() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("contact_messages")
    .select("id, name, subject, status, created_at").order("created_at", { ascending: false }).limit(200);
  if (error) throw new Error(error.message);

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">Pesan masuk</h1>
      <ul className={`${card} divide-y divide-slate-200`}>
        {data.length === 0 && <li>Belum ada pesan.</li>}
        {data.map((m) => (
          <li key={m.id} className="flex justify-between gap-4 py-2">
            <Link className="font-medium text-blue-700" href={`/admin/pesan/${m.id}`}>{m.name}: {m.subject || "(tanpa judul)"}</Link>
            <span className="text-sm text-slate-500">{m.status} · {new Date(m.created_at).toLocaleDateString("id-ID", { timeZone: "Asia/Jakarta" })}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
