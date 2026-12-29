import { Icon } from "@/components/ui/Icon";

type LocationDropdownProps<Location extends string> = {
  locations: readonly Location[];
  selectedLocation: Location;
  onLocationChange: (location: Location) => void;
};

export function LocationDropdown<Location extends string>({
  locations,
  selectedLocation,
  onLocationChange,
}: LocationDropdownProps<Location>) {
  return (
    <details className="nav-dropdown location-dropdown">
      <summary>
        <Icon name="pin" size={21} /> {selectedLocation}{" "}
        <Icon name="chevron" size={16} />
      </summary>
      <div className="dropdown-panel" role="group" aria-label="Pilih kecamatan">
        <span className="location-label">Kecamatan</span>
        {locations.map((location) => (
          <button
            aria-pressed={selectedLocation === location}
            className="location-option"
            key={location}
            onClick={(event) => {
              onLocationChange(location);
              const dropdown = event.currentTarget.closest("details");
              if (dropdown) dropdown.open = false;
            }}
            type="button"
          >
            {location}
          </button>
        ))}
      </div>
    </details>
  );
}
