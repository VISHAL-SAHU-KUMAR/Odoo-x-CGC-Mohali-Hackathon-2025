import React from 'react';
import { Link } from 'react-router-dom';
import { 
  CalendarIcon, 
  UserIcon, 
  MessageCircleIcon, 
  ThumbsUpIcon, 
  ThumbsDownIcon,
  ClockIcon,
  AlertCircleIcon,
  CheckCircleIcon,
  XCircleIcon
} from 'lucide-react';
import { Ticket } from '../../types';

interface TicketCardProps {
  ticket: Ticket;
  onVote?: (ticketId: string, vote: 'up' | 'down') => void;
}

const TicketCard: React.FC<TicketCardProps> = ({ ticket, onVote }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'in-progress':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'resolved':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'closed':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'high':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'open':
        return <ClockIcon className="h-3 w-3" />;
      case 'in-progress':
        return <AlertCircleIcon className="h-3 w-3" />;
      case 'resolved':
        return <CheckCircleIcon className="h-3 w-3" />;
      case 'closed':
        return <XCircleIcon className="h-3 w-3" />;
      default:
        return <ClockIcon className="h-3 w-3" />;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <Link
              to={`/tickets/${ticket.id}`}
              className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors duration-200 line-clamp-2"
            >
              {ticket.title}
            </Link>
            <p className="text-gray-600 mt-2 line-clamp-3">
              {ticket.description}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(ticket.status)}`}
            >
              {getStatusIcon(ticket.status)}
              <span className="ml-1 capitalize">{ticket.status.replace('-', ' ')}</span>
            </span>
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getPriorityColor(ticket.priority)}`}
            >
              <span className="capitalize">{ticket.priority}</span>
            </span>
          </div>
          
          <div 
            className="px-3 py-1 rounded-full text-xs font-medium"
            style={{ backgroundColor: `${ticket.category.color}20`, color: ticket.category.color }}
          >
            {ticket.category.name}
          </div>
        </div>

        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <UserIcon className="h-4 w-4" />
              <span>{ticket.createdBy.name}</span>
            </div>
            <div className="flex items-center space-x-1">
              <CalendarIcon className="h-4 w-4" />
              <span>{formatDate(ticket.createdAt)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <MessageCircleIcon className="h-4 w-4" />
              <span>{ticket.replies.length} replies</span>
            </div>
          </div>

          {onVote && (
            <div className="flex items-center space-x-2">
              <button
                onClick={() => onVote(ticket.id, 'up')}
                className="flex items-center space-x-1 px-2 py-1 rounded hover:bg-green-50 transition-colors duration-200"
              >
                <ThumbsUpIcon className="h-4 w-4 text-green-600" />
                <span className="text-green-600">{ticket.upvotes}</span>
              </button>
              <button
                onClick={() => onVote(ticket.id, 'down')}
                className="flex items-center space-x-1 px-2 py-1 rounded hover:bg-red-50 transition-colors duration-200"
              >
                <ThumbsDownIcon className="h-4 w-4 text-red-600" />
                <span className="text-red-600">{ticket.downvotes}</span>
              </button>
            </div>
          )}
        </div>

        {ticket.assignedTo && (
          <div className="mt-3 pt-3 border-t border-gray-100">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <span>Assigned to:</span>
              <div className="flex items-center space-x-1">
                <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">
                    {ticket.assignedTo.name.charAt(0)}
                  </span>
                </div>
                <span className="font-medium">{ticket.assignedTo.name}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TicketCard;