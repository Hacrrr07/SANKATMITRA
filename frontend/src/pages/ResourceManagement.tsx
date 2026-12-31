import { useState, type FormEvent } from "react";
import {
  PlusCircle,
  Package,
  Truck,
  Activity,
  MapPin,
} from "lucide-react";
import StatusBadge from "../components/StatusBadge";

interface Resource {
  id: number;
  name: string;
  category: string;
  quantity: number;
  location: string;
  status: string;
}

function ResourceManagement() {
  const [resources, setResources] = useState<Resource[]>([
    {
      id: 1,
      name: "Ambulance",
      category: "Medical",
      quantity: 5,
      location: "Bhubaneswar",
      status: "Available",
    },
    {
      id: 2,
      name: "Rescue Boat",
      category: "Rescue",
      quantity: 3,
      location: "Cuttack",
      status: "Active",
    },
    {
      id: 3,
      name: "Medical Kits",
      category: "Medical",
      quantity: 50,
      location: "Puri",
      status: "Available",
    },
    {
      id: 4,
      name: "Fire Trucks",
      category: "Fire",
      quantity: 4,
      location: "Jajpur",
      status: "Available",
    },
  ]);

  const [name, setName] = useState("");
  const [category, setCategory] = useState("Medical");
  const [quantity, setQuantity] = useState("1");
  const [location, setLocation] = useState("");

  function addResource(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim() || !location.trim()) return;

    const newResource: Resource = {
      id: Date.now(),
      name,
      category,
      quantity: Number(quantity),
      location,
      status: "Available",
    };

    setResources((previous) => [...previous, newResource]);

    setName("");
    setCategory("Medical");
    setQuantity("1");
    setLocation("");
  }

  function toggleStatus(id: number) {
    setResources((previous) =>
      previous.map((resource) =>
        resource.id === id
          ? {
              ...resource,
              status:
                resource.status === "Available" ? "Active" : "Available",
            }
          : resource
      )
    );
  }

  const totalQuantity = resources.reduce(
    (total, resource) => total + resource.quantity,
    0
  );

  const availableCount = resources.filter(
    (resource) => resource.status === "Available"
  ).length;

  return (
    <div className="space-y-6 text-white">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Resource Management</h1>
          <p className="mt-2 text-slate-400">
            Monitor and manage emergency response resources.
          </p>
        </div>

        <span className="rounded-lg bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
          DEMO MODE
        </span>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

        <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">
          <Package className="mb-3 text-blue-400" size={28} />
          <p className="text-sm text-slate-400">Resource Categories</p>
          <h2 className="mt-1 text-3xl font-bold">
            {resources.length}
          </h2>
        </div>

        <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">
          <Truck className="mb-3 text-green-400" size={28} />
          <p className="text-sm text-slate-400">Total Quantity</p>
          <h2 className="mt-1 text-3xl font-bold">
            {totalQuantity}
          </h2>
        </div>

        <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">
          <Activity className="mb-3 text-orange-400" size={28} />
          <p className="text-sm text-slate-400">Available Categories</p>
          <h2 className="mt-1 text-3xl font-bold">
            {availableCount}
          </h2>
        </div>

      </div>

      {/* Add Resource */}
      <div className="rounded-xl border border-slate-700 bg-slate-800 p-6">

        <h2 className="mb-5 flex items-center gap-2 text-xl font-semibold">
          <PlusCircle className="text-blue-400" />
          Add New Resource
        </h2>

        <form
          onSubmit={addResource}
          className="grid gap-4 md:grid-cols-2"
        >

          <input
            type="text"
            placeholder="Resource name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="rounded-lg border border-slate-600 bg-slate-900 p-3 text-white outline-none focus:border-blue-500"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-lg border border-slate-600 bg-slate-900 p-3 text-white"
          >
            <option>Medical</option>
            <option>Rescue</option>
            <option>Fire</option>
            <option>Food</option>
            <option>Water</option>
            <option>Other</option>
          </select>

          <input
            type="number"
            min="1"
            placeholder="Quantity"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            required
            className="rounded-lg border border-slate-600 bg-slate-900 p-3 text-white outline-none"
          />

          <input
            type="text"
            placeholder="Storage location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
            className="rounded-lg border border-slate-600 bg-slate-900 p-3 text-white outline-none focus:border-blue-500"
          />

          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 p-3 font-semibold transition hover:bg-blue-700 md:col-span-2"
          >
            <PlusCircle size={18} />
            Add Resource
          </button>

        </form>
      </div>

      {/* Resource List */}
      <div className="rounded-xl border border-slate-700 bg-slate-800 p-6">

        <h2 className="mb-5 text-xl font-semibold">
          Available Resources
        </h2>

        <div className="space-y-4">

          {resources.map((resource) => (
            <div
              key={resource.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-slate-700 bg-slate-900 p-4"
            >

              <div>
                <h3 className="font-semibold">{resource.name}</h3>

                <p className="mt-1 text-sm text-slate-400">
                  Category: {resource.category}
                </p>

                <p className="mt-1 text-sm text-slate-400">
                  Quantity: {resource.quantity}
                </p>

                <p className="mt-2 flex items-center gap-1 text-sm text-slate-400">
                  <MapPin size={14} />
                  {resource.location}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <StatusBadge status={resource.status} />

                <button
                  onClick={() => toggleStatus(resource.id)}
                  className="rounded-lg border border-slate-600 px-3 py-2 text-sm transition hover:bg-slate-700"
                >
                  Toggle Status
                </button>
              </div>

            </div>
          ))}

        </div>
      </div>

      <p className="text-xs text-slate-500">
        All resource records are simulated demo data. Status changes
        are temporary and do not control real-world equipment or supplies.
      </p>

    </div>
  );
}

export default ResourceManagement;