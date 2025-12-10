import React, { useState, useEffect } from 'react';
import { UserPlus, Users as UsersIcon, Shield } from 'lucide-react';
import Sidebar from '../shared/Sidebar';
import Navbar from '../shared/Navbar';
import CreateAgent from './CreateAgent';
import { userAPI } from '../../services/api';

const AllUsers = () => {
  const [users, setUsers] = useState([]);
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [usersRes, agentsRes] = await Promise.all([
        userAPI.getAllUsers(),
        userAPI.getAllAgents(),
      ]);
      setUsers(usersRes.data.users);
      setAgents(agentsRes.data.agents);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleActive = async (userId, currentStatus) => {
    try {
      if (currentStatus) {
        await userAPI.deactivateUser(userId);
      } else {
        await userAPI.activateUser(userId);
      }
      loadData();
    } catch (error) {
      console.error('Error toggling user status:', error);
      alert('Failed to update user status');
    }
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />

        <div className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto">

            {/* Agents Section */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                  <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-3 rounded-xl shadow-lg shadow-purple-500/30">
                    <Shield className="text-white" size={24} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">Agents</h2>
                    <p className="text-gray-500 text-sm">Manage support team members</p>
                  </div>
                </div>

                <button
                  onClick={() => setShowModal(true)}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-xl hover:shadow-indigo-500/50 transform hover:-translate-y-0.5 transition-all"
                >
                  <UserPlus size={20} />
                  Create Agent
                </button>
              </div>

              <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 shadow-lg overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
                      <tr>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Name</th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Email</th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {agents.map((agent) => (
                        <tr key={agent._id} className="hover:bg-gray-50/50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-purple-500/30">
                                {agent.name.charAt(0).toUpperCase()}
                              </div>
                              <span className="text-sm font-semibold text-gray-800">{agent.name}</span>
                            </div>
                          </td>

                          <td className="px-6 py-4 text-sm text-gray-600">{agent.email}</td>

                          <td className="px-6 py-4">
                            <span
                              className={`px-3 py-1.5 text-xs font-bold rounded-xl ${
                                agent.active
                                  ? 'bg-gradient-to-r from-green-100 to-green-200 text-green-700'
                                  : 'bg-gradient-to-r from-red-100 to-red-200 text-red-700'
                              }`}
                            >
                              {agent.active ? '● Active' : '○ Inactive'}
                            </span>
                          </td>

                          <td className="px-6 py-4">
                            <button
                              onClick={() => handleToggleActive(agent._id, agent.active)}
                              className={`text-sm font-bold px-4 py-2 rounded-xl transition-all ${
                                agent.active
                                  ? 'text-red-600 hover:bg-red-50'
                                  : 'text-green-600 hover:bg-green-50'
                              }`}
                            >
                              {agent.active ? 'Deactivate' : 'Activate'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* All Users Section */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 p-3 rounded-xl shadow-lg shadow-indigo-500/30">
                  <UsersIcon className="text-white" size={24} />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">All Users</h2>
                  <p className="text-gray-500 text-sm">View all registered users</p>
                </div>
              </div>

              <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 shadow-lg overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
                      <tr>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Name</th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Email</th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Role</th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Status</th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100">
                      {users.map((user) => (
                        <tr key={user._id} className="hover:bg-gray-50/50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-500/30">
                                {user.name.charAt(0).toUpperCase()}
                              </div>
                              <span className="text-sm font-semibold text-gray-800">{user.name}</span>
                            </div>
                          </td>

                          <td className="px-6 py-4 text-sm text-gray-600">{user.email}</td>

                          <td className="px-6 py-4">
                            <span className="px-3 py-1.5 text-xs font-bold rounded-xl bg-gradient-to-r from-indigo-100 to-indigo-200 text-indigo-700 capitalize">
                              {user.role}
                            </span>
                          </td>

                          <td className="px-6 py-4">
                            <span
                              className={`px-3 py-1.5 text-xs font-bold rounded-xl ${
                                user.active
                                  ? 'bg-gradient-to-r from-green-100 to-green-200 text-green-700'
                                  : 'bg-gradient-to-r from-red-100 to-red-200 text-red-700'
                              }`}
                            >
                              {user.active ? '● Active' : '○ Inactive'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>

                  </table>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {showModal && (
        <CreateAgent
          onClose={() => setShowModal(false)}
          onSuccess={loadData}
        />
      )}
    </div>
  );
};

export default AllUsers;
