import Link from "next/link";
import { card } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin/auth";

export default async function DashboardPage() {
  const { supabase } = await requireAdmin();
  const count = async (table: string, column: string, value: string) =>
    (await supabase.from(table).select("id", { count: "exact", head: true }).eq(column, value)).count ?? 0;
  const stats = [
    ["Artikel terbit", await count("articles", "status", "published"), "/admin/konten/artikel"],
    ["Artikel draft", await count("articles", "status", "draft"), "/admin/konten/artikel"],
    ["Pesan baru", await count("contact_messages", "status", "baru"), "/admin/pesan"],
  ] as const;

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {stats.map(([label, value, href]) => (
        <Link key={label} href={href} className={card}>
          <span className="block text-3xl font-bold">{value}</span>{label}
        </Link>
      ))}
    </div>
  );
}
