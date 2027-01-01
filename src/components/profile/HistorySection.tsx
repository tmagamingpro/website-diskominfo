import { getProfile } from "@/lib/repositories/content-repository";

export async function HistorySection() {
  const { history } = await getProfile();

  return (
    <section className="history-section" aria-labelledby="history-title">
      <div className="history-heading-card">
        <p>Sejarah DISKOMINFOSP Muara Enim</p>
        <h1 id="history-title">
          Dinas Komunikasi, Informatika, Statistik dan Persandian
        </h1>
      </div>
      <div className="history-copy">
        {history.split(/\n\s*\n/).filter(Boolean).map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
