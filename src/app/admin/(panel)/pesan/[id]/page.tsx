import { notFound } from "next/navigation";
import { DeleteButton, MessageForm } from "@/components/admin/Forms";
import { card } from "@/components/admin/ui";
import { deleteMessage, updateMessage } from "@/lib/admin/actions";
import { requireAdmin } from "@/lib/admin/auth";

export default async function MessagePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { admin, supabase } = await requireAdmin();
  const { data: m } = await supabase.from("contact_messages").select("*").eq("id", id).maybeSingle();
  if (!m) notFound();

  return (
    <div className={`${card} flex max-w-2xl flex-col gap-4`}>
      <h1 className="text-xl font-bold">{m.subject || "(tanpa judul)"}</h1>
      <p>{m.name} · {m.email} · {m.phone}<br />
        <span className="text-sm text-slate-500">{new Date(m.created_at).toLocaleString("id-ID", { timeZone: "Asia/Jakarta" })} WIB</span></p>
      <p className="whitespace-pre-wrap">{m.message}</p>
      <MessageForm action={updateMessage.bind(null, id)} status={m.status} note={m.internal_note} />
      {admin.role === "superadmin" && <DeleteButton action={deleteMessage.bind(null, id)} />}
    </div>
  );
}
