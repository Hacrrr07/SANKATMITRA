import {
  useEffect,
  useState,
  type FormEvent,
} from "react";

import {
  PlusCircle,
  Trash2,
  RefreshCw,
  Activity,
} from "lucide-react";

import StatusBadge from "../components/StatusBadge";

interface Simulation {
  id: number;
  emergency_type: string;
  location: string;
  severity: string;
  status: string;
}

const API_URL = "http://127.0.0.1:8000";

function SimulationCentre() {
  const [simulations, setSimulations] = useState<Simulation[]>([]);

  const [emergencyType, setEmergencyType] = useState("Flood");
  const [location, setLocation] = useState("");
  const [severity, setSeverity] = useState("Medium");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch simulations
  const fetchSimulations = async () => {
    try {
      setError("");

      const response = await fetch(`${API_URL}/api/simulations`);

      if (!response.ok) {
        throw new Error("Unable to fetch simulations.");
      }

      const data = await response.json();
      setSimulations(data);
    } catch {
      setError("Backend connection failed. Check whether the server is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSimulations();
  }, []);

  // Create simulation
  const handleAddSimulation = async (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!location.trim()) {
      setError("Please enter a simulation location.");
      return;
    }

    try {
      setError("");

      const response = await fetch(`${API_URL}/api/simulations`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          emergency_type: emergencyType,
          location,
          severity,
          status: "Recorded",
        }),
      });

      if (!response.ok) {
        throw new Error("Unable to create simulation.");
      }

      setLocation("");
      setEmergencyType("Flood");
      setSeverity("Medium");

      await fetchSimulations();
    } catch {
      setError("Could not create simulation. Please try again.");
    }
  };

  // Update simulation status
  const updateSimulation = async (simulation: Simulation) => {
    const newStatus =
      simulation.status === "Recorded" ? "Reviewed" : "Recorded";

    try {
      setError("");

      const response = await fetch(
        `${API_URL}/api/simulations/${simulation.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status: newStatus,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Unable to update simulation.");
      }

      await fetchSimulations();
    } catch {
      setError("Could not update simulation status.");
    }
  };

  // Delete simulation
  const deleteSimulation = async (id: number) => {
    if (!window.confirm("Delete this simulation record?")) {
      return;
    }

    try {
      setError("");

      const response = await fetch(
        `${API_URL}/api/simulations/${id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Unable to delete simulation.");
      }

      await fetchSimulations();
    } catch {
      setError("Could not delete simulation.");
    }
  };

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">
            Simulation Centre
          </h1>

          <p className="mt-2 text-slate-400">
            Create and manage simulated emergency scenarios.
          </p>
        </div>

        <button
          onClick={fetchSimulations}
          className="flex items-center gap-2 rounded-lg bg-slate-700 px-4 py-2 text-white hover:bg-slate-600"
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {/* Demo Notice */}
      <div className="rounded-lg border border-yellow-500/30 bg-yellow-500/10 p-3 text-sm text-yellow-300">
        SIMULATION MODE: All scenarios and records are fictional test data.
        This module does not trigger real emergency responses.
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
          {error}
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

        <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">
          <Activity size={25} className="mb-3 text-blue-400" />
          <p className="text-sm text-slate-400">Total Simulations</p>
          <h2 className="mt-2 text-3xl font-bold text-white">
            {simulations.length}
          </h2>
        </div>

        <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">
          <Activity size={25} className="mb-3 text-green-400" />
          <p className="text-sm text-slate-400">Recorded</p>
          <h2 className="mt-2 text-3xl font-bold text-white">
            {simulations.filter((s) => s.status === "Recorded").length}
          </h2>
        </div>

        <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">
          <Activity size={25} className="mb-3 text-purple-400" />
          <p className="text-sm text-slate-400">Reviewed</p>
          <h2 className="mt-2 text-3xl font-bold text-white">
            {simulations.filter((s) => s.status === "Reviewed").length}
          </h2>
        </div>

      </div>

      {/* Create Simulation Form */}
      <div className="rounded-xl border border-slate-700 bg-slate-800 p-6">

        <h2 className="mb-5 flex items-center gap-2 text-xl font-semibold text-white">
          <PlusCircle size={22} className="text-blue-400" />
          Create Emergency Simulation
        </h2>

        <form
          onSubmit={handleAddSimulation}
          className="grid grid-cols-1 gap-4 md:grid-cols-2"
        >

          <select
            value={emergencyType}
            onChange={(e) => setEmergencyType(e.target.value)}
            className="rounded-lg border border-slate-600 bg-slate-900 p-3 text-white"
          >
            <option value="Flood">Flood</option>
            <option value="Fire">Fire</option>
            <option value="Cyclone">Cyclone</option>
            <option value="Road Accident">Road Accident</option>
            <option value="Earthquake">Earthquake</option>
            <option value="Other">Other</option>
          </select>

          <input
            type="text"
            placeholder="Simulation Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="rounded-lg border border-slate-600 bg-slate-900 p-3 text-white outline-none focus:border-blue-500"
            required
          />

          <select
            value={severity}
            onChange={(e) => setSeverity(e.target.value)}
            className="rounded-lg border border-slate-600 bg-slate-900 p-3 text-white md:col-span-2"
          >
            <option value="Low">Low Severity</option>
            <option value="Medium">Medium Severity</option>
            <option value="High">High Severity</option>
            <option value="Critical">Critical Severity</option>
          </select>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-500 md:col-span-2"
          >
            <PlusCircle size={18} />
            Create Simulation
          </button>

        </form>
      </div>

      {/* Simulation Records */}
      <div className="overflow-hidden rounded-xl border border-slate-700 bg-slate-800">

        <div className="border-b border-slate-700 p-5">
          <h2 className="text-xl font-semibold text-white">
            Simulation Records
          </h2>
        </div>

        {loading ? (
          <p className="p-6 text-slate-400">
            Loading simulations...
          </p>
        ) : simulations.length === 0 ? (
          <p className="p-6 text-slate-400">
            No simulations recorded yet.
          </p>
        ) : (
          <div className="overflow-x-auto">

            <table className="w-full text-left">

              <thead className="bg-slate-900 text-sm text-slate-400">
                <tr>
                  <th className="p-4">Emergency</th>
                  <th className="p-4">Location</th>
                  <th className="p-4">Severity</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>

              <tbody>

                {simulations.map((simulation) => (
                  <tr
                    key={simulation.id}
                    className="border-t border-slate-700 text-sm text-slate-300"
                  >

                    <td className="p-4 font-medium text-white">
                      {simulation.emergency_type}
                    </td>

                    <td className="p-4">
                      {simulation.location}
                    </td>

                    <td className="p-4">
                      <StatusBadge status={simulation.severity} />
                    </td>

                    <td className="p-4">
                      <StatusBadge status={simulation.status} />
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-3">

                        <button
                          onClick={() => updateSimulation(simulation)}
                          className="rounded-lg bg-blue-600/20 px-3 py-2 text-xs text-blue-300 hover:bg-blue-600/40"
                        >
                          Toggle Status
                        </button>

                        <button
                          onClick={() => deleteSimulation(simulation.id)}
                          className="rounded-lg bg-red-600/20 p-2 text-red-400 hover:bg-red-600/40"
                          title="Delete simulation"
                        >
                          <Trash2 size={17} />
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>
        )}

      </div>

    </div>
  );
}

export default SimulationCentre;