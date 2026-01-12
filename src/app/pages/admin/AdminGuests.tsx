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
  Calendar,
  DollarSign,
  AlertTriangle,
  CheckCircle,
  Eye,
  Ban,
  Mail,
  Wallet,
  Star
} from 'lucide-react';
import { mockAdminGuests } from '../../data/adminMockData';

export default function AdminGuests() {
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredGuests = mockAdminGuests.filter(guest => {
    const matchesFilter = filter === 'all' || guest.status === filter;
    const matchesSearch = guest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         guest.email.toLowerCase().includes(searchQuery.toLowerCase());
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
            <h1 className="text-3xl font-bold text-gray-900">Guest Management</h1>
            <p className="text-gray-600">Manage all registered guests on the platform</p>
          </div>
          <Button className="bg-[#FF385C] hover:bg-[#E31C5F]">
            Export List
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-5 gap-4 mb-6">
          <Card className="p-4">
            <p className="text-sm text-gray-600">Total Guests</p>
            <p className="text-2xl font-bold">{mockAdminGuests.length}</p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-gray-600">Active</p>
            <p className="text-2xl font-bold text-green-600">{mockAdminGuests.filter(g => g.status === 'active').length}</p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-gray-600">Suspended</p>
            <p className="text-2xl font-bold text-red-600">{mockAdminGuests.filter(g => g.status === 'suspended').length}</p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-gray-600">Total Bookings</p>
            <p className="text-2xl font-bold">{mockAdminGuests.reduce((a, b) => a + b.totalBookings, 0)}</p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-gray-600">Total Spent</p>
            <p className="text-2xl font-bold">LKR {(mockAdminGuests.reduce((a, b) => a + b.totalSpent, 0) / 1000).toFixed(0)}k</p>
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

        {/* Guests Table */}
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Guest</th>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Joined</th>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Bookings</th>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Total Spent</th>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Reviews</th>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Disputes</th>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Wallet</th>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Status</th>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredGuests.map((guest) => (
                  <tr key={guest.id} className="border-b hover:bg-gray-50">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img src={guest.photo} alt={guest.name} className="w-10 h-10 rounded-full object-cover" />
                        <div>
                          <p className="font-medium">{guest.name}</p>
                          <p className="text-sm text-gray-500">{guest.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-1 text-sm">
                        <Calendar className="w-3 h-3 text-gray-400" />
                        {guest.joinedDate}
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="font-medium">{guest.totalBookings}</span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-1">
                        <DollarSign className="w-3 h-3 text-gray-400" />
                        <span className="font-medium">LKR {guest.totalSpent.toLocaleString()}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-[#FF385C]" />
                        <span>{guest.reviewsGiven}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      {guest.disputeCount > 0 ? (
                        <Badge className="bg-red-100 text-red-800">
                          <AlertTriangle className="w-3 h-3 mr-1" />
                          {guest.disputeCount}
                        </Badge>
                      ) : (
                        <Badge className="bg-green-100 text-green-800">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          None
                        </Badge>
                      )}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-1">
                        <Wallet className="w-3 h-3 text-gray-400" />
                        <span className={guest.walletBalance > 0 ? 'text-green-600 font-medium' : ''}>
                          LKR {guest.walletBalance.toLocaleString()}
                        </span>
                      </div>
                    </td>
                    <td className="p-4">
                      {getStatusBadge(guest.status)}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Mail className="w-4 h-4" />
                        </Button>
                        {guest.status === 'active' ? (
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
            <p className="text-sm text-gray-600">Showing {filteredGuests.length} of {mockAdminGuests.length} guests</p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" disabled>Previous</Button>
              <Button variant="outline" size="sm" className="bg-[#FF385C] text-white">1</Button>
              <Button variant="outline" size="sm">2</Button>
              <Button variant="outline" size="sm">Next</Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
