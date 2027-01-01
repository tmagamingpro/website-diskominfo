// Membuat superadmin pertama:
// ADMIN_EMAIL=... ADMIN_PASSWORD=... ADMIN_NAME=... node --env-file=.env.local scripts/create-admin.mjs
import { createClient } from "@supabase/supabase-js";

const { NEXT_PUBLIC_SUPABASE_URL: url, SUPABASE_SECRET_KEY: key, ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_NAME } = process.env;
if (!url || !key || !ADMIN_EMAIL || !ADMIN_NAME || (ADMIN_PASSWORD ?? "").length < 10) {
  console.error("Lengkapi .env.local, ADMIN_EMAIL, ADMIN_NAME, dan ADMIN_PASSWORD (min. 10 karakter).");
  process.exit(1);
}
const supabase = createClient(url, key, { auth: { persistSession: false } });
const { data, error } = await supabase.auth.admin.createUser({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD, email_confirm: true });
if (error) throw error;
const result = await supabase.from("admin_users").insert({ id: data.user.id, name: ADMIN_NAME, email: ADMIN_EMAIL.toLowerCase(), role: "superadmin" });
if (result.error) {
  await supabase.auth.admin.deleteUser(data.user.id);
  throw result.error;
}
console.log("Superadmin dibuat:", ADMIN_EMAIL);
