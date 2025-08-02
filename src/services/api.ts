import { Ticket, User, Category, TicketFilters } from '../types';
import { mockTickets, mockUsers, mockCategories } from './mockData';

// Mock API service - replace with real API calls
class ApiService {
  private delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

  async getTickets(filters?: TicketFilters): Promise<Ticket[]> {
    await this.delay(500);
    
    let filtered = [...mockTickets];
    
    if (filters?.status && filters.status !== 'all') {
      filtered = filtered.filter(ticket => ticket.status === filters.status);
    }
    
    if (filters?.category && filters.category !== 'all') {
      filtered = filtered.filter(ticket => ticket.category.id === filters.category);
    }
    
    if (filters?.priority && filters.priority !== 'all') {
      filtered = filtered.filter(ticket => ticket.priority === filters.priority);
    }
    
    if (filters?.search) {
      const search = filters.search.toLowerCase();
      filtered = filtered.filter(ticket => 
        ticket.title.toLowerCase().includes(search) ||
        ticket.description.toLowerCase().includes(search)
      );
    }
    
    // Sort
    if (filters?.sortBy) {
      filtered.sort((a, b) => {
        let aVal, bVal;
        
        switch (filters.sortBy) {
          case 'created':
            aVal = new Date(a.createdAt).getTime();
            bVal = new Date(b.createdAt).getTime();
            break;
          case 'updated':
            aVal = new Date(a.updatedAt).getTime();
            bVal = new Date(b.updatedAt).getTime();
            break;
          case 'replies':
            aVal = a.replies.length;
            bVal = b.replies.length;
            break;
          case 'votes':
            aVal = a.upvotes - a.downvotes;
            bVal = b.upvotes - b.downvotes;
            break;
          default:
            return 0;
        }
        
        const order = filters.sortOrder === 'desc' ? -1 : 1;
        return (aVal - bVal) * order;
      });
    }
    
    return filtered;
  }

  async getTicket(id: string): Promise<Ticket | null> {
    await this.delay(300);
    return mockTickets.find(ticket => ticket.id === id) || null;
  }

  async createTicket(ticketData: Partial<Ticket>): Promise<Ticket> {
    await this.delay(500);
    
    const newTicket: Ticket = {
      id: Date.now().toString(),
      title: ticketData.title || '',
      description: ticketData.description || '',
      status: 'open',
      priority: ticketData.priority || 'medium',
      category: ticketData.category || mockCategories[0],
      createdBy: ticketData.createdBy || mockUsers[0],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      upvotes: 0,
      downvotes: 0,
      attachments: [],
      replies: []
    };
    
    mockTickets.unshift(newTicket);
    return newTicket;
  }

  async updateTicket(id: string, updates: Partial<Ticket>): Promise<Ticket> {
    await this.delay(300);
    
    const ticketIndex = mockTickets.findIndex(t => t.id === id);
    if (ticketIndex === -1) throw new Error('Ticket not found');
    
    mockTickets[ticketIndex] = {
      ...mockTickets[ticketIndex],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    
    return mockTickets[ticketIndex];
  }

  async getCategories(): Promise<Category[]> {
    await this.delay(200);
    return mockCategories;
  }

  async getUsers(): Promise<User[]> {
    await this.delay(300);
    return mockUsers;
  }

  async voteTicket(ticketId: string, vote: 'up' | 'down'): Promise<void> {
    await this.delay(200);
    
    const ticket = mockTickets.find(t => t.id === ticketId);
    if (ticket) {
      if (vote === 'up') {
        ticket.upvotes += 1;
      } else {
        ticket.downvotes += 1;
      }
    }
  }
}

export const apiService = new ApiService();