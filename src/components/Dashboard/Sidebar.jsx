import { Link, useLocation } from "react-router-dom";
import {
  FaHome,
  FaFileAlt,
  FaBriefcase,
  FaHistory,
  FaCog,
} from "react-icons/fa";

function Sidebar() {
  const location = useLocation();

  const menuItems = [
    {
      name: "Dashboard",
      icon: <FaHome />,
      path: "/dashboard",
    },
    {
      name: "Resume",
      icon: <FaFileAlt />,
      path: "/resume",
    },
    {
      name: "Job Matches",
      icon: <FaBriefcase />,
      path: "/jobs",
    },
    {
      name: "History",
      icon: <FaHistory />,
      path: "/history",
    },
    {
      name: "Settings",
      icon: <FaCog />,
      path: "/settings",
    },
  ];

  return (
    <aside className="w-72 min-h-screen bg-[#0B1727] border-r border-slate-800 flex flex-col p-6">
      
      {/* Logo */}
      <h1 className="text-3xl font-bold text-blue-500 mb-12">
        HirePilot AI
      </h1>

      {/* Menu */}
      <nav className="flex flex-col gap-2">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 ${
              location.pathname === item.path
                ? "bg-blue-600 text-white"
                : "text-slate-300 hover:bg-slate-800 hover:text-white"
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>

      {/* Bottom User */}
      <div className="mt-auto pt-6 border-t border-slate-700">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center font-bold text-lg">
            U
          </div>

          <div>
            <h2 className="font-semibold">User</h2>
            <p className="text-sm text-slate-400">
              user@email.com
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;