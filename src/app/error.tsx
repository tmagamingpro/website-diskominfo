"use client";

export default function Error({
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <main className="error-page">
      <div className="error-card">
        <span className="error-eyebrow">Terjadi kendala</span>
        <h1>Halaman belum dapat ditampilkan</h1>
        <p>Silakan coba muat ulang halaman. Jika kendala berlanjut, coba lagi beberapa saat kemudian.</p>
        <button className="error-retry" type="button" onClick={retry}>
          Coba lagi
        </button>
      </div>
    </main>
  );
}
