import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="bg-gray-200 w-64 min-h-screen p-4">
      <nav className="flex flex-col gap-2">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            isActive ? "bg-blue-500 text-white px-3 py-2 rounded" : "px-3 py-2 rounded hover:bg-gray-300"
          }
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/profile"
          className={({ isActive }) =>
            isActive ? "bg-blue-500 text-white px-3 py-2 rounded" : "px-3 py-2 rounded hover:bg-gray-300"
          }
        >
          Profile
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
