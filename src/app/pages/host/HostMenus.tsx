import React from 'react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navigation from '../../components/Navigation';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Switch } from '../../components/ui/switch';
import { Plus, Edit, Copy, Trash2, Eye, TrendingUp } from 'lucide-react';

export default function HostMenus() {
  const [menus, setMenus] = useState([
    {
      id: '1',
      title: 'Romantic Tuscan Dinner',
      image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop',
      price: 3500,
      courses: 4,
      dietary: ['Vegetarian option', 'Gluten-free available'],
      totalBookings: 45,
      rating: 4.9,
      revenue: 157500,
      active: true
    },
    {
      id: '2',
      title: 'Sicilian Seafood Feast',
      image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&h=300&fit=crop',
      price: 4200,
      courses: 4,
      dietary: ['Pescatarian'],
      totalBookings: 32,
      rating: 5.0,
      revenue: 134400,
      active: true
    },
    {
      id: '3',
      title: 'Vegetarian Italian',
      image: 'https://images.unsplash.com/photo-1572441713132-c542fc4fe282?w=400&h=300&fit=crop',
      price: 3000,
      courses: 4,
      dietary: ['Vegetarian', 'Vegan option'],
      totalBookings: 18,
      rating: 4.8,
      revenue: 54000,
      active: false
    }
  ]);

  const [filter, setFilter] = useState('all');

  const toggleMenuActive = (menuId: string) => {
    setMenus(menus.map(menu => 
      menu.id === menuId ? { ...menu, active: !menu.active } : menu
    ));
  };

  const filteredMenus = menus.filter(menu => {
    if (filter === 'active') return menu.active;
    if (filter === 'inactive') return !menu.active;
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl mb-2">Your Menus</h1>
            <p className="text-gray-600">Manage your menu offerings</p>
          </div>
          <Button className="bg-[#FF385C] hover:bg-[#E31C5F] gap-2">
            <Plus className="w-4 h-4" />
            Create New Menu
          </Button>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <div className="flex gap-4">
            <Button
              variant={filter === 'all' ? 'default' : 'outline'}
              onClick={() => setFilter('all')}
              className={filter === 'all' ? 'bg-[#FF385C] hover:bg-[#E31C5F]' : ''}
            >
              All ({menus.length})
            </Button>
            <Button
              variant={filter === 'active' ? 'default' : 'outline'}
              onClick={() => setFilter('active')}
              className={filter === 'active' ? 'bg-[#FF385C] hover:bg-[#E31C5F]' : ''}
            >
              Active ({menus.filter(m => m.active).length})
            </Button>
            <Button
              variant={filter === 'inactive' ? 'default' : 'outline'}
              onClick={() => setFilter('inactive')}
              className={filter === 'inactive' ? 'bg-[#FF385C] hover:bg-[#E31C5F]' : ''}
            >
              Inactive ({menus.filter(m => !m.active).length})
            </Button>
          </div>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMenus.map((menu) => (
            <div key={menu.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
              {/* Image */}
              <div className="relative aspect-[4/3]">
                <img src={menu.image} alt={menu.title} className="w-full h-full object-cover" />
                {!menu.active && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <Badge className="bg-white text-black">Inactive</Badge>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-medium text-lg">{menu.title}</h3>
                  <Switch
                    checked={menu.active}
                    onCheckedChange={() => toggleMenuActive(menu.id)}
                  />
                </div>

                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="outline">LKR {menu.price.toLocaleString()}/person</Badge>
                  <Badge variant="outline">{menu.courses} courses</Badge>
                </div>

                <div className="flex flex-wrap gap-1 mb-4">
                  {menu.dietary.map((tag, index) => (
                    <span key={index} className="text-xs bg-gray-100 px-2 py-1 rounded">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-2 mb-4 pb-4 border-b">
                  <div>
                    <p className="text-xs text-gray-600">Bookings</p>
                    <p className="font-medium">{menu.totalBookings}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Rating</p>
                    <p className="font-medium">{menu.rating} ★</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Revenue</p>
                    <p className="font-medium text-sm">
                      {(menu.revenue / 1000).toFixed(0)}k
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-4 gap-2">
                  <Button variant="outline" size="sm" className="gap-1">
                    <Edit className="w-3 h-3" />
                  </Button>
                  <Button variant="outline" size="sm" className="gap-1">
                    <Copy className="w-3 h-3" />
                  </Button>
                  <Button variant="outline" size="sm" className="gap-1">
                    <Eye className="w-3 h-3" />
                  </Button>
                  <Button variant="outline" size="sm" className="gap-1 text-red-600 hover:text-red-700">
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </div>

                {/* Performance Insights */}
                {menu.active && (
                  <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-start gap-2">
                      <TrendingUp className="w-4 h-4 text-blue-600 mt-0.5" />
                      <p className="text-xs text-blue-900">
                        Your price is competitive. View-to-booking rate: 12%
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredMenus.length === 0 && (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <p className="text-gray-500 mb-4">No {filter} menus found</p>
            <Button className="bg-[#FF385C] hover:bg-[#E31C5F] gap-2">
              <Plus className="w-4 h-4" />
              Create Your First Menu
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
