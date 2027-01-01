"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { createSessionClient } from "@/lib/supabase/server";
import { getAdmin, requireAdmin } from "./auth";
import { parseFields, slugify } from "./parse";
import { resources, settingsPages } from "./resources";
import { removeImages, uploadImage } from "./storage";

export type FormState = { error?: string; success?: string; values?: Record<string, string> };

const keep = (formData: FormData) =>
  Object.fromEntries(
    [...formData].filter(([k, v]) => typeof v === "string" && k !== "password"),
  ) as Record<string, string>;

export async function login(_: FormState, formData: FormData): Promise<FormState> {
  const supabase = await createSessionClient();
  const email = String(formData.get("email") ?? "").trim();
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password: String(formData.get("password") ?? ""),
  });
  if (error) return { error: "Email atau kata sandi salah.", values: { email } };
  if (!(await getAdmin())) {
    await supabase.auth.signOut();
    return { error: "Akun ini tidak aktif atau bukan admin.", values: { email } };
  }
  redirect("/admin");
}

export async function logout() {
  const supabase = await createSessionClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

function find(kind: "konten" | "pengaturan", key: string) {
  const resource = (kind === "konten" ? resources : settingsPages)[key];
  if (!resource) throw new Error("Data tidak dikenal");
  return resource;
}

export async function saveRecord(
  kind: "konten" | "pengaturan",
  key: string,
  id: string | null,
  _: FormState,
  formData: FormData,
): Promise<FormState> {
  const resource = find(kind, key);
  const { supabase } = await requireAdmin(resource.role);
  const fail = (error: string): FormState => ({ error, values: keep(formData) });
  const rowId = resource.single ? 1 : id;

  const parsed = parseFields(resource.fields, formData);
  if (!parsed.values) return fail(parsed.error);
  const values = parsed.values;

  let old: Record<string, unknown> = {};
  if (rowId !== null) {
    const { data } = await supabase.from(resource.table).select("*").eq("id", rowId).maybeSingle();
    if (!data && !resource.single) return fail("Data tidak ditemukan.");
    old = data ?? {};
  }

  if (key === "artikel") {
    values.slug = slugify(String(values.slug || values.title));
    if (!values.slug) return fail("Slug tidak bisa dibuat dari judul ini. Isi slug secara manual.");
    if (values.status === "published" && !values.published_at)
      values.published_at = (old.published_at as string | null) ?? new Date().toISOString();
  }

  const uploaded: string[] = [];
  const replaced: unknown[] = [];
  for (const field of resource.fields.filter((f) => f.type === "image")) {
    const file = formData.get(field.name);
    if (file instanceof File && file.size > 0) {
      const result = await uploadImage(supabase, file);
      if (!result.url) {
        await removeImages(supabase, uploaded);
        return fail(result.error!);
      }
      values[field.name] = result.url;
      uploaded.push(result.url);
      replaced.push(old[field.name]);
    } else if (formData.get(`${field.name}__remove`) === "on") {
      values[field.name] = null;
      replaced.push(old[field.name]);
    }
  }

  if (key === "artikel" && values.status === "published") {
    const cover = "image_url" in values ? values.image_url : old.image_url;
    if (!cover || !values.image_alt) {
      await removeImages(supabase, uploaded);
      return fail("Artikel terbit wajib punya gambar sampul dan teks alternatif.");
    }
  }

  const query = resource.single
    ? supabase.from(resource.table).upsert({ id: 1, ...values })
    : rowId === null
      ? supabase.from(resource.table).insert(values)
      : supabase.from(resource.table).update(values).eq("id", rowId);
  const { error } = await query.select("id").single();
  if (error) {
    await removeImages(supabase, uploaded);
    return fail(error.code === "23505" ? "Slug sudah dipakai. Gunakan slug lain." : `Gagal menyimpan: ${error.message}`);
  }

  await removeImages(supabase, replaced);
  revalidatePath("/", "layout");
  if (resource.single) return { success: "Tersimpan." };
  redirect(`/admin/konten/${key}`);
}

export async function deleteRecord(key: string, id: string) {
  const resource = find("konten", key);
  const { supabase } = await requireAdmin(resource.role);
  const { data, error } = await supabase.from(resource.table).delete().eq("id", id).select("*").single();
  if (error) throw new Error(`Gagal menghapus: ${error.message}`);
  await removeImages(supabase, [data.image_url]);
  revalidatePath("/", "layout");
  redirect(`/admin/konten/${key}`);
}

export async function updateMessage(id: string, _: FormState, formData: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin();
  const status = String(formData.get("status"));
  const internal_note = String(formData.get("internal_note") ?? "").slice(0, 2000);
  if (!["baru", "diproses", "selesai", "arsip"].includes(status)) return { error: "Status tidak valid." };
  const { error } = await supabase.from("contact_messages").update({ status, internal_note }).eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/admin/pesan", "layout");
  return { success: "Tersimpan.", values: { status, internal_note } };
}

export async function deleteMessage(id: string) {
  const { supabase } = await requireAdmin("superadmin");
  const { error } = await supabase.from("contact_messages").delete().eq("id", id);
  if (error) throw new Error(error.message);
  redirect("/admin/pesan");
}

export async function saveUser(id: string | null, _: FormState, formData: FormData): Promise<FormState> {
  const { admin } = await requireAdmin("superadmin");
  const fail = (error: string): FormState => ({ error, values: keep(formData) });
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const isSelf = id === admin.id;
  // Akun sendiri tidak bisa diturunkan/dinonaktifkan, jadi selalu ada minimal 1 superadmin.
  const role = isSelf ? admin.role : String(formData.get("role"));
  const is_active = isSelf || formData.get("is_active") === "on";

  if (!name || name.length > 100) return fail("Nama wajib diisi (maks. 100 karakter).");
  if (role !== "superadmin" && role !== "editor") return fail("Peran tidak valid.");
  if ((!id || password) && password.length < 10) return fail("Kata sandi minimal 10 karakter.");

  const service = createAdminClient();
  if (!id) {
    const { data, error } = await service.auth.admin.createUser({ email, password, email_confirm: true });
    if (error) return fail(`Gagal membuat akun: ${error.message}`);
    const insert = await service.from("admin_users").insert({ id: data.user.id, name, email, role, is_active });
    if (insert.error) {
      await service.auth.admin.deleteUser(data.user.id);
      return fail(insert.error.message);
    }
  } else {
    const { error } = await service.from("admin_users").update({ name, role, is_active }).eq("id", id).select("id").single();
    if (error) return fail(error.message);
    if (password) {
      const result = await service.auth.admin.updateUserById(id, { password });
      if (result.error) return fail(result.error.message);
    }
  }
  redirect("/admin/pengguna");
}

export async function deleteUser(id: string) {
  const { admin } = await requireAdmin("superadmin");
  if (id === admin.id) throw new Error("Tidak bisa menghapus akun sendiri");
  const { error } = await createAdminClient().auth.admin.deleteUser(id);
  if (error) throw new Error(error.message);
  redirect("/admin/pengguna");
}
