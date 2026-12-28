import { Icon } from "@/components/ui/Icon";

export function WeatherWidget() {
  return (
    <div
      className="weather-widget"
      aria-label="Cuaca Muara Enim, 23 derajat, berawan"
    >
      <Icon name="cloud" size={28} />
      <span>
        <strong>23°C</strong>
        <small>Berawan</small>
      </span>
    </div>
  );
}
