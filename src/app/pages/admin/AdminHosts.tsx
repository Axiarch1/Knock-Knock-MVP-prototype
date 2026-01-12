import React from 'react';
import { useState } from 'react';
import AdminNavigation from '../../components/AdminNavigation';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Input } from '../../components/ui/input';
import {
  Search,
  Filter,
  MoreVertical,
  Star,
  MapPin,
  Calendar,
  DollarSign,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Eye,
  Ban,
  Mail
} from 'lucide-react';
import { mockAdminHosts } from '../../data/adminMockData';

export default function AdminHosts() {
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredHosts = mockAdminHosts.filter(host => {
    const matchesFilter = filter === 'all' || host.status === filter;
    const matchesSearch = host.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         host.email.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800">Active</Badge>;
      case 'suspended':
        return <Badge className="bg-red-100 text-red-800">Suspended</Badge>;
      case 'inactive':
        return <Badge className="bg-gray-100 text-gray-800">Inactive</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminNavigation />
      
      <div className="flex-1 p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Host Management</h1>
            <p className="text-gray-600">Manage all registered hosts on the platform</p>
          </div>
          <Button className="bg-[#FF385C] hover:bg-[#E31C5F]">
            Export List
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <Card className="p-4">
            <p className="text-sm text-gray-600">Total Hosts</p>
            <p className="text-2xl font-bold">{mockAdminHosts.length}</p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-gray-600">Active</p>
            <p className="text-2xl font-bold text-green-600">{mockAdminHosts.filter(h => h.status === 'active').length}</p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-gray-600">Suspended</p>
            <p className="text-2xl font-bold text-red-600">{mockAdminHosts.filter(h => h.status === 'suspended').length}</p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-gray-600">Avg Rating</p>
            <p className="text-2xl font-bold">{(mockAdminHosts.reduce((a, b) => a + b.rating, 0) / mockAdminHosts.length).toFixed(1)} ★</p>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <div className="p-4 flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input 
                placeholder="Search by name or email..." 
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant={filter === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('all')}
                className={filter === 'all' ? 'bg-[#FF385C] hover:bg-[#E31C5F]' : ''}
              >
                All
              </Button>
              <Button
                variant={filter === 'active' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('active')}
                className={filter === 'active' ? 'bg-[#FF385C] hover:bg-[#E31C5F]' : ''}
              >
                Active
              </Button>
              <Button
                variant={filter === 'suspended' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('suspended')}
                className={filter === 'suspended' ? 'bg-[#FF385C] hover:bg-[#E31C5F]' : ''}
              >
                Suspended
              </Button>
            </div>
            <Button variant="outline" className="gap-2">
              <Filter className="w-4 h-4" />
              More Filters
            </Button>
          </div>
        </Card>

        {/* Hosts Table */}
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Host</th>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Cuisine</th>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Location</th>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Rating</th>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Bookings</th>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Earnings</th>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Documents</th>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Status</th>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredHosts.map((host) => (
                  <tr key={host.id} className="border-b hover:bg-gray-50">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img src={host.photo} alt={host.name} className="w-10 h-10 rounded-full object-cover" />
                        <div>
                          <p className="font-medium">{host.name}</p>
                          <p className="text-sm text-gray-500">{host.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-wrap gap-1">
                        {host.cuisine.map((c) => (
                          <Badge key={c} variant="outline" className="text-xs">{c}</Badge>
                        ))}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-1 text-sm">
                        <MapPin className="w-3 h-3 text-gray-400" />
                        {host.location}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-[#FF385C] text-[#FF385C]" />
                        <span className="font-medium">{host.rating}</span>
                        <span className="text-sm text-gray-500">({host.reviewCount})</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="font-medium">{host.totalBookings}</span>
                    </td>
                    <td className="p-4">
                      <span className="font-medium">LKR {(host.totalEarnings / 1000).toFixed(0)}k</span>
                    </td>
                    <td className="p-4">
                      {host.documentsValid ? (
                        <Badge className="bg-green-100 text-green-800">
                          <CheckCircle className="w-3 h-3 mr-1" /> Valid
                        </Badge>
                      ) : (
                        <Badge className="bg-red-100 text-red-800">
                          <AlertTriangle className="w-3 h-3 mr-1" /> Expired
                        </Badge>
                      )}
                    </td>
                    <td className="p-4">
                      {getStatusBadge(host.status)}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Mail className="w-4 h-4" />
                        </Button>
                        {host.status === 'active' ? (
                          <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                            <Ban className="w-4 h-4" />
                          </Button>
                        ) : (
                          <Button variant="ghost" size="sm" className="text-green-600 hover:text-green-700">
                            <CheckCircle className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="p-4 border-t flex items-center justify-between">
            <p className="text-sm text-gray-600">Showing {filteredHosts.length} of {mockAdminHosts.length} hosts</p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" disabled>Previous</Button>
              <Button variant="outline" size="sm" className="bg-[#FF385C] text-white">1</Button>
              <Button variant="outline" size="sm">2</Button>
              <Button variant="outline" size="sm">3</Button>
              <Button variant="outline" size="sm">Next</Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
