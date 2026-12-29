import { Icon } from "@/components/ui/Icon";

type WeatherWidgetProps = {
  location: string;
  temperature: number;
  condition: string;
};

export function WeatherWidget({
  location,
  temperature,
  condition,
}: WeatherWidgetProps) {
  return (
    <div
      className="weather-widget"
      aria-label={`Cuaca simulasi Kecamatan ${location}, ${temperature} derajat, ${condition}`}
    >
      <Icon name="cloud" size={28} />
      <span>
        <strong>{temperature}°C</strong>
        <small>{condition}</small>
      </span>
    </div>
  );
}
