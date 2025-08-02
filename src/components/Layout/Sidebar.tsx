import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  TicketIcon, 
  PlusIcon, 
  UserIcon,
  SettingsIcon,
  UsersIcon,
  TagIcon,
  BarChart3Icon,
  HomeIcon
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const Sidebar: React.FC = () => {
  const { user } = useAuth();

  const getUserNavItems = () => {
    const baseItems = [
      { to: '/dashboard', icon: HomeIcon, label: 'Dashboard' },
      { to: '/tickets', icon: TicketIcon, label: 'My Tickets' },
      { to: '/tickets/new', icon: PlusIcon, label: 'Create Ticket' },
      { to: '/profile', icon: UserIcon, label: 'Profile' }
    ];

    if (user?.role === 'agent') {
      baseItems.splice(2, 0, 
        { to: '/tickets/all', icon: TicketIcon, label: 'All Tickets' }
      );
    }

    if (user?.role === 'admin') {
      baseItems.splice(2, 0, 
        { to: '/tickets/all', icon: TicketIcon, label: 'All Tickets' },
        { to: '/admin/users', icon: UsersIcon, label: 'Users' },
        { to: '/admin/categories', icon: TagIcon, label: 'Categories' },
        { to: '/admin/stats', icon: BarChart3Icon, label: 'Statistics' }
      );
    }

    return baseItems;
  };

  const navItems = getUserNavItems();

  return (
    <div className="w-64 bg-white shadow-sm border-r border-gray-200 h-full">
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-xl font-bold text-gray-900">QuickDesk</h1>
        <p className="text-sm text-gray-500 mt-1">Support System</p>
      </div>
      
      <nav className="mt-6 px-3">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${
                      isActive
                        ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                        : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                    }`
                  }
                >
                  <IconComponent
                    className={`mr-3 h-5 w-5 flex-shrink-0 transition-colors duration-200`}
                  />
                  {item.label}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="flex-shrink-0">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">
                {user?.name?.charAt(0).toUpperCase()}
              </span>
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              {user?.name}
            </p>
            <p className="text-xs text-gray-500 capitalize">
              {user?.role}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;