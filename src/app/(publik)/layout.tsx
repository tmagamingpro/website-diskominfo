import type { ReactNode } from "react";
import { Navbar } from "@/components/layout/navbar/Navbar";
import { PageReadyGate } from "@/components/layout/PageReadyGate";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <PageReadyGate>
      <Navbar />
      {children}
    </PageReadyGate>
  );
}
