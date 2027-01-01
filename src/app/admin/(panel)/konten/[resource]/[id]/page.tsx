import { notFound } from "next/navigation";
import { DeleteButton, RecordForm } from "@/components/admin/Forms";
import { deleteRecord, saveRecord } from "@/lib/admin/actions";
import { requireAdmin } from "@/lib/admin/auth";
import { isoToWib } from "@/lib/admin/parse";
import { resources } from "@/lib/admin/resources";

export default async function EditPage({ params }: { params: Promise<{ resource: string; id: string }> }) {
  const { resource: key, id } = await params;
  const resource = resources[key];
  if (!resource) notFound();
  const { supabase } = await requireAdmin(resource.role);
  const isNew = id === "baru";
  let initial: Record<string, unknown> = { is_active: true, status: "draft", sort_order: 0 };
  if (!isNew) {
    const { data } = await supabase.from(resource.table).select("*").eq("id", id).maybeSingle();
    if (!data) notFound();
    initial = data.published_at ? { ...data, published_at: isoToWib(data.published_at) } : data;
  }

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">{isNew ? "Tambah" : "Edit"} {resource.title}</h1>
      <RecordForm action={saveRecord.bind(null, "konten", key, isNew ? null : id)} fields={resource.fields} initial={initial} />
      {!isNew && <DeleteButton action={deleteRecord.bind(null, key, id)} />}
    </div>
  );
}
