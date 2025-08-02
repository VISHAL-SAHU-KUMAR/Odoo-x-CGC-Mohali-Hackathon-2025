import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { apiService } from '../services/api';
import { Ticket, TicketFilters as Filters, Category, User } from '../types';
import TicketCard from '../components/Tickets/TicketCard';
import TicketFilters from '../components/Tickets/TicketFilters';
import { TicketIcon } from 'lucide-react';

interface TicketListProps {
  showAllTickets?: boolean;
}

const TicketList: React.FC<TicketListProps> = ({ showAllTickets = false }) => {
  const { user } = useAuth();
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filters, setFilters] = useState<Filters>({
    sortBy: 'created',
    sortOrder: 'desc'
  });

  useEffect(() => {
    loadData();
  }, [filters, showAllTickets]);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [ticketsData, categoriesData, usersData] = await Promise.all([
        apiService.getTickets(filters),
        apiService.getCategories(),
        apiService.getUsers()
      ]);

      let filteredTickets = ticketsData;
      
      // If not showing all tickets, filter by current user
      if (!showAllTickets && user) {
        filteredTickets = ticketsData.filter(ticket => ticket.createdBy.id === user.id);
      }

      setTickets(filteredTickets);
      setCategories(categoriesData);
      setUsers(usersData);
    } catch (error) {
      console.error('Failed to load tickets:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleVote = async (ticketId: string, vote: 'up' | 'down') => {
    try {
      await apiService.voteTicket(ticketId, vote);
      // Refresh tickets to get updated vote counts
      loadData();
    } catch (error) {
      console.error('Failed to vote:', error);
    }
  };

  const title = showAllTickets ? 'All Tickets' : 'My Tickets';

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
          <p className="text-gray-600 mt-1">
            {showAllTickets 
              ? 'Manage and respond to all support tickets' 
              : 'Track and manage your support requests'
            }
          </p>
        </div>
      </div>

      <TicketFilters
        filters={filters}
        onFiltersChange={setFilters}
        categories={categories}
        users={users}
        showAssignedFilter={showAllTickets && (user?.role === 'agent' || user?.role === 'admin')}
      />

      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      ) : tickets.length === 0 ? (
        <div className="text-center py-12">
          <TicketIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No tickets found</h3>
          <p className="text-gray-600 mb-4">
            {showAllTickets 
              ? 'No tickets match your current filters.'
              : 'You haven\'t created any tickets yet.'
            }
          </p>
          {!showAllTickets && (
            <a
              href="/tickets/new"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              Create your first ticket
            </a>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {tickets.map((ticket) => (
            <TicketCard
              key={ticket.id}
              ticket={ticket}
              onVote={handleVote}
            />
          ))}
        </div>
      )}

      {tickets.length > 0 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-700">
            Showing {tickets.length} ticket{tickets.length !== 1 ? 's' : ''}
          </p>
          
          {/* Pagination could be added here */}
        </div>
      )}
    </div>
  );
};

export default TicketList;