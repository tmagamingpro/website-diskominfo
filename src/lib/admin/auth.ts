import "server-only";
import { redirect } from "next/navigation";
import { cache } from "react";
import { createSessionClient } from "@/lib/supabase/server";

export type Role = "superadmin" | "editor";
export type AdminUser = { id: string; name: string; email: string; role: Role };

export const getAdmin = cache(async (): Promise<AdminUser | null> => {
  const supabase = await createSessionClient();
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims) return null;
  const { data: admin } = await supabase
    .from("admin_users")
    .select("id, name, email, role")
    .eq("id", data.claims.sub)
    .eq("is_active", true)
    .maybeSingle<AdminUser>();
  return admin;
});

// Panggil di SETIAP halaman dan server action admin.
export async function requireAdmin(role?: Role) {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  if (role === "superadmin" && admin.role !== "superadmin") redirect("/admin");
  return { admin, supabase: await createSessionClient() };
}
