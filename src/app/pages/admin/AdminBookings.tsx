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
  Clock,
  MapPin,
  Users,
  Eye,
  DollarSign
} from 'lucide-react';
import { mockAdminBookings } from '../../data/adminMockData';

export default function AdminBookings() {
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBookings = mockAdminBookings.filter(booking => {
    const matchesFilter = filter === 'all' || booking.status === filter;
    const matchesSearch = booking.bookingNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         booking.guestName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         booking.hostName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'upcoming':
        return <Badge className="bg-blue-100 text-blue-800">Upcoming</Badge>;
      case 'in_progress':
        return <Badge className="bg-yellow-100 text-yellow-800">In Progress</Badge>;
      case 'completed':
        return <Badge className="bg-green-100 text-green-800">Completed</Badge>;
      case 'cancelled':
        return <Badge className="bg-gray-100 text-gray-800">Cancelled</Badge>;
      case 'disputed':
        return <Badge className="bg-red-100 text-red-800">Disputed</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const getPaymentBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return <Badge className="bg-green-100 text-green-800">Paid</Badge>;
      case 'in_escrow':
        return <Badge className="bg-blue-100 text-blue-800">In Escrow</Badge>;
      case 'released':
        return <Badge className="bg-green-100 text-green-800">Released</Badge>;
      case 'refunded':
        return <Badge className="bg-orange-100 text-orange-800">Refunded</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>;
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
            <h1 className="text-3xl font-bold text-gray-900">Booking Management</h1>
            <p className="text-gray-600">View and manage all bookings on the platform</p>
          </div>
          <Button className="bg-[#FF385C] hover:bg-[#E31C5F]">
            Export Report
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-5 gap-4 mb-6">
          <Card className="p-4">
            <p className="text-sm text-gray-600">Total Bookings</p>
            <p className="text-2xl font-bold">{mockAdminBookings.length}</p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-gray-600">Upcoming</p>
            <p className="text-2xl font-bold text-blue-600">{mockAdminBookings.filter(b => b.status === 'upcoming').length}</p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-gray-600">Completed</p>
            <p className="text-2xl font-bold text-green-600">{mockAdminBookings.filter(b => b.status === 'completed').length}</p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-gray-600">Disputed</p>
            <p className="text-2xl font-bold text-red-600">{mockAdminBookings.filter(b => b.status === 'disputed').length}</p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-gray-600">Total Revenue</p>
            <p className="text-2xl font-bold">LKR {(mockAdminBookings.reduce((a, b) => a + b.totalAmount, 0) / 1000).toFixed(0)}k</p>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <div className="p-4 flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input 
                placeholder="Search by booking #, guest or host name..." 
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              <Button
                variant={filter === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('all')}
                className={filter === 'all' ? 'bg-[#FF385C] hover:bg-[#E31C5F]' : ''}
              >
                All
              </Button>
              <Button
                variant={filter === 'upcoming' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('upcoming')}
                className={filter === 'upcoming' ? 'bg-[#FF385C] hover:bg-[#E31C5F]' : ''}
              >
                Upcoming
              </Button>
              <Button
                variant={filter === 'in_progress' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('in_progress')}
                className={filter === 'in_progress' ? 'bg-[#FF385C] hover:bg-[#E31C5F]' : ''}
              >
                In Progress
              </Button>
              <Button
                variant={filter === 'completed' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('completed')}
                className={filter === 'completed' ? 'bg-[#FF385C] hover:bg-[#E31C5F]' : ''}
              >
                Completed
              </Button>
              <Button
                variant={filter === 'disputed' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('disputed')}
                className={filter === 'disputed' ? 'bg-[#FF385C] hover:bg-[#E31C5F]' : ''}
              >
                Disputed
              </Button>
            </div>
            <Button variant="outline" className="gap-2">
              <Filter className="w-4 h-4" />
              More Filters
            </Button>
          </div>
        </Card>

        {/* Bookings Table */}
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Booking #</th>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Guest</th>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Host</th>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Menu</th>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Event Date</th>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Amount</th>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Payment</th>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Status</th>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredBookings.map((booking) => (
                  <tr key={booking.id} className="border-b hover:bg-gray-50">
                    <td className="p-4">
                      <span className="font-mono text-sm text-[#FF385C]">{booking.bookingNumber}</span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <img src={booking.guestPhoto} alt={booking.guestName} className="w-8 h-8 rounded-full object-cover" />
                        <span className="text-sm">{booking.guestName}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <img src={booking.hostPhoto} alt={booking.hostName} className="w-8 h-8 rounded-full object-cover" />
                        <span className="text-sm">{booking.hostName}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="text-sm">{booking.menuTitle}</span>
                    </td>
                    <td className="p-4">
                      <div className="text-sm">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-gray-400" />
                          {booking.eventDate}
                        </div>
                        <div className="flex items-center gap-1 text-gray-500">
                          <Clock className="w-3 h-3" />
                          {booking.eventTime}
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="text-sm">
                        <p className="font-medium">LKR {booking.totalAmount.toLocaleString()}</p>
                        <p className="text-xs text-gray-500">Fee: LKR {booking.platformFee.toLocaleString()}</p>
                      </div>
                    </td>
                    <td className="p-4">
                      {getPaymentBadge(booking.paymentStatus)}
                    </td>
                    <td className="p-4">
                      {getStatusBadge(booking.status)}
                    </td>
                    <td className="p-4">
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="p-4 border-t flex items-center justify-between">
            <p className="text-sm text-gray-600">Showing {filteredBookings.length} of {mockAdminBookings.length} bookings</p>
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
