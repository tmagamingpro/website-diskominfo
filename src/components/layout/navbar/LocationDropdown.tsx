"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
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
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (dropdownRef.current) dropdownRef.current.open = false;
  }, [pathname]);

  useEffect(() => {
    function closeWhenClickedOutside(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        dropdownRef.current.open = false;
      }
    }

    document.addEventListener("pointerdown", closeWhenClickedOutside);
    return () =>
      document.removeEventListener("pointerdown", closeWhenClickedOutside);
  }, []);

  return (
    <details className="nav-dropdown location-dropdown" ref={dropdownRef}>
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
            onClick={() => {
              onLocationChange(location);
              if (dropdownRef.current) dropdownRef.current.open = false;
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
