import { useEffect, useState } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const location = [19.0054976, 73.1193442];

export function LocationMap() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="absolute inset-0 bg-muted/40" />;
  }

  return (
    <MapContainer center={location} zoom={17} scrollWheelZoom={false} className="absolute inset-0 h-full w-full">
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <CircleMarker
        center={location}
        radius={12}
        pathOptions={{ color: "#d6b46a", fillColor: "#d6b46a", fillOpacity: 0.9 }}
      >
        <Popup>
          Trio Delight Cafe
          <br />
          2449+5P New Panvel East, Panvel, Navi Mumbai, Maharashtra 410206
        </Popup>
      </CircleMarker>
    </MapContainer>
  );
}
