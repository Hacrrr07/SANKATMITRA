import { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";
import { RefreshCw, MapPin, AlertTriangle } from "lucide-react";

import { API_BASE_URL } from "../services/api";

interface Emergency {
  id: number;
  emergency_type: string;
  location: string;
  priority: string;
  description?: string;
  status: string;
}

// Illustrative city-level coordinates for the demo map
const cityCoordinates: Record<string, [number, number]> = {
  bhubaneswar: [20.2961, 85.8245],
  cuttack: [20.4625, 85.8830],
  jajpur: [20.8500, 86.3300],
  puri: [19.8135, 85.8312],
};

function getCoordinates(location: string) {
  const city = location.toLowerCase().trim();

  for (const key of Object.keys(cityCoordinates)) {
    if (city.includes(key)) {
      return cityCoordinates[key];
    }
  }

  return null;
}

function EmergencyMap() {
  const [emergencies, setEmergencies] = useState<Emergency[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchEmergencies = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_BASE_URL}/api/emergencies`
      );

      if (!response.ok) {
        throw new Error("Failed to load emergencies");
      }

      const data = await response.json();
      setEmergencies(data);
    } catch (err) {
      setError("Unable to connect to the backend.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmergencies();
  }, []);

  const mappedEmergencies = emergencies.filter(
    (emergency) => getCoordinates(emergency.location) !== null
  );

  const unmappedEmergencies = emergencies.filter(
    (emergency) => getCoordinates(emergency.location) === null
  );

  return (
    <div className="space-y-6 text-white">

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            Live Emergency Map
          </h1>

          <p className="mt-2 text-slate-400">
            Backend-connected emergency location overview
          </p>
        </div>

        <button
          onClick={fetchEmergencies}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 hover:bg-blue-700"
        >
          <RefreshCw size={18} />
          Refresh
        </button>
      </div>

      <div className="rounded-lg border border-amber-600 bg-amber-950/40 p-4 text-sm text-amber-200">
        Demo notice: Map markers use illustrative city-level
        coordinates, not verified incident locations. This is
        a prototype and not a real emergency dispatch system.
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

        <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">
          <p className="text-slate-400">Total Emergencies</p>
          <h2 className="mt-2 text-3xl font-bold">
            {emergencies.length}
          </h2>
        </div>

        <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">
          <p className="text-slate-400">Mapped Records</p>
          <h2 className="mt-2 text-3xl font-bold text-green-400">
            {mappedEmergencies.length}
          </h2>
        </div>

        <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">
          <p className="text-slate-400">Unmapped Records</p>
          <h2 className="mt-2 text-3xl font-bold text-yellow-400">
            {unmappedEmergencies.length}
          </h2>
        </div>

      </div>

      {loading && (
        <p className="text-slate-400">
          Loading emergency records...
        </p>
      )}

      {error && (
        <p className="rounded-lg bg-red-900/40 p-3 text-red-300">
          {error}
        </p>
      )}

      <div className="overflow-hidden rounded-xl border border-slate-700">
        <MapContainer
          center={[20.2961, 85.8245]}
          zoom={8}
          style={{ height: "480px", width: "100%" }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {mappedEmergencies.map((emergency) => {
            const coordinates = getCoordinates(emergency.location);

            if (!coordinates) return null;

            return (
              <CircleMarker
                key={emergency.id}
                center={coordinates}
                radius={10}
                pathOptions={{
                  color:
                    emergency.priority.toLowerCase() === "critical"
                      ? "#ef4444"
                      : "#f59e0b",
                  fillOpacity: 0.8,
                }}
              >
                <Popup>
                  <strong>{emergency.emergency_type}</strong>
                  <br />
                  Location: {emergency.location}
                  <br />
                  Priority: {emergency.priority}
                  <br />
                  Status: {emergency.status}
                </Popup>
              </CircleMarker>
            );
          })}
        </MapContainer>
      </div>

      <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">

        <h2 className="mb-4 flex items-center gap-2 text-xl font-bold">
          <AlertTriangle size={20} />
          Emergency Records
        </h2>

        {emergencies.length === 0 && !loading ? (
          <p className="text-slate-400">
            No emergency records found. Add one through Emergency Management.
          </p>
        ) : (
          <div className="space-y-3">
            {emergencies.map((emergency) => (
              <div
                key={emergency.id}
                className="flex flex-col justify-between gap-2 rounded-lg border border-slate-700 p-4 md:flex-row"
              >
                <div>
                  <h3 className="font-semibold">
                    {emergency.emergency_type}
                  </h3>

                  <p className="mt-1 flex items-center gap-2 text-sm text-slate-400">
                    <MapPin size={14} />
                    {emergency.location}
                  </p>

                  {!getCoordinates(emergency.location) && (
                    <p className="mt-1 text-xs text-yellow-400">
                      No illustrative map coordinates available
                    </p>
                  )}
                </div>

                <div className="text-sm">
                  <p>Priority: {emergency.priority}</p>
                  <p className="text-slate-400">
                    Status: {emergency.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

    </div>
  );
}

export default EmergencyMap;