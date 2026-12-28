const programs = Array.from({ length: 6 }, (_, index) => index + 1);

export function ProgramGrid() {
  return (
    <section
      className="program-section section-wrap"
      id="program"
      aria-labelledby="program-title"
    >
      <div className="section-heading centered">
        <span className="eyebrow">Agenda dan inisiatif</span>
        <h2 id="program-title">Program</h2>
        <span className="heading-rule" />
      </div>
      <div className="program-grid">
        {programs.map((program) => (
          <article className="program-card" key={program}>
            <span className="program-orbit" aria-hidden="true" />
            <span className="program-status">
              Program {String(program).padStart(2, "0")}
            </span>
            <p>Belum ada konten.</p>
          </article>
        ))}
      </div>
    </section>
  );
}
