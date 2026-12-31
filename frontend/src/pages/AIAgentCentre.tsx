import {
  useEffect,
  useState,
  type FormEvent,
} from "react";

import {
  Bot,
  PlusCircle,
  Trash2,
  RefreshCw,
  Activity,
} from "lucide-react";

import StatusBadge from "../components/StatusBadge";

interface AgentLog {
  id: number;
  agent_name: string;
  action: string;
  status: string;
}

const API_URL = "http://127.0.0.1:8000";

const AGENT_NAMES = [
  "Detection Agent",
  "Analysis Agent",
  "Allocation Agent",
  "Navigation Agent",
  "Resource Agent",
  "Coordination Agent",
];

function AIAgentCentre() {
  const [logs, setLogs] = useState<AgentLog[]>([]);

  const [agentName, setAgentName] = useState("Detection Agent");
  const [action, setAction] = useState("");
  const [status, setStatus] = useState("Completed");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch agent activity logs
  const fetchLogs = async () => {
    try {
      setError("");

      const response = await fetch(
        `${API_URL}/api/agents/logs`
      );

      if (!response.ok) {
        throw new Error("Unable to fetch agent logs.");
      }

      const data = await response.json();
      setLogs(data);
    } catch {
      setError("Backend connection failed. Check whether the server is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  // Add agent activity
  const handleAddLog = async (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!action.trim()) {
      setError("Please enter an agent activity description.");
      return;
    }

    try {
      setError("");

      const response = await fetch(
        `${API_URL}/api/agents/logs`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            agent_name: agentName,
            action,
            status,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Unable to create agent log.");
      }

      setAction("");
      setAgentName("Detection Agent");
      setStatus("Completed");

      await fetchLogs();
    } catch {
      setError("Could not save agent activity.");
    }
  };

  // Update agent activity status
  const updateLog = async (log: AgentLog) => {
    const newStatus =
      log.status === "Completed" ? "Pending" : "Completed";

    try {
      setError("");

      const response = await fetch(
        `${API_URL}/api/agents/logs/${log.id}`,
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
        throw new Error("Unable to update agent log.");
      }

      await fetchLogs();
    } catch {
      setError("Could not update agent activity.");
    }
  };

  // Delete activity log
  const deleteLog = async (id: number) => {
    if (!window.confirm("Delete this agent activity record?")) {
      return;
    }

    try {
      setError("");

      const response = await fetch(
        `${API_URL}/api/agents/logs/${id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Unable to delete agent log.");
      }

      await fetchLogs();
    } catch {
      setError("Could not delete agent activity.");
    }
  };

  const completedLogs = logs.filter(
    (log) => log.status === "Completed"
  ).length;

  const pendingLogs = logs.filter(
    (log) => log.status === "Pending"
  ).length;

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">
            AI Agent Centre
          </h1>

          <p className="mt-2 text-slate-400">
            Monitor and manage the activity records of six AI agent roles.
          </p>
        </div>

        <button
          onClick={fetchLogs}
          className="flex items-center gap-2 rounded-lg bg-slate-700 px-4 py-2 text-white hover:bg-slate-600"
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {/* Demo Notice */}
      <div className="rounded-lg border border-yellow-500/30 bg-yellow-500/10 p-3 text-sm text-yellow-300">
        PROTOTYPE MODE: These are manually recorded agent activity logs.
        They do not represent autonomous AI decisions or real emergency operations.
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
          {error}
        </div>
      )}

      {/* Agent Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">

        {AGENT_NAMES.map((agent, index) => {
          const agentLogs = logs.filter(
            (log) => log.agent_name === agent
          );

          return (
            <div
              key={agent}
              className="rounded-xl border border-slate-700 bg-slate-800 p-5"
            >

              <div className="mb-3 flex items-center justify-between">

                <div className="rounded-lg bg-blue-500/10 p-3">
                  <Bot size={25} className="text-blue-400" />
                </div>

                <span className="text-xs text-slate-500">
                  AGENT 0{index + 1}
                </span>

              </div>

              <h3 className="text-lg font-semibold text-white">
                {agent}
              </h3>

              <p className="mt-2 text-sm text-slate-400">
                Recorded activities: {agentLogs.length}
              </p>

              <div className="mt-4">
                <StatusBadge
                  status={
                    agentLogs.length > 0
                      ? "Active"
                      : "Pending"
                  }
                />
              </div>

            </div>
          );
        })}

      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

        <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">
          <Activity className="mb-3 text-blue-400" size={25} />
          <p className="text-sm text-slate-400">
            Total Activity Logs
          </p>
          <h2 className="mt-2 text-3xl font-bold text-white">
            {logs.length}
          </h2>
        </div>

        <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">
          <Activity className="mb-3 text-green-400" size={25} />
          <p className="text-sm text-slate-400">
            Completed Activities
          </p>
          <h2 className="mt-2 text-3xl font-bold text-white">
            {completedLogs}
          </h2>
        </div>

        <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">
          <Activity className="mb-3 text-orange-400" size={25} />
          <p className="text-sm text-slate-400">
            Pending Activities
          </p>
          <h2 className="mt-2 text-3xl font-bold text-white">
            {pendingLogs}
          </h2>
        </div>

      </div>

      {/* Add Activity Form */}
      <div className="rounded-xl border border-slate-700 bg-slate-800 p-6">

        <h2 className="mb-5 flex items-center gap-2 text-xl font-semibold text-white">
          <PlusCircle size={22} className="text-blue-400" />
          Record Agent Activity
        </h2>

        <form
          onSubmit={handleAddLog}
          className="grid grid-cols-1 gap-4 md:grid-cols-2"
        >

          <select
            value={agentName}
            onChange={(e) => setAgentName(e.target.value)}
            className="rounded-lg border border-slate-600 bg-slate-900 p-3 text-white"
          >
            {AGENT_NAMES.map((agent) => (
              <option key={agent} value={agent}>
                {agent}
              </option>
            ))}
          </select>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="rounded-lg border border-slate-600 bg-slate-900 p-3 text-white"
          >
            <option value="Completed">Completed</option>
            <option value="Pending">Pending</option>
          </select>

          <textarea
            placeholder="Describe the recorded agent activity..."
            value={action}
            onChange={(e) => setAction(e.target.value)}
            rows={3}
            className="rounded-lg border border-slate-600 bg-slate-900 p-3 text-white outline-none focus:border-blue-500 md:col-span-2"
            required
          />

          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-500 md:col-span-2"
          >
            <PlusCircle size={18} />
            Save Agent Activity
          </button>

        </form>
      </div>

      {/* Activity Table */}
      <div className="overflow-hidden rounded-xl border border-slate-700 bg-slate-800">

        <div className="border-b border-slate-700 p-5">
          <h2 className="text-xl font-semibold text-white">
            Agent Activity Logs
          </h2>
        </div>

        {loading ? (
          <p className="p-6 text-slate-400">
            Loading agent logs...
          </p>
        ) : logs.length === 0 ? (
          <p className="p-6 text-slate-400">
            No agent activities recorded yet.
          </p>
        ) : (
          <div className="overflow-x-auto">

            <table className="w-full text-left">

              <thead className="bg-slate-900 text-sm text-slate-400">
                <tr>
                  <th className="p-4">Agent</th>
                  <th className="p-4">Activity</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>

              <tbody>

                {logs.map((log) => (
                  <tr
                    key={log.id}
                    className="border-t border-slate-700 text-sm text-slate-300"
                  >

                    <td className="p-4 font-medium text-white">
                      {log.agent_name}
                    </td>

                    <td className="max-w-md p-4">
                      {log.action}
                    </td>

                    <td className="p-4">
                      <StatusBadge status={log.status} />
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-3">

                        <button
                          onClick={() => updateLog(log)}
                          className="rounded-lg bg-blue-600/20 px-3 py-2 text-xs text-blue-300 hover:bg-blue-600/40"
                        >
                          Toggle Status
                        </button>

                        <button
                          onClick={() => deleteLog(log.id)}
                          className="rounded-lg bg-red-600/20 p-2 text-red-400 hover:bg-red-600/40"
                          title="Delete activity"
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

export default AIAgentCentre;