import { LoginForm } from "@/components/admin/Forms";
import { login } from "@/lib/admin/actions";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      {isSupabaseConfigured ? <LoginForm action={login} /> : <p>Supabase belum dikonfigurasi. Isi file .env.local.</p>}
    </main>
  );
}
