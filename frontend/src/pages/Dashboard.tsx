import { useEffect, useState } from "react";

import {
  Activity,
  AlertTriangle,
  Users,
  Package,
  Clock,
  MapPin,
  ShieldCheck,
  RefreshCw,
} from "lucide-react";

import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";
import { API_BASE_URL } from "../services/api";

interface Emergency {
  id: number;
  emergency_type: string;
  location: string;
  priority: string;
  description: string;
  status: string;
}

interface Team {
  id: number;
  name: string;
  team_type: string;
  location: string;
  status: string;
}

interface Resource {
  id: number;
  name: string;
  category: string;
  quantity: number;
  location: string;
  status: string;
}

function Dashboard() {
  const [emergencies, setEmergencies] = useState<Emergency[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [resources, setResources] = useState<Resource[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [backendStatus, setBackendStatus] = useState<
    "Connected" | "Disconnected" | "Checking"
  >("Checking");

  // Fetch dashboard data
  const fetchDashboardData = async () => {
    try {
      setError("");

      const [
        emergencyResponse,
        teamResponse,
        resourceResponse,
      ] = await Promise.all([
        fetch(`${API_BASE_URL}/api/emergencies`),
        fetch(`${API_BASE_URL}/api/teams`),
        fetch(`${API_BASE_URL}/api/resources`),
      ]);

      if (
        !emergencyResponse.ok ||
        !teamResponse.ok ||
        !resourceResponse.ok
      ) {
        throw new Error("Unable to load dashboard data.");
      }

      const [
        emergencyData,
        teamData,
        resourceData,
      ] = await Promise.all([
        emergencyResponse.json(),
        teamResponse.json(),
        resourceResponse.json(),
      ]);

      setEmergencies(emergencyData);
      setTeams(teamData);
      setResources(resourceData);

    } catch {
      setError(
        "Could not connect to the backend. Check whether the server is running."
      );
    } finally {
      setLoading(false);
    }
  };

  // Check backend connection
  const checkBackendConnection = async () => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/health`
      );

      if (!response.ok) {
        throw new Error("Backend unavailable");
      }

      setBackendStatus("Connected");

    } catch {
      setBackendStatus("Disconnected");
    }
  };

  // Load dashboard and check backend
  useEffect(() => {
    fetchDashboardData();
    checkBackendConnection();
  }, []);

  // Dashboard calculations
  const activeEmergencies = emergencies.filter(
    (emergency) => emergency.status !== "Completed"
  ).length;

  const availableTeams = teams.filter(
    (team) => team.status === "Available"
  ).length;

  const totalResources = resources.reduce(
    (total, resource) => total + resource.quantity,
    0
  );

  const completedEmergencies = emergencies.filter(
    (emergency) => emergency.status === "Completed"
  ).length;

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>
          <h1 className="text-3xl font-bold text-white">
            SANKATMITRA Dashboard
          </h1>

          <p className="mt-2 text-slate-400">
            Emergency Response Monitoring and Management System
          </p>
        </div>

        <button
          onClick={fetchDashboardData}
          className="flex items-center gap-2 rounded-lg bg-slate-700 px-4 py-2 text-white hover:bg-slate-600"
        >
          <RefreshCw size={17} />
          Refresh Data
        </button>

      </div>

      {/* Backend Connection Status */}
      <div className="flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-800 p-4">

        <span
          className={`h-3 w-3 rounded-full ${
            backendStatus === "Connected"
              ? "bg-green-500"
              : backendStatus === "Disconnected"
              ? "bg-red-500"
              : "animate-pulse bg-yellow-500"
          }`}
        />

        <div>
          <p className="font-semibold text-white">
            Backend Status: {backendStatus}
          </p>

          <p className="text-xs text-slate-400">
            FastAPI server connection
          </p>
        </div>

        <button
          onClick={checkBackendConnection}
          className="ml-auto rounded-lg bg-slate-700 p-2 hover:bg-slate-600"
          title="Check backend connection"
        >
          <RefreshCw size={16} />
        </button>

      </div>

      {/* Prototype Notice */}
      <div className="rounded-lg border border-yellow-500/30 bg-yellow-500/10 p-3 text-sm text-yellow-300">
        PROTOTYPE MODE: Statistics are calculated from locally stored
        demonstration records. This is not a live emergency monitoring system.
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
          {error}
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Total Emergencies"
          value={loading ? "..." : emergencies.length}
          description="Recorded emergency reports"
          icon={<AlertTriangle size={24} />}
          color="bg-red-500/20 text-red-400"
        />

        <StatCard
          title="Active Emergencies"
          value={loading ? "..." : activeEmergencies}
          description="Not marked as completed"
          icon={<Activity size={24} />}
          color="bg-orange-500/20 text-orange-400"
        />

        <StatCard
          title="Available Teams"
          value={loading ? "..." : availableTeams}
          description="Teams marked available"
          icon={<Users size={24} />}
          color="bg-green-500/20 text-green-400"
        />

        <StatCard
          title="Total Resources"
          value={loading ? "..." : totalResources}
          description="Combined recorded quantity"
          icon={<Package size={24} />}
          color="bg-blue-500/20 text-blue-400"
        />

      </div>

      {/* Emergency Records */}
      <div className="rounded-xl border border-slate-700 bg-slate-800">

        <div className="flex items-center justify-between border-b border-slate-700 p-5">

          <h2 className="text-xl font-semibold text-white">
            Recent Emergency Reports
          </h2>

          <ShieldCheck className="text-blue-400" size={22} />

        </div>

        {loading ? (
          <p className="p-6 text-slate-400">
            Loading emergency records...
          </p>
        ) : emergencies.length === 0 ? (
          <p className="p-6 text-slate-400">
            No emergency reports have been recorded yet.
          </p>
        ) : (
          <div className="overflow-x-auto">

            <table className="w-full text-left">

              <thead className="bg-slate-900 text-sm text-slate-400">
                <tr>
                  <th className="p-4">Emergency</th>
                  <th className="p-4">Location</th>
                  <th className="p-4">Priority</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>

              <tbody>
                {[...emergencies].reverse().slice(0, 5).map(
                  (emergency) => (
                    <tr
                      key={emergency.id}
                      className="border-t border-slate-700 text-sm text-slate-300"
                    >

                      <td className="p-4 font-medium text-white">
                        {emergency.emergency_type}
                      </td>

                      <td className="p-4">
                        <span className="flex items-center gap-2">
                          <MapPin size={15} />
                          {emergency.location}
                        </span>
                      </td>

                      <td className="p-4">
                        <StatusBadge status={emergency.priority} />
                      </td>

                      <td className="p-4">
                        <StatusBadge status={emergency.status} />
                      </td>

                    </tr>
                  )
                )}
              </tbody>

            </table>

          </div>
        )}

      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

        {/* Team Overview */}
        <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">

          <h2 className="mb-4 text-lg font-semibold text-white">
            Team Overview
          </h2>

          <p className="text-3xl font-bold text-white">
            {loading ? "..." : teams.length}
          </p>

          <p className="mt-2 text-sm text-slate-400">
            Total registered teams
          </p>

          <div className="mt-4 flex items-center gap-2 text-sm text-green-400">
            <Users size={17} />
            {loading ? "Loading..." : `${availableTeams} available teams`}
          </div>

        </div>

        {/* Emergency Overview */}
        <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">

          <h2 className="mb-4 text-lg font-semibold text-white">
            Emergency Overview
          </h2>

          <p className="text-3xl font-bold text-white">
            {loading ? "..." : completedEmergencies}
          </p>

          <p className="mt-2 text-sm text-slate-400">
            Completed emergency records
          </p>

          <div className="mt-4 flex items-center gap-2 text-sm text-blue-400">
            <Clock size={17} />
            {loading ? "Loading..." : `${activeEmergencies} active records`}
          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;