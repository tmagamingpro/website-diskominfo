import { Icon } from "@/components/ui/Icon";
import type { IconName } from "@/components/ui/Icon";

type Mission = {
  number: string;
  icon: IconName;
  text: string;
};

export function MissionCard({ mission }: { mission: Mission }) {
  return (
    <article className={`mission-card mission-card-${mission.number}`}>
      <span className="mission-number">{mission.number}</span>
      <Icon name={mission.icon} size={42} />
      <h3>{mission.text}</h3>
    </article>
  );
}
