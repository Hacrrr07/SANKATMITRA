import { useEffect, useState } from "react";

import {
  BarChart3,
  Activity,
  Users,
  Package,
  RefreshCw,
  AlertTriangle,
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import { API_BASE_URL } from "../services/api";

interface Emergency {
  id: number;
  emergency_type: string;
  location: string;
  priority: string;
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

function Analytics() {
  const [emergencies, setEmergencies] = useState<Emergency[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [resources, setResources] = useState<Resource[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAnalytics = async () => {
    try {
      setError("");

      const [emergencyResponse, teamResponse, resourceResponse] =
        await Promise.all([
          fetch(`${API_BASE_URL}/api/emergencies`),
          fetch(`${API_BASE_URL}/api/teams`),
          fetch(`${API_BASE_URL}/api/resources`),
        ]);

      if (
        !emergencyResponse.ok ||
        !teamResponse.ok ||
        !resourceResponse.ok
      ) {
        throw new Error("Unable to fetch analytics data.");
      }

      const [emergencyData, teamData, resourceData] =
        await Promise.all([
          emergencyResponse.json(),
          teamResponse.json(),
          resourceResponse.json(),
        ]);

      setEmergencies(emergencyData);
      setTeams(teamData);
      setResources(resourceData);

    } catch {
      setError("Could not connect to the backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  // Emergency type statistics
  const emergencyTypeData = Object.entries(
    emergencies.reduce<Record<string, number>>(
      (acc, emergency) => {
        acc[emergency.emergency_type] =
          (acc[emergency.emergency_type] || 0) + 1;

        return acc;
      },
      {}
    )
  ).map(([name, value]) => ({
    name,
    value,
  }));

  // Emergency status statistics
  const emergencyStatusData = Object.entries(
    emergencies.reduce<Record<string, number>>(
      (acc, emergency) => {
        acc[emergency.status] =
          (acc[emergency.status] || 0) + 1;

        return acc;
      },
      {}
    )
  ).map(([name, value]) => ({
    name,
    value,
  }));

  // Team availability statistics
  const teamStatusData = Object.entries(
    teams.reduce<Record<string, number>>(
      (acc, team) => {
        acc[team.status] =
          (acc[team.status] || 0) + 1;

        return acc;
      },
      {}
    )
  ).map(([name, value]) => ({
    name,
    value,
  }));

  // Resource category statistics
  const resourceCategoryData = Object.entries(
    resources.reduce<Record<string, number>>(
      (acc, resource) => {
        acc[resource.category] =
          (acc[resource.category] || 0) + resource.quantity;

        return acc;
      },
      {}
    )
  ).map(([name, value]) => ({
    name,
    value,
  }));

  const totalResourceQuantity = resources.reduce(
    (total, resource) => total + resource.quantity,
    0
  );

  const availableTeams = teams.filter(
    (team) => team.status === "Available"
  ).length;

  const activeEmergencies = emergencies.filter(
    (emergency) => emergency.status !== "Completed"
  ).length;

  const chartColors = [
    "#38bdf8",
    "#818cf8",
    "#34d399",
    "#fbbf24",
    "#fb7185",
    "#c084fc",
  ];

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>
          <h1 className="text-3xl font-bold text-white">
            Analytics & Reports
          </h1>

          <p className="mt-2 text-slate-400">
            Analyse emergency records, teams and resource distribution.
          </p>
        </div>

        <button
          onClick={fetchAnalytics}
          className="flex items-center gap-2 rounded-lg bg-slate-700 px-4 py-2 text-white hover:bg-slate-600"
        >
          <RefreshCw size={17} />
          Refresh Analytics
        </button>

      </div>

      {/* Prototype Notice */}
      <div className="rounded-lg border border-yellow-500/30 bg-yellow-500/10 p-3 text-sm text-yellow-300">
        PROTOTYPE ANALYTICS: Charts are calculated from records stored
        in the local demonstration database. They are not live forecasts.
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
          {error}
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">
          <AlertTriangle className="mb-3 text-red-400" size={25} />
          <p className="text-sm text-slate-400">
            Total Emergencies
          </p>
          <h2 className="mt-2 text-3xl font-bold text-white">
            {loading ? "..." : emergencies.length}
          </h2>
        </div>

        <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">
          <Activity className="mb-3 text-orange-400" size={25} />
          <p className="text-sm text-slate-400">
            Active Emergencies
          </p>
          <h2 className="mt-2 text-3xl font-bold text-white">
            {loading ? "..." : activeEmergencies}
          </h2>
        </div>

        <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">
          <Users className="mb-3 text-green-400" size={25} />
          <p className="text-sm text-slate-400">
            Available Teams
          </p>
          <h2 className="mt-2 text-3xl font-bold text-white">
            {loading ? "..." : availableTeams}
          </h2>
        </div>

        <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">
          <Package className="mb-3 text-blue-400" size={25} />
          <p className="text-sm text-slate-400">
            Total Resources
          </p>
          <h2 className="mt-2 text-3xl font-bold text-white">
            {loading ? "..." : totalResourceQuantity}
          </h2>
        </div>

      </div>

      {loading ? (
        <div className="rounded-xl border border-slate-700 bg-slate-800 p-8 text-center text-slate-400">
          Loading analytics data...
        </div>
      ) : (
        <>
          {/* Emergency Type Chart */}
          <div className="rounded-xl border border-slate-700 bg-slate-800 p-6">

            <h2 className="mb-5 flex items-center gap-2 text-xl font-semibold text-white">
              <BarChart3 className="text-blue-400" />
              Emergency Type Distribution
            </h2>

            {emergencyTypeData.length === 0 ? (
              <p className="text-slate-400">
                No emergency data available.
              </p>
            ) : (
              <div className="h-72">

                <ResponsiveContainer width="100%" height="100%">

                  <BarChart data={emergencyTypeData}>

                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#334155"
                    />

                    <XAxis
                      dataKey="name"
                      stroke="#94a3b8"
                    />

                    <YAxis
                      allowDecimals={false}
                      stroke="#94a3b8"
                    />

                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1e293b",
                        border: "1px solid #475569",
                        color: "#fff",
                      }}
                    />

                    <Bar
                      dataKey="value"
                      fill="#38bdf8"
                      radius={[5, 5, 0, 0]}
                    />

                  </BarChart>

                </ResponsiveContainer>

              </div>
            )}

          </div>

          {/* Two Charts */}
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

            {/* Emergency Status */}
            <div className="rounded-xl border border-slate-700 bg-slate-800 p-6">

              <h2 className="mb-5 text-xl font-semibold text-white">
                Emergency Status Distribution
              </h2>

              {emergencyStatusData.length === 0 ? (
                <p className="text-slate-400">
                  No status data available.
                </p>
              ) : (
                <div className="h-72">

                  <ResponsiveContainer width="100%" height="100%">

                    <PieChart>

                      <Pie
                        data={emergencyStatusData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={90}
                        label
                      >

                        {emergencyStatusData.map((entry, index) => (
                          <Cell
                            key={entry.name}
                            fill={chartColors[index % chartColors.length]}
                          />
                        ))}

                      </Pie>

                      <Tooltip />

                      <Legend />

                    </PieChart>

                  </ResponsiveContainer>

                </div>
              )}

            </div>

            {/* Team Status */}
            <div className="rounded-xl border border-slate-700 bg-slate-800 p-6">

              <h2 className="mb-5 text-xl font-semibold text-white">
                Team Availability
              </h2>

              {teamStatusData.length === 0 ? (
                <p className="text-slate-400">
                  No team data available.
                </p>
              ) : (
                <div className="h-72">

                  <ResponsiveContainer width="100%" height="100%">

                    <PieChart>

                      <Pie
                        data={teamStatusData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={90}
                        label
                      >

                        {teamStatusData.map((entry, index) => (
                          <Cell
                            key={entry.name}
                            fill={chartColors[index % chartColors.length]}
                          />
                        ))}

                      </Pie>

                      <Tooltip />

                      <Legend />

                    </PieChart>

                  </ResponsiveContainer>

                </div>
              )}

            </div>

          </div>

          {/* Resource Chart */}
          <div className="rounded-xl border border-slate-700 bg-slate-800 p-6">

            <h2 className="mb-5 text-xl font-semibold text-white">
              Resource Distribution by Category
            </h2>

            {resourceCategoryData.length === 0 ? (
              <p className="text-slate-400">
                No resource data available.
              </p>
            ) : (
              <div className="h-72">

                <ResponsiveContainer width="100%" height="100%">

                  <BarChart data={resourceCategoryData}>

                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#334155"
                    />

                    <XAxis
                      dataKey="name"
                      stroke="#94a3b8"
                    />

                    <YAxis
                      allowDecimals={false}
                      stroke="#94a3b8"
                    />

                    <Tooltip />

                    <Bar
                      dataKey="value"
                      fill="#34d399"
                      radius={[5, 5, 0, 0]}
                    />

                  </BarChart>

                </ResponsiveContainer>

              </div>
            )}

          </div>
        </>
      )}

    </div>
  );
}

export default Analytics;