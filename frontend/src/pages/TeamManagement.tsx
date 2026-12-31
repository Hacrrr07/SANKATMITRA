import {
  useEffect,
  useState,
  type FormEvent,
} from "react";

import {
  PlusCircle,
  Users,
  Trash2,
  RefreshCw,
} from "lucide-react";

import StatusBadge from "../components/StatusBadge";

interface Team {
  id: number;
  name: string;
  team_type: string;
  location: string;
  status: string;
}

const API_URL = "http://127.0.0.1:8000";

function TeamManagement() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [name, setName] = useState("");
  const [teamType, setTeamType] = useState("Medical");
  const [location, setLocation] = useState("");
  const [status, setStatus] = useState("Available");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch teams from backend
  const fetchTeams = async () => {
    try {
      setError("");

      const response = await fetch(`${API_URL}/api/teams`);

      if (!response.ok) {
        throw new Error("Unable to fetch teams.");
      }

      const data = await response.json();
      setTeams(data);
    } catch (err) {
      setError("Backend connection failed. Check whether the server is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeams();
  }, []);

  // Add a new team
  const handleAddTeam = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !location.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    try {
      setError("");

      const response = await fetch(`${API_URL}/api/teams`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          team_type: teamType,
          location,
          status,
        }),
      });

      if (!response.ok) {
        throw new Error("Unable to add team.");
      }

      setName("");
      setTeamType("Medical");
      setLocation("");
      setStatus("Available");

      await fetchTeams();
    } catch (err) {
      setError("Could not add the team. Please try again.");
    }
  };

  // Change team status
  const toggleStatus = async (team: Team) => {
    const newStatus =
      team.status === "Available" ? "Active" : "Available";

    try {
      setError("");

      const response = await fetch(
        `${API_URL}/api/teams/${team.id}`,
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
        throw new Error("Unable to update team.");
      }

      await fetchTeams();
    } catch (err) {
      setError("Could not update team status.");
    }
  };

  // Delete a team
  const deleteTeam = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this team?")) {
      return;
    }

    try {
      setError("");

      const response = await fetch(
        `${API_URL}/api/teams/${id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Unable to delete team.");
      }

      await fetchTeams();
    } catch (err) {
      setError("Could not delete the team.");
    }
  };

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">
            Team Management
          </h1>

          <p className="mt-2 text-slate-400">
            Manage emergency response teams and their availability.
          </p>
        </div>

        <button
          onClick={fetchTeams}
          className="flex items-center gap-2 rounded-lg bg-slate-700 px-4 py-2 text-white hover:bg-slate-600"
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {/* Demo Notice */}
      <div className="rounded-lg border border-yellow-500/30 bg-yellow-500/10 p-3 text-sm text-yellow-300">
        DEMO MODE: Team records are stored in the local prototype database.
        This page does not dispatch real emergency teams.
      </div>

      {/* Error Message */}
      {error && (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
          {error}
        </div>
      )}

      {/* Team Statistics */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

        <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">
          <Users className="mb-3 text-blue-400" size={25} />
          <p className="text-sm text-slate-400">Total Teams</p>
          <h2 className="mt-2 text-3xl font-bold text-white">
            {teams.length}
          </h2>
        </div>

        <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">
          <Users className="mb-3 text-green-400" size={25} />
          <p className="text-sm text-slate-400">Available Teams</p>
          <h2 className="mt-2 text-3xl font-bold text-white">
            {teams.filter((team) => team.status === "Available").length}
          </h2>
        </div>

        <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">
          <Users className="mb-3 text-orange-400" size={25} />
          <p className="text-sm text-slate-400">Active Teams</p>
          <h2 className="mt-2 text-3xl font-bold text-white">
            {teams.filter((team) => team.status === "Active").length}
          </h2>
        </div>

      </div>

      {/* Add Team Form */}
      <div className="rounded-xl border border-slate-700 bg-slate-800 p-6">

        <h2 className="mb-5 flex items-center gap-2 text-xl font-semibold text-white">
          <PlusCircle size={22} className="text-blue-400" />
          Register New Team
        </h2>

        <form
          onSubmit={handleAddTeam}
          className="grid grid-cols-1 gap-4 md:grid-cols-2"
        >

          <input
            type="text"
            placeholder="Team Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-lg border border-slate-600 bg-slate-900 p-3 text-white outline-none focus:border-blue-500"
            required
          />

          <select
            value={teamType}
            onChange={(e) => setTeamType(e.target.value)}
            className="rounded-lg border border-slate-600 bg-slate-900 p-3 text-white"
          >
            <option value="Medical">Medical</option>
            <option value="Rescue">Rescue</option>
            <option value="Fire">Fire</option>
            <option value="Police">Police</option>
            <option value="Other">Other</option>
          </select>

          <input
            type="text"
            placeholder="Team Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="rounded-lg border border-slate-600 bg-slate-900 p-3 text-white outline-none focus:border-blue-500"
            required
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="rounded-lg border border-slate-600 bg-slate-900 p-3 text-white"
          >
            <option value="Available">Available</option>
            <option value="Active">Active</option>
            <option value="Pending">Pending</option>
          </select>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-500 md:col-span-2"
          >
            <PlusCircle size={18} />
            Add Team
          </button>

        </form>
      </div>

      {/* Teams Table */}
      <div className="overflow-hidden rounded-xl border border-slate-700 bg-slate-800">

        <div className="border-b border-slate-700 p-5">
          <h2 className="text-xl font-semibold text-white">
            Registered Response Teams
          </h2>
        </div>

        {loading ? (
          <p className="p-6 text-slate-400">
            Loading teams...
          </p>
        ) : teams.length === 0 ? (
          <p className="p-6 text-slate-400">
            No teams registered yet. Add your first team above.
          </p>
        ) : (
          <div className="overflow-x-auto">

            <table className="w-full text-left">

              <thead className="bg-slate-900 text-sm text-slate-400">
                <tr>
                  <th className="p-4">Team Name</th>
                  <th className="p-4">Type</th>
                  <th className="p-4">Location</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>

              <tbody>

                {teams.map((team) => (
                  <tr
                    key={team.id}
                    className="border-t border-slate-700 text-sm text-slate-300"
                  >

                    <td className="p-4 font-medium text-white">
                      {team.name}
                    </td>

                    <td className="p-4">
                      {team.team_type}
                    </td>

                    <td className="p-4">
                      {team.location}
                    </td>

                    <td className="p-4">
                      <StatusBadge status={team.status} />
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-3">

                        <button
                          onClick={() => toggleStatus(team)}
                          className="rounded-lg bg-blue-600/20 px-3 py-2 text-xs text-blue-300 hover:bg-blue-600/40"
                        >
                          Toggle Status
                        </button>

                        <button
                          onClick={() => deleteTeam(team.id)}
                          className="rounded-lg bg-red-600/20 p-2 text-red-400 hover:bg-red-600/40"
                          title="Delete team"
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

export default TeamManagement;