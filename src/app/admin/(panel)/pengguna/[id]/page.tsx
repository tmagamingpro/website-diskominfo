import { notFound } from "next/navigation";
import { DeleteButton, UserForm } from "@/components/admin/Forms";
import { deleteUser, saveUser } from "@/lib/admin/actions";
import { requireAdmin } from "@/lib/admin/auth";

export default async function UserPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { admin, supabase } = await requireAdmin("superadmin");
  const isNew = id === "baru";
  const user = isNew ? null : (await supabase.from("admin_users").select("*").eq("id", id).maybeSingle()).data;
  if (!isNew && !user) notFound();

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">{isNew ? "Tambah" : "Edit"} admin</h1>
      <UserForm action={saveUser.bind(null, isNew ? null : id)} user={user ?? undefined} isSelf={id === admin.id} />
      {!isNew && id !== admin.id && <DeleteButton action={deleteUser.bind(null, id)} />}
    </div>
  );
}
