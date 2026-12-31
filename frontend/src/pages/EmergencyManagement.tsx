import { API_BASE_URL } from "../services/api";
import { useEffect, useState } from "react";
import { PlusCircle, AlertTriangle, Trash2 } from "lucide-react";
import StatusBadge from "../components/StatusBadge";

interface Emergency {
  id: number;
  emergency_type: string;
  location: string;
  priority: string;
  description: string;
  status: string;
}

function EmergencyManagement() {
  const [emergencies, setEmergencies] = useState<Emergency[]>([]);

  const [formData, setFormData] = useState({
    emergency_type: "Flood",
    location: "",
    priority: "Medium",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");


  // Fetch emergencies from backend
  const fetchEmergencies = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/emergencies`);

      if (!response.ok) {
        throw new Error("Failed to fetch emergencies");
      }

      const data = await response.json();
      setEmergencies(data);

    } catch (error) {
      console.error(error);
      setMessage("Unable to connect to backend.");
    }
  };

  // Load emergencies when page opens
  useEffect(() => {
    fetchEmergencies();
  }, []);

  // Handle form changes
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Add emergency through API
  const addEmergency = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/emergencies`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(formData),
        }
      );

      if (!response.ok) {
        throw new Error("Could not save emergency");
      }

      setMessage("Emergency successfully registered!");

      setFormData({
        emergency_type: "Flood",
        location: "",
        priority: "Medium",
        description: "",
      });

      await fetchEmergencies();

    } catch (error) {
      console.error(error);
      setMessage("Failed to register emergency. Check backend connection.");

    } finally {
      setLoading(false);
    }
  };

  // Delete emergency through API
  const deleteEmergency = async (id: number) => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/emergencies/${id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete emergency");
      }

      setMessage("Emergency deleted successfully!");

      await fetchEmergencies();

    } catch (error) {
      console.error(error);
      setMessage("Unable to delete emergency.");
    }
  };

  return (
    <div className="space-y-6">

      {/* PAGE HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>
          <h1 className="text-3xl font-bold text-white">
            Emergency Management
          </h1>

          <p className="mt-2 text-slate-400">
            Register and manage emergency reports.
          </p>
        </div>

        <div className="rounded-lg border border-yellow-500/30 bg-yellow-500/10 px-4 py-2 text-sm text-yellow-300">
          DEMO MODE
        </div>

      </div>

      {/* MESSAGE */}
      {message && (
        <div className="rounded-lg border border-slate-700 bg-slate-800 p-3 text-sm text-white">
          {message}
        </div>
      )}

      {/* EMERGENCY FORM */}
      <div className="rounded-xl border border-slate-700 bg-slate-800 p-6">

        <h2 className="mb-5 flex items-center gap-2 text-xl font-semibold text-white">

          <PlusCircle className="text-blue-400" />

          Register New Emergency

        </h2>

        <form onSubmit={addEmergency} className="space-y-4">

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

            {/* Emergency Type */}
            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Emergency Type
              </label>

              <select
                name="emergency_type"
                value={formData.emergency_type}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-600 bg-slate-900 p-3 text-white"
              >
                <option>Flood</option>
                <option>Fire</option>
                <option>Road Accident</option>
                <option>Medical Emergency</option>
                <option>Storm</option>
                <option>Other</option>
              </select>
            </div>

            {/* Location */}
            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Location
              </label>

              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Enter location"
                required
                className="w-full rounded-lg border border-slate-600 bg-slate-900 p-3 text-white"
              />
            </div>

            {/* Priority */}
            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Priority
              </label>

              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-600 bg-slate-900 p-3 text-white"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
                <option>Critical</option>
              </select>
            </div>

          </div>

          {/* Description */}
          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Description
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the emergency..."
              rows={4}
              className="w-full rounded-lg border border-slate-600 bg-slate-900 p-3 text-white"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
          >
            <PlusCircle size={18} />

            {loading ? "Registering..." : "Register Emergency"}
          </button>

        </form>

      </div>

      {/* EMERGENCY LIST */}
      <div className="rounded-xl border border-slate-700 bg-slate-800 p-6">

        <h2 className="mb-5 flex items-center gap-2 text-xl font-semibold text-white">

          <AlertTriangle className="text-orange-400" />

          Registered Emergencies

        </h2>

        {emergencies.length === 0 ? (

          <p className="py-8 text-center text-slate-400">
            No emergency records found.
          </p>

        ) : (

          <div className="space-y-4">

            {emergencies.map((emergency) => (

              <div
                key={emergency.id}
                className="rounded-lg border border-slate-700 bg-slate-900 p-4"
              >

                <div className="flex flex-wrap items-start justify-between gap-3">

                  <div>

                    <h3 className="text-lg font-semibold text-white">
                      {emergency.emergency_type}
                    </h3>

                    <p className="mt-1 text-sm text-slate-400">
                      Location: {emergency.location}
                    </p>

                    <p className="mt-2 text-sm text-slate-300">
                      {emergency.description}
                    </p>

                  </div>

                  <div className="flex items-center gap-3">

                    <StatusBadge status={emergency.priority} />

                    <StatusBadge status={emergency.status} />

                    <button
                      onClick={() => deleteEmergency(emergency.id)}
                      className="rounded-lg p-2 text-red-400 hover:bg-red-500/10"
                      title="Delete emergency"
                    >
                      <Trash2 size={18} />
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

      {/* DATABASE NOTICE */}
      <div className="rounded-lg border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-300">

        Emergency records are retrieved from the SANKATMITRA backend API.
        This prototype uses demonstration data and is not connected to
        real emergency dispatch services.

      </div>

    </div>
  );
}

export default EmergencyManagement;