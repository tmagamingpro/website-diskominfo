import { SiteLoading } from "@/components/layout/SiteLoading";

export default function Loading() {
  return (
    <main className="loading-screen" aria-busy="true">
      <SiteLoading />
    </main>
  );
}
