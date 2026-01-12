import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, User } from 'lucide-react';
import { Button } from './ui/button';

export default function Navigation() {
  const navigate = useNavigate();

  return (
    <nav className="border-b bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold text-[#FF385C]">Knock Knock</div>
          </Link>

          {/* Search */}
          <div className="hidden md:flex items-center space-x-4 flex-1 max-w-2xl mx-8">
            <div className="flex items-center border rounded-full px-4 py-2 shadow-sm hover:shadow-md transition-shadow cursor-pointer flex-1">
              <Search className="w-4 h-4 text-gray-400 mr-2" />
              <span className="text-sm text-gray-500">Search for home cooks...</span>
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center space-x-4">
            <Link to="/become-host">
              <Button variant="ghost" className="text-sm">
                Become a Host
              </Button>
            </Link>
            <Button 
              variant="ghost" 
              size="icon" 
              className="rounded-full"
              onClick={() => navigate('/admin')}
            >
              <User className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}