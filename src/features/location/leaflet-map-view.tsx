"use client";

import L from "leaflet";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import type { LatLngExpression } from "leaflet";

// Point on Jalan Cengkeh in Tulusrejo; public street data does not resolve house number 8.
const outletPosition: LatLngExpression = [-7.94555, 112.62109];
const outletIcon = L.divIcon({
  className: "pizzanomaly-map-marker",
  html: "<span></span>",
  iconSize: [32, 38],
  iconAnchor: [16, 36],
});

export function LeafletMapView() {
  return (
    <MapContainer center={outletPosition} zoom={17} scrollWheelZoom={false} className="h-full min-h-72 w-full rounded-2xl" aria-label="Peta lokasi outlet PizzAnomaly">
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={outletPosition} icon={outletIcon}>
        <Popup>PizzAnomaly — Jl. Cengkeh No. 8</Popup>
      </Marker>
    </MapContainer>
  );
}
