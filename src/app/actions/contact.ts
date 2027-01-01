"use server";

import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { createAdminClient } from "@/lib/supabase/admin";
import { isSupabaseConfigured } from "@/lib/supabase/env";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendContactMessage(formData: FormData): Promise<{ error?: string }> {
  const field = (name: string) => String(formData.get(name) ?? "").trim();
  if (field("website")) return {}; // bot: pura-pura berhasil

  const message = {
    name: field("name"),
    email: field("email"),
    phone: field("phone"),
    subject: field("subject"),
    message: field("message"),
  };

  if (!message.name || message.name.length > 100) return { error: "Nama wajib diisi (maks. 100 karakter)." };
  if (!emailPattern.test(message.email) || message.email.length > 200) return { error: "Email tidak valid." };
  if (!/^[0-9]{8,15}$/.test(message.phone)) return { error: "Nomor telepon harus 8–15 angka." };
  if (message.subject.length > 150) return { error: "Judul pesan maksimal 150 karakter." };
  if (!message.message || message.message.length > 3000) return { error: "Pesan wajib diisi (maks. 3000 karakter)." };
  if (!isSupabaseConfigured || !process.env.SUPABASE_SECRET_KEY) return { error: "Pengiriman pesan belum aktif." };

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const ip_hash = createHash("sha256").update(`${ip}:${process.env.SUPABASE_SECRET_KEY}`).digest("hex");
  const supabase = createAdminClient();

  // Maksimal 3 pesan per 10 menit dari satu alamat IP
  const { count, error: countError } = await supabase
    .from("contact_messages")
    .select("id", { count: "exact", head: true })
    .eq("ip_hash", ip_hash)
    .gte("created_at", new Date(Date.now() - 10 * 60_000).toISOString());
  if (countError) return { error: "Pesan gagal dikirim. Coba lagi." };
  if ((count ?? 0) >= 3) return { error: "Terlalu banyak pesan. Coba lagi beberapa menit lagi." };

  const { error } = await supabase.from("contact_messages").insert({ ...message, ip_hash });
  return error ? { error: "Pesan gagal dikirim. Coba lagi." } : {};
}
