import Image from "next/image";
import { getWelcome } from "@/lib/repositories/content-repository";
import { Icon } from "@/components/ui/Icon";
import { WaveDivider } from "@/components/ui/WaveDivider";

export async function KataPengantar() {
  const welcome = await getWelcome();

  return (
    <section className="welcome-section" aria-labelledby="welcome-title">
      <WaveDivider />
      <div className="welcome-inner">
        <article className="welcome-message">
          <h2 id="welcome-title">Kata Pengantar</h2>
          {welcome.body.split(/\n\s*\n/).filter(Boolean).map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
          <span className="welcome-signature">{welcome.closing}</span>
        </article>
        <aside className="leader-card">
          <div className="leader-portrait">
            <div className="portrait-halo">
              {welcome.photo_url ? (
                <Image
                  src={welcome.photo_url}
                  alt={welcome.leader_name}
                  width={160}
                  height={160}
                  className="h-full w-full rounded-full object-cover"
                />
              ) : (
                <Icon name="user" size={82} />
              )}
            </div>
            <span className="portrait-caption">{welcome.leader_title}</span>
          </div>
          <strong>{welcome.leader_name}</strong>
        </aside>
      </div>
    </section>
  );
}
