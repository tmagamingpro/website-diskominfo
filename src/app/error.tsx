"use client";

import AnimatedContent from "@/components/ui/AnimatedContent";

export default function Error({
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <main className="error-page">
      <AnimatedContent
        className="contents"
        distance={24}
        duration={0.65}
        trigger="mount"
      >
        <div className="error-card">
          <span className="error-eyebrow">Terjadi kendala</span>
          <h1>Halaman belum dapat ditampilkan</h1>
          <p>
            Silakan coba muat ulang halaman. Jika kendala berlanjut, coba lagi
            beberapa saat kemudian.
          </p>
          <button className="error-retry" type="button" onClick={retry}>
            Coba lagi
          </button>
        </div>
      </AnimatedContent>
    </main>
  );
}
