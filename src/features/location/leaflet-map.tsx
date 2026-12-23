"use client";

import dynamic from "next/dynamic";

const LeafletMapView = dynamic(() => import("./leaflet-map-view").then((module) => module.LeafletMapView), {
  ssr: false,
  loading: () => <div className="h-full min-h-72 animate-pulse rounded-2xl bg-cream-100" aria-label="Memuat peta" />,
});

export function LeafletMap() {
  return <LeafletMapView />;
}
