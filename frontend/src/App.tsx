import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import EmergencyMap from "./pages/EmergencyMap";
import EmergencyManagement from "./pages/EmergencyManagement";
import AIAgentCentre from "./pages/AIAgentCentre";
import TeamManagement from "./pages/TeamManagement";
import RouteOptimization from "./pages/RouteOptimization";
import ResourceManagement from "./pages/ResourceManagement";
import Analytics from "./pages/Analytics";
import SimulationCentre from "./pages/SimulationCentre";

import Sidebar from "./components/Sidebar";

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen bg-slate-950 text-white">
        <Sidebar />

        <main className="flex min-h-screen flex-1 flex-col p-6">

  <div className="flex-1">
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/map" element={<EmergencyMap />} />
      <Route path="/emergencies" element={<EmergencyManagement />} />
      <Route path="/agents" element={<AIAgentCentre />} />
      <Route path="/teams" element={<TeamManagement />} />
      <Route path="/routes" element={<RouteOptimization />} />
      <Route path="/resources" element={<ResourceManagement />} />
      <Route path="/analytics" element={<Analytics />} />
      <Route path="/simulation" element={<SimulationCentre />} />
    </Routes>
  </div>

  {/* Footer */}
  <footer className="mt-10 border-t border-slate-700 pt-5 text-center">

    <h3 className="font-bold tracking-wider text-blue-400">
      SANKATMITRA
    </h3>

    <p className="mt-2 text-sm text-slate-400">
      AI-Powered Multi-Agent Emergency Response &
      Dynamic Resource Optimization System
    </p>

    <p className="mt-3 text-xs text-slate-500">
      Hackathon Prototype | Demonstration Environment
    </p>

    <p className="mt-2 text-xs text-slate-500">
      © 2026 SANKATMITRA. Built for smarter emergency response planning.
    </p>

  </footer>

</main>
      </div>
    </BrowserRouter>
  );
}

export default App;