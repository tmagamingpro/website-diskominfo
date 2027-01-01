import { notFound } from "next/navigation";
import { RecordForm } from "@/components/admin/Forms";
import { saveRecord } from "@/lib/admin/actions";
import { requireAdmin } from "@/lib/admin/auth";
import { settingsPages } from "@/lib/admin/resources";

export default async function SettingsPage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const resource = settingsPages[page];
  if (!resource) notFound();
  const { supabase } = await requireAdmin(resource.role);
  const { data, error } = await supabase.from(resource.table).select("*").eq("id", 1).maybeSingle();
  if (error) throw new Error(error.message);

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">{resource.title}</h1>
      <RecordForm key={page} action={saveRecord.bind(null, "pengaturan", page, null)} fields={resource.fields} initial={data ?? {}} />
    </div>
  );
}
