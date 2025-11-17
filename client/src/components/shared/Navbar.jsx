import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { LogOut, User } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">
            {user?.role === 'admin' && 'Admin Dashboard'}
            {user?.role === 'agent' && 'Agent Dashboard'}
            {user?.role === 'customer' && 'My Tickets'}
          </h2>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-sm">
            <User size={16} className="text-gray-500" />
            <span className="text-gray-700 font-medium">{user?.name}</span>
            <span className="px-2 py-1 bg-indigo-100 text-indigo-700 text-xs rounded-full capitalize">
              {user?.role}
            </span>
          </div>
          
          <button
            onClick={logout}
            className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition"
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