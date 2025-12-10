import React, { useState, useEffect } from 'react';
import { MessageSquare, AlertCircle, Clock, CheckCircle } from 'lucide-react';
import Sidebar from '../shared/Sidebar';
import Navbar from '../shared/Navbar';
import TicketCard from '../shared/TicketCard';
import { ticketAPI } from '../../services/api';

const AgentDashboard = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTickets();
  }, []);

  const loadTickets = async () => {
    try {
      const response = await ticketAPI.getMyTickets();
      setTickets(response.data.tickets);
    } catch (error) {
      console.error('Error loading tickets:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (ticketId, newStatus) => {
    try {
      await ticketAPI.updateStatus(ticketId, newStatus);
      loadTickets();
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Failed to update ticket status');
    }
  };

  const stats = {
    total: tickets.length,
    open: tickets.filter((t) => t.status === 'open').length,
    inProgress: tickets.filter((t) => t.status === 'in-progress').length,
    resolved: tickets.filter((t) => t.status === 'resolved').length,
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />

        <div className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto">

            {/* Page Title */}
            <h1 className="text-2xl font-bold text-gray-800 mb-6">
              My Assigned Tickets
            </h1>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">

              {/* Total */}
              <div className="bg-white/70 backdrop-blur-md p-6 rounded-2xl border border-gray-200/60 shadow-lg hover:shadow-xl transition-all">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Total Assigned</p>
                    <p className="text-3xl font-bold text-gray-800 mt-1">
                      {stats.total}
                    </p>
                  </div>
                  <div className="p-3 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-md">
                    <MessageSquare className="text-white" size={28} />
                  </div>
                </div>
              </div>

              {/* Open */}
              <div className="bg-white/70 backdrop-blur-md p-6 rounded-2xl border border-gray-200/60 shadow-lg hover:shadow-xl transition-all">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Open</p>
                    <p className="text-3xl font-bold text-orange-600 mt-1">
                      {stats.open}
                    </p>
                  </div>
                  <div className="p-3 bg-orange-500 rounded-xl shadow-md">
                    <AlertCircle className="text-white" size={28} />
                  </div>
                </div>
              </div>

              {/* In Progress */}
              <div className="bg-white/70 backdrop-blur-md p-6 rounded-2xl border border-gray-200/60 shadow-lg hover:shadow-xl transition-all">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">In Progress</p>
                    <p className="text-3xl font-bold text-yellow-600 mt-1">
                      {stats.inProgress}
                    </p>
                  </div>
                  <div className="p-3 bg-yellow-500 rounded-xl shadow-md">
                    <Clock className="text-white" size={28} />
                  </div>
                </div>
              </div>

              {/* Resolved */}
              <div className="bg-white/70 backdrop-blur-md p-6 rounded-2xl border border-gray-200/60 shadow-lg hover:shadow-xl transition-all">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Resolved</p>
                    <p className="text-3xl font-bold text-green-600 mt-1">
                      {stats.resolved}
                    </p>
                  </div>
                  <div className="p-3 bg-green-500 rounded-xl shadow-md">
                    <CheckCircle className="text-white" size={28} />
                  </div>
                </div>
              </div>
            </div>

            {/* Tickets Section: MATCHED WITH ADMIN DASHBOARD */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 shadow-lg p-6">
              {/* Section Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-gradient-to-br from-indigo-500 to-purple-500 p-2 rounded-xl shadow-lg">
                  <MessageSquare className="text-white" size={20} />
                </div>

                <h2 className="text-xl font-bold text-gray-800">
                  My Tickets
                </h2>
              </div>

              {/* Tickets List */}
              {loading ? (
                <div className="text-center py-14">
                  <div className="animate-spin rounded-full h-14 w-14 border-4 border-indigo-200 border-t-indigo-600 mx-auto"></div>
                </div>
              ) : tickets.length === 0 ? (
                <div className="text-center py-16">
                  <div className="bg-gradient-to-br from-gray-100 to-gray-200 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <MessageSquare className="text-gray-400" size={40} />
                  </div>
                  <p className="text-gray-500 font-medium">No tickets assigned yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {tickets.map((ticket) => (
                    <TicketCard
                      key={ticket._id}
                      ticket={ticket}
                      onStatusUpdate={handleStatusUpdate}
                      showActions={{ canUpdateStatus: true }}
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

export default AgentDashboard;
