import { MissionCard } from "@/components/profile/MissionCard";
import { getMissions, getProfile } from "@/lib/repositories/content-repository";

export async function VisionMissionSection() {
  const [profile, missions] = await Promise.all([getProfile(), getMissions()]);

  return (
    <section className="vision-section" aria-labelledby="vision-title">
      <div className="vision-banner">
        <span className="vision-kicker" id="vision-title">
          Visi Dinas Komunikasi, Informatika, Statistik dan Persandian
        </span>
        <strong>{profile.vision}</strong>
        <span className="vision-tagline">Dengan Tagline: {profile.tagline}</span>
      </div>
      <div className="missions-heading">
        <h2>{missions.length} MISI UTAMA</h2>
        <p>Visi tersebut diwujudkan melalui {missions.length} misi strategis:</p>
      </div>
      <div className="missions-grid">
        {missions.map((mission, index) => (
          <MissionCard
            mission={{ ...mission, number: String(index + 1).padStart(2, "0") }}
            key={mission.id}
          />
        ))}
      </div>
    </section>
  );
}
