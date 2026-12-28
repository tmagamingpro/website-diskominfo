import { Icon } from "@/components/ui/Icon";

export function LocationDropdown() {
  return (
    <details className="nav-dropdown location-dropdown">
      <summary>
        <Icon name="pin" size={21} /> Muara Enim{" "}
        <Icon name="chevron" size={16} />
      </summary>
      <div className="dropdown-panel">
        <span className="location-label">Kabupaten</span>
        <strong>Muara Enim</strong>
        <span>Sumatera Selatan, Indonesia</span>
      </div>
    </details>
  );
}
