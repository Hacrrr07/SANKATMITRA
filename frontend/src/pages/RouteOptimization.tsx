import { useState } from "react";
import {
  Navigation,
  Route,
  RefreshCw,
  AlertTriangle,
} from "lucide-react";

import { API_BASE_URL } from "../services/api";

interface RouteResult {
  route: string[];
  total_distance_km: number;
  status: string;
  mode: string;
}

function RouteOptimization() {
  const [startLocation, setStartLocation] = useState("Bhubaneswar");
  const [destination, setDestination] = useState("Puri");

  const [result, setResult] = useState<RouteResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const locations = [
    "Bhubaneswar",
    "Cuttack",
    "Jajpur",
    "Puri",
    "Khurda",
    "Paradip",
  ];

  const optimizeRoute = async () => {
    try {
      setLoading(true);
      setError("");
      setResult(null);

      if (startLocation === destination) {
        setError("Starting location and destination must be different.");
        return;
      }

      const params = new URLSearchParams({
        start_location: startLocation,
        destination: destination,
      });

      const response = await fetch(
        `${API_BASE_URL}/api/routes/optimize?${params}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Route optimization failed.");
      }

      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to connect to the backend."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 text-white">

      <div>
        <h1 className="text-3xl font-bold">
          Route Optimization
        </h1>

        <p className="mt-2 text-slate-400">
          Simulated shortest-route calculation using NetworkX
        </p>
      </div>

      <div className="rounded-lg border border-amber-600 bg-amber-950/40 p-4 text-sm text-amber-200">
        Prototype notice: Routes and distances use a simulated
        road network. They are not verified navigation data.
      </div>

      <div className="rounded-xl border border-slate-700 bg-slate-800 p-6">

        <h2 className="mb-5 flex items-center gap-2 text-xl font-bold">
          <Navigation size={22} />
          Calculate a Route
        </h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Starting Location
            </label>

            <select
              value={startLocation}
              onChange={(e) => setStartLocation(e.target.value)}
              className="w-full rounded-lg border border-slate-600 bg-slate-900 p-3 text-white"
            >
              {locations.map((location) => (
                <option key={location} value={location}>
                  {location}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Destination
            </label>

            <select
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full rounded-lg border border-slate-600 bg-slate-900 p-3 text-white"
            >
              {locations.map((location) => (
                <option key={location} value={location}>
                  {location}
                </option>
              ))}
            </select>
          </div>

        </div>

        <button
          onClick={optimizeRoute}
          disabled={loading}
          className="mt-6 flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? (
            <RefreshCw size={18} className="animate-spin" />
          ) : (
            <Route size={18} />
          )}

          {loading ? "Calculating..." : "Optimize Route"}
        </button>

        {error && (
          <div className="mt-5 flex items-center gap-2 rounded-lg bg-red-900/40 p-4 text-red-300">
            <AlertTriangle size={18} />
            {error}
          </div>
        )}

      </div>

      {result && (
        <div className="rounded-xl border border-green-700 bg-slate-800 p-6">

          <h2 className="mb-5 text-xl font-bold text-green-400">
            Route Calculation Result
          </h2>

          <div className="mb-5 grid grid-cols-1 gap-4 md:grid-cols-2">

            <div className="rounded-lg bg-slate-900 p-4">
              <p className="text-sm text-slate-400">
                Total Distance
              </p>

              <h3 className="mt-2 text-3xl font-bold">
                {result.total_distance_km} km
              </h3>
            </div>

            <div className="rounded-lg bg-slate-900 p-4">
              <p className="text-sm text-slate-400">
                Calculation Status
              </p>

              <h3 className="mt-2 text-xl font-bold text-green-400">
                {result.status}
              </h3>
            </div>

          </div>

          <h3 className="mb-3 font-semibold">
            Calculated Route
          </h3>

          <div className="flex flex-wrap items-center gap-2">

            {result.route.map((location, index) => (
              <div key={`${location}-${index}`} className="flex items-center gap-2">

                <span className="rounded-lg border border-blue-500 bg-blue-950 px-3 py-2">
                  {location}
                </span>

                {index !== result.route.length - 1 && (
                  <span className="text-blue-400">→</span>
                )}

              </div>
            ))}

          </div>

          <p className="mt-5 text-xs text-slate-400">
            This is a simulated shortest-distance result.
            It does not account for live traffic, road closures,
            or real-world emergency conditions.
          </p>

        </div>
      )}

    </div>
  );
}

export default RouteOptimization;