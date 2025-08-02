import { User, Category, Ticket, Reply } from '../types';

export const mockCategories: Category[] = [
  {
    id: '1',
    name: 'Technical Support',
    description: 'Technical issues and bugs',
    color: '#3B82F6',
    createdAt: '2024-01-01'
  },
  {
    id: '2',
    name: 'Billing',
    description: 'Payment and billing inquiries',
    color: '#10B981',
    createdAt: '2024-01-01'
  },
  {
    id: '3',
    name: 'Feature Request',
    description: 'New feature suggestions',
    color: '#8B5CF6',
    createdAt: '2024-01-01'
  },
  {
    id: '4',
    name: 'General Inquiry',
    description: 'General questions and support',
    color: '#F59E0B',
    createdAt: '2024-01-01'
  }
];

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'user@demo.com',
    role: 'user',
    createdAt: '2024-01-01',
    status: 'active'
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'agent@demo.com',
    role: 'agent',
    createdAt: '2024-01-01',
    status: 'active'
  },
  {
    id: '3',
    name: 'Admin User',
    email: 'admin@demo.com',
    role: 'admin',
    createdAt: '2024-01-01',
    status: 'active'
  },
  {
    id: '4',
    name: 'Sarah Wilson',
    email: 'sarah@demo.com',
    role: 'user',
    createdAt: '2024-01-02',
    status: 'active'
  },
  {
    id: '5',
    name: 'Mike Johnson',
    email: 'mike@demo.com',
    role: 'agent',
    createdAt: '2024-01-02',
    status: 'active'
  }
];

export const mockReplies: Reply[] = [
  {
    id: '1',
    content: 'Thank you for contacting support. We are investigating this issue.',
    author: mockUsers[1],
    createdAt: '2024-01-15T14:30:00Z',
    attachments: []
  },
  {
    id: '2',
    content: 'I have the same problem. Any updates on this?',
    author: mockUsers[3],
    createdAt: '2024-01-16T09:15:00Z',
    attachments: []
  }
];

export const mockTickets: Ticket[] = [
  {
    id: '1',
    title: 'Unable to login to my account',
    description: 'I keep getting an error message when trying to log in with my credentials. The error says "Invalid session" even though I just created the account yesterday.',
    status: 'in-progress',
    priority: 'high',
    category: mockCategories[0],
    createdBy: mockUsers[0],
    assignedTo: mockUsers[1],
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-15T14:30:00Z',
    upvotes: 5,
    downvotes: 0,
    attachments: [],
    replies: [mockReplies[0]]
  },
  {
    id: '2',
    title: 'Billing discrepancy in latest invoice',
    description: 'There seems to be an extra charge on my invoice that I cannot identify. Can someone please help me understand what this charge is for?',
    status: 'open',
    priority: 'medium',
    category: mockCategories[1],
    createdBy: mockUsers[3],
    createdAt: '2024-01-16T08:45:00Z',
    updatedAt: '2024-01-16T08:45:00Z',
    upvotes: 2,
    downvotes: 0,
    attachments: [],
    replies: []
  },
  {
    id: '3',
    title: 'Feature request: Dark mode',
    description: 'It would be great to have a dark mode option for the application. Many users prefer dark themes, especially when working in low-light environments.',
    status: 'resolved',
    priority: 'low',
    category: mockCategories[2],
    createdBy: mockUsers[0],
    assignedTo: mockUsers[4],
    createdAt: '2024-01-10T16:20:00Z',
    updatedAt: '2024-01-14T11:30:00Z',
    upvotes: 12,
    downvotes: 1,
    attachments: [],
    replies: [mockReplies[1]]
  },
  {
    id: '4',
    title: 'Application crashes on mobile',
    description: 'The mobile app keeps crashing when I try to access the dashboard. This happens consistently on both iOS and Android devices.',
    status: 'closed',
    priority: 'urgent',
    category: mockCategories[0],
    createdBy: mockUsers[3],
    assignedTo: mockUsers[1],
    createdAt: '2024-01-12T13:15:00Z',
    updatedAt: '2024-01-13T17:45:00Z',
    upvotes: 8,
    downvotes: 0,
    attachments: [],
    replies: []
  }
];