import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/navbar/Navbar";
import { PageReadyGate } from "@/components/layout/PageReadyGate";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <PageReadyGate>
      <Navbar />
      {children}
      <Footer />
    </PageReadyGate>
  );
}
