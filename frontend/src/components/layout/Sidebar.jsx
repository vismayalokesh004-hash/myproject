import { NavLink } from "react-router-dom";

import {
  Target,
  BarChart2,
  Map,
  Archive,
  Video,
  Activity
} from "lucide-react";

const Sidebar = () => {

  const navItems = [

    {
      name: "ANALYZE",
      path: "/",
      icon: <Target size={18} />
    },

    {
      name: "REPORTS",
      path: "/reports",
      icon: <BarChart2 size={18} />
    },

    {
      name: "MAP",
      path: "/map",
      icon: <Map size={18} />
    },

    {
      name: "ANALYTICS",
      path: "/analytics",
      icon: <Activity size={18} />
    },

    {
      name: "ARCHIVE",
      path: "/archive",
      icon: <Archive size={18} />
    },

    {
      name: "LIVE",
      path: "/live",
      icon: <Video size={18} />
    }

  ];

  return (

    <aside className="w-64 h-full border-r border-white/10 bg-black/30 backdrop-blur-xl flex flex-col justify-between">

      {/* Logo */}
      <div className="p-6 text-xl font-bold">

        <span className="text-blue-400">
          Pothole
        </span>

        <span className="text-white">
          AI
        </span>

      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-2 px-4">

        {navItems.map((item) => (

          <NavLink
            key={item.name}
            to={item.path}

            className={({ isActive }) =>

              `flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-all duration-300 ${isActive
                ? "bg-white/10 text-white shadow-[0_0_10px_#3b82f6]"
                : "text-gray-400 hover:text-white hover:bg-white/5"
              }`

            }
          >

            {item.icon}

            {item.name}

          </NavLink>

        ))}

      </nav>

      {/* Footer */}
      <div className="p-4 text-xs text-gray-500 border-t border-white/5">

        <div className="flex items-center justify-between">

          <span>
            Neural Engine v2.4
          </span>

          <span className="text-green-400">
            ONLINE
          </span>

        </div>

      </div>

    </aside>

  );
};

export default Sidebar;