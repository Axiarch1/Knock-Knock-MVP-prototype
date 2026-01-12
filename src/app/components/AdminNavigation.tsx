import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  UserPlus,
  Users,
  UserCheck,
  Calendar,
  XCircle,
  AlertTriangle,
  CreditCard,
  Wallet,
  BarChart3,
  MessageSquare,
  Image,
  Settings,
  LogOut,
  ChefHat
} from 'lucide-react';

export default function AdminNavigation() {
  const location = useLocation();

  const menuItems = [
    { path: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/admin/applications', icon: UserPlus, label: 'Applications', badge: 8 },
    { path: '/admin/hosts', icon: ChefHat, label: 'Hosts' },
    { path: '/admin/guests', icon: Users, label: 'Guests' },
    { path: '/admin/bookings', icon: Calendar, label: 'Bookings' },
    { path: '/admin/cancellations', icon: XCircle, label: 'Cancellations', badge: 2 },
    { path: '/admin/disputes', icon: AlertTriangle, label: 'Disputes', badge: 3 },
    { path: '/admin/transactions', icon: CreditCard, label: 'Transactions' },
    { path: '/admin/payouts', icon: Wallet, label: 'Payouts', badge: 1 },
    { path: '/admin/reports', icon: BarChart3, label: 'Reports' },
    { path: '/admin/reviews', icon: MessageSquare, label: 'Reviews', badge: 2 },
    { path: '/admin/photos', icon: Image, label: 'Photos', badge: 1 },
    { path: '/admin/settings', icon: Settings, label: 'Settings' },
  ];

  const isActive = (path: string) => {
    if (path === '/admin') {
      return location.pathname === '/admin';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="w-64 bg-gray-900 min-h-screen flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-800">
        <Link to="/admin" className="flex items-center gap-2">
          <div className="text-xl font-bold text-white">Knock Knock</div>
        </Link>
        <div className="text-xs text-gray-400 mt-1">Admin Panel</div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                active
                  ? 'bg-[#FF385C] text-white'
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="flex-1">{item.label}</span>
              {item.badge && (
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  active ? 'bg-white text-[#FF385C]' : 'bg-[#FF385C] text-white'
                }`}>
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-800">
        <div className="flex items-center gap-3 px-4 py-3 mb-2">
          <img
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop"
            alt="Admin"
            className="w-8 h-8 rounded-full"
          />
          <div className="flex-1">
            <p className="text-sm text-white">Admin User</p>
            <p className="text-xs text-gray-400">Super Admin</p>
          </div>
        </div>
        <Link
          to="/"
          className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-gray-800 hover:text-white rounded-lg transition"
        >
          <LogOut className="w-5 h-5" />
          <span>Exit Admin</span>
        </Link>
      </div>
    </div>
  );
}
