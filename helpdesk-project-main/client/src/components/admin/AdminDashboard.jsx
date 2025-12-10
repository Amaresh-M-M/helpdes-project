import React, { useState, useEffect } from 'react';
import { Users, MessageSquare, AlertCircle, Clock, CheckCircle, TrendingUp } from 'lucide-react';
import Sidebar from '../shared/Sidebar';
import Navbar from '../shared/Navbar';
import TicketCard from '../shared/TicketCard';
import { ticketAPI, userAPI } from '../../services/api';

const AdminDashboard = () => {
  const [tickets, setTickets] = useState([]);
  const [agents, setAgents] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [ticketsRes, agentsRes, usersRes] = await Promise.all([
        ticketAPI.getAllTickets(),
        userAPI.getAllAgents(),
        userAPI.getAllUsers(),
      ]);

      setTickets(ticketsRes.data.tickets);
      setAgents(agentsRes.data.agents);
      setUsers(usersRes.data.users);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAssignTicket = async (ticketId, agentId) => {
    try {
      await ticketAPI.assignTicket(ticketId, agentId);
      loadData();
    } catch (error) {
      console.error('Error assigning ticket:', error);
      alert('Failed to assign ticket');
    }
  };

  const stats = {
    totalTickets: tickets.length,
    open: tickets.filter((t) => t.status === 'open').length,
    inProgress: tickets.filter((t) => t.status === 'in-progress').length,
    resolved: tickets.filter((t) => t.status === 'resolved').length,
    totalUsers: users.length,
    totalAgents: agents.length,
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />

        <div className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
                Admin Control Center
              </h1>
              <p className="text-gray-600">Monitor and manage your support system</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
              {/* Total Tickets */}
              <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-gray-200/50 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                <div className="flex items-center justify-between mb-3">
                  <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-3 rounded-xl shadow-lg shadow-blue-500/30">
                    <MessageSquare className="text-white" size={24} />
                  </div>
                  <TrendingUp className="text-blue-500" size={20} />
                </div>
                <p className="text-gray-500 text-sm font-medium mb-1">Total Tickets</p>
                <p className="text-3xl font-bold text-gray-800">{stats.totalTickets}</p>
              </div>

              {/* Open Tickets */}
              <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-gray-200/50 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                <div className="flex items-center justify-between mb-3">
                  <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-3 rounded-xl shadow-lg shadow-orange-500/30">
                    <AlertCircle className="text-white" size={24} />
                  </div>
                  <div className="bg-orange-100 text-orange-700 text-xs font-bold px-2 py-1 rounded-full">
                    Active
                  </div>
                </div>
                <p className="text-gray-500 text-sm font-medium mb-1">Open</p>
                <p className="text-3xl font-bold text-orange-600">{stats.open}</p>
              </div>

              {/* In Progress */}
              <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-gray-200/50 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                <div className="flex items-center justify-between mb-3">
                  <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 p-3 rounded-xl shadow-lg shadow-yellow-500/30">
                    <Clock className="text-white" size={24} />
                  </div>
                  <div className="bg-yellow-100 text-yellow-700 text-xs font-bold px-2 py-1 rounded-full">
                    Working
                  </div>
                </div>
                <p className="text-gray-500 text-sm font-medium mb-1">In Progress</p>
                <p className="text-3xl font-bold text-yellow-600">{stats.inProgress}</p>
              </div>

              {/* Resolved */}
              <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-gray-200/50 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                <div className="flex items-center justify-between mb-3">
                  <div className="bg-gradient-to-br from-green-500 to-green-600 p-3 rounded-xl shadow-lg shadow-green-500/30">
                    <CheckCircle className="text-white" size={24} />
                  </div>
                  <div className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-full">
                    Done
                  </div>
                </div>
                <p className="text-gray-500 text-sm font-medium mb-1">Resolved</p>
                <p className="text-3xl font-bold text-green-600">{stats.resolved}</p>
              </div>

              {/* Total Users */}
              <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-gray-200/50 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                <div className="flex items-center justify-between mb-3">
                  <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 p-3 rounded-xl shadow-lg shadow-indigo-500/30">
                    <Users className="text-white" size={24} />
                  </div>
                </div>
                <p className="text-gray-500 text-sm font-medium mb-1">Total Users</p>
                <p className="text-3xl font-bold text-indigo-600">{stats.totalUsers}</p>
              </div>

              {/* Agents */}
              <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-gray-200/50 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                <div className="flex items-center justify-between mb-3">
                  <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-3 rounded-xl shadow-lg shadow-purple-500/30">
                    <Users className="text-white" size={24} />
                  </div>
                </div>
                <p className="text-gray-500 text-sm font-medium mb-1">Agents</p>
                <p className="text-3xl font-bold text-purple-600">{stats.totalAgents}</p>
              </div>
            </div>

            {/* Tickets Section */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 shadow-lg p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-gradient-to-br from-indigo-500 to-purple-500 p-2 rounded-xl">
                  <MessageSquare className="text-white" size={20} />
                </div>
                <h2 className="text-xl font-bold text-gray-800">All Tickets</h2>
              </div>

              {loading ? (
                <div className="text-center py-16">
                  <div className="animate-spin rounded-full h-16 w-16 border-4 border-indigo-200 border-t-indigo-600 mx-auto"></div>
                  <p className="text-gray-500 mt-4 font-medium">Loading tickets...</p>
                </div>
              ) : tickets.length === 0 ? (
                <div className="text-center py-16">
                  <div className="bg-gradient-to-br from-gray-100 to-gray-200 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <MessageSquare className="text-gray-400" size={40} />
                  </div>
                  <p className="text-gray-500 font-medium">No tickets found</p>
                  <p className="text-gray-400 text-sm mt-1">Tickets will appear here when created</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {tickets.map((ticket) => (
                    <TicketCard
                      key={ticket._id}
                      ticket={ticket}
                      onAssign={handleAssignTicket}
                      showActions={{ canAssign: true }}
                      agents={agents}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;