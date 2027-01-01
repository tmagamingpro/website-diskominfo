import { getPrograms } from "@/lib/repositories/content-repository";

export async function ProgramGrid() {
  const programs = await getPrograms();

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
          <article className="program-card" key={program.id}>
            <span className="program-orbit" aria-hidden="true" />
            <span className="program-status">{program.name}</span>
            <p>{program.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
