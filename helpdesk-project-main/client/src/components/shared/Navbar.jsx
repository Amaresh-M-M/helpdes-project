import React from "react";
import { useAuth } from "../../context/AuthContext";
import { LogOut, User } from "lucide-react";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <div className="bg-white/70 backdrop-blur-xl border-b border-gray-200/60 px-6 py-4 shadow-sm">
      <div className="flex justify-between items-center max-w-7xl mx-auto">

        {/* Page Title */}
        <h2 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          {user?.role === "admin" && "Admin Dashboard"}
          {user?.role === "agent" && "Agent Dashboard"}
          {user?.role === "customer" && "My Tickets"}
        </h2>

        {/* Profile & Logout */}
        <div className="flex items-center gap-5">

          {/* User Info */}
          <div className="flex items-center gap-2 px-3 py-1.5 bg-white/50 backdrop-blur-md border border-gray-200/60 rounded-xl shadow-sm">
            <User size={16} className="text-gray-500" />
            <span className="text-gray-700 font-medium">{user?.name}</span>

            <span className="px-2 py-0.5 bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 text-xs rounded-full capitalize font-semibold">
              {user?.role}
            </span>
          </div>

          {/* Logout Button */}
          <button
            onClick={logout}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/60 backdrop-blur-md border border-gray-200/60 text-gray-700 hover:bg-gray-100/80 shadow-sm transition"
          >
            <LogOut size={16} />
            <span className="text-sm font-medium">Logout</span>
          </button>

        </div>
      </div>
    </div>
  );
};

export default Navbar;
