import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/navbar/Navbar";
import { PageReadyGate } from "@/components/layout/PageReadyGate";
import { getSettings } from "@/lib/repositories/content-repository";

// Halaman publik diperbarui paling lama tiap 60 detik (dan langsung setelah admin menyimpan).
export const revalidate = 60;

export default async function PublicLayout({ children }: { children: ReactNode }) {
  const settings = await getSettings();

  return (
    <>
      <PageReadyGate>
        <Navbar logoUrl={settings.logo_url} />
        {children}
      </PageReadyGate>
      <Footer />
    </>
  );
}
