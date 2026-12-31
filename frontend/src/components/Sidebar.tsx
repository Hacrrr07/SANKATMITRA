import { NavLink } from "react-router-dom";

function Sidebar() {
  const links = [
    ["Dashboard", "/dashboard"],
    ["Emergency Map", "/map"],
    ["Emergencies", "/emergencies"],
    ["AI Agent Centre", "/agents"],
    ["Team Management", "/teams"],
    ["Route Optimization", "/routes"],
    ["Resources", "/resources"],
    ["Analytics", "/analytics"],
    ["Simulation Centre", "/simulation"],
  ];

  return (
    <aside className="w-64 min-h-screen bg-slate-900 p-5 text-white">
      <h1 className="text-2xl font-bold text-cyan-400">
        SANKATMITRA
      </h1>

      <nav className="mt-8 flex flex-col gap-5">
        {links.map(([name, path]) => (
          <NavLink key={path} to={path}>
            {name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;