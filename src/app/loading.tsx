export default function Loading() {
  return (
    <main className="loading-screen" aria-busy="true">
      <div className="loading-card" role="status" aria-live="polite">
        <span className="loading-mark" aria-hidden="true">
          <span />
        </span>
        <span className="loading-copy">
          <strong>Portal Resmi DISKOMINFOSP</strong>
          <small>Memuat informasi Kabupaten Muara Enim...</small>
        </span>
        <span className="loading-spinner" aria-hidden="true" />
      </div>
    </main>
  );
}
