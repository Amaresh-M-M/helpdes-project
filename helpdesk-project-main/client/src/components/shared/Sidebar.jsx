import React from "react";
import { NavLink } from "react-router-dom";
import { MessageSquare, LayoutDashboard, Ticket, Users } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const Sidebar = () => {
  const { user } = useAuth();

  const getNavLinks = () => {
    if (user?.role === "admin") {
      return [
        { to: "/admin", icon: LayoutDashboard, label: "Dashboard" },
        { to: "/admin/users", icon: Users, label: "Users" },
      ];
    }

    if (user?.role === "agent") {
      return [
        { to: "/agent/tickets", icon: Ticket, label: "My Tickets" },
      ];
    }

    return [
      { to: "/customer/tickets", icon: Ticket, label: "My Tickets" },
    ];
  };

  const navLinks = getNavLinks();

  return (
    <div className="w-64 bg-white/70 backdrop-blur-xl border-r border-gray-200/50 shadow-lg shadow-gray-200/20 h-screen flex flex-col">

      {/* Branding */}
      <div className="p-6 border-b border-gray-200/50">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-indigo-600 to-purple-600 w-10 h-10 rounded-xl flex items-center justify-center shadow-md shadow-indigo-500/30">
            <MessageSquare className="text-white" size={20} />
          </div>

          <div>
            <h1 className="text-lg font-bold text-gray-800">HelpDesk</h1>
            <p className="text-xs text-gray-500">Support System</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${isActive
                ? "bg-gradient-to-r from-indigo-50 to-purple-50 text-indigo-600 shadow-sm shadow-indigo-500/20"
                : "text-gray-700 hover:bg-gray-50 hover:shadow-sm"
              }`
            }
          >
            <link.icon size={20} className="opacity-80" />
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
