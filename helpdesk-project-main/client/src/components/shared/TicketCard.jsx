import React from 'react';
import { Calendar, User, Tag } from 'lucide-react';

const TicketCard = ({ ticket, onStatusUpdate, onAssign, showActions, agents }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'open':
        return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'in-progress':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'resolved':
        return 'bg-green-100 text-green-700 border-green-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'medium':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'low':
        return 'bg-gray-100 text-gray-700 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getNextStatus = (currentStatus) => {
    if (currentStatus === 'open') return 'in-progress';
    if (currentStatus === 'in-progress') return 'resolved';
    return null;
  };

  const nextStatus = getNextStatus(ticket.status);

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">{ticket.title}</h3>
          <p className="text-gray-600 text-sm mb-3">{ticket.description}</p>
          
          <div className="flex flex-wrap gap-2 mb-3">
            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(ticket.status)}`}>
              {ticket.status.toUpperCase()}
            </span>
            <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getPriorityColor(ticket.priority)}`}>
              {ticket.priority.toUpperCase()}
            </span>
          </div>

          <div className="flex flex-wrap gap-4 text-xs text-gray-500">
            <div className="flex items-center gap-1">
              <Tag size={14} />
              <span>{ticket.category}</span>
            </div>
            <div className="flex items-center gap-1">
              <User size={14} />
              <span>
                {ticket.assignedTo ? ticket.assignedTo.name : 'Unassigned'}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar size={14} />
              <span>{new Date(ticket.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      </div>

      {showActions && (
        <div className="flex gap-2 mt-4 pt-4 border-t border-gray-200">
          {showActions.canUpdateStatus && nextStatus && (
            <button
              onClick={() => onStatusUpdate(ticket._id, nextStatus)}
              className="px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition"
            >
              Move to {nextStatus.replace('-', ' ')}
            </button>
          )}
          
          {showActions.canAssign && agents && (
            <select
              value={ticket.assignedTo?._id || ''}
              onChange={(e) => onAssign(ticket._id, e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            >
              <option value="">Unassigned</option>
              {agents.map((agent) => (
                <option key={agent._id} value={agent._id}>
                  {agent.name}
                </option>
              ))}
            </select>
          )}
        </div>
      )}
    </div>
  );
};

export default TicketCard;