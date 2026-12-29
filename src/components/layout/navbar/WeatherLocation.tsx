"use client";

import { useState } from "react";
import { LocationDropdown } from "./LocationDropdown";
import { WeatherWidget } from "./WeatherWidget";

const locations = [
  "Muara Enim",
  "Belimbing",
  "Benakat",
  "Belida Darat",
] as const;

type LocationName = (typeof locations)[number];

const weatherByLocation: Record<
  LocationName,
  { temperature: number; condition: string }
> = {
  "Muara Enim": { temperature: 23, condition: "Berawan" },
  Belimbing: { temperature: 25, condition: "Cerah berawan" },
  Benakat: { temperature: 24, condition: "Hujan ringan" },
  "Belida Darat": { temperature: 26, condition: "Cerah" },
};

export function WeatherLocation() {
  const [selectedLocation, setSelectedLocation] = useState<LocationName>(
    locations[0],
  );
  const weather = weatherByLocation[selectedLocation];

  return (
    <>
      <WeatherWidget
        location={selectedLocation}
        temperature={weather.temperature}
        condition={weather.condition}
      />
      <LocationDropdown
        locations={locations}
        selectedLocation={selectedLocation}
        onLocationChange={setSelectedLocation}
      />
    </>
  );
}
