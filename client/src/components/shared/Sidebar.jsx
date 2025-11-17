import React from 'react';
import { NavLink } from 'react-router-dom';
import { MessageSquare, LayoutDashboard, Ticket, Users } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Sidebar = () => {
  const { user } = useAuth();

  const getNavLinks = () => {
    if (user?.role === 'admin') {
      return [
        { to: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
        { to: '/admin/tickets', icon: Ticket, label: 'All Tickets' },
        { to: '/admin/users', icon: Users, label: 'Users' },
        { to: '/admin/agents', icon: Users, label: 'Agents' },
      ];
    }
    
    if (user?.role === 'agent') {
      return [
        { to: '/agent', icon: LayoutDashboard, label: 'Dashboard' },
        { to: '/agent/tickets', icon: Ticket, label: 'My Tickets' },
      ];
    }
    
    return [
      { to: '/customer', icon: LayoutDashboard, label: 'Dashboard' },
      { to: '/customer/tickets', icon: Ticket, label: 'My Tickets' },
    ];
  };

  const navLinks = getNavLinks();

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-screen flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 w-10 h-10 rounded-lg flex items-center justify-center">
            <MessageSquare className="text-white" size={20} />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-800">HelpDesk</h1>
            <p className="text-xs text-gray-500">Support System</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                isActive
                  ? 'bg-indigo-50 text-indigo-600 font-medium'
                  : 'text-gray-700 hover:bg-gray-50'
              }`
            }
          >
            <link.icon size={20} />
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;