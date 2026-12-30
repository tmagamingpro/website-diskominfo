"use client";

import { useEffect, useRef } from "react";
import type { LeafletMap as LeafletMapInstance } from "leaflet";
import { useMarkMapReady } from "@/components/layout/PageReadyGate";

const OFFICE_COORDINATES: [number, number] = [-3.6550, 103.7769];

export function LeafletOfficeMap() {
  const mapElementRef = useRef<HTMLDivElement>(null);
  const markMapReady = useMarkMapReady();

  useEffect(() => {
    let map: LeafletMapInstance | undefined;
    let disposed = false;

    async function initializeMap() {
      const { LeafletMap, Marker, TileLayer } = await import("leaflet");
      const mapElement = mapElementRef.current;

      if (disposed || !mapElement) return;

      map = new LeafletMap(mapElement).setView(OFFICE_COORDINATES, 17);

      new TileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map);

      new Marker(OFFICE_COORDINATES, {
        title: "Kantor Diskominfo-SP Kabupaten Muara Enim",
        alt: "Lokasi kantor Diskominfo-SP Kabupaten Muara Enim",
      })
        .bindPopup("Kantor Diskominfo-SP Kabupaten Muara Enim")
        .addTo(map);

      markMapReady?.();
    }

    void initializeMap();

    return () => {
      disposed = true;
      map?.remove();
    };
  }, [markMapReady]);

  return (
    <div
      className="leaflet-office-map"
      ref={mapElementRef}
      role="region"
      aria-label="Peta interaktif lokasi kantor Diskominfo-SP Kabupaten Muara Enim"
    />
  );
}
