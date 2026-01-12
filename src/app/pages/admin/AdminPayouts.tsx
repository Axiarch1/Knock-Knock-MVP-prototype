import React from 'react';
import { useState } from 'react';
import AdminNavigation from '../../components/AdminNavigation';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Input } from '../../components/ui/input';
import {
  Search,
  CheckCircle,
  Clock,
  XCircle,
  DollarSign,
  Building,
  Eye
} from 'lucide-react';
import { mockPayoutRequests } from '../../data/adminMockData';

export default function AdminPayouts() {
  const [filter, setFilter] = useState('pending');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPayouts = mockPayoutRequests.filter(payout => {
    const matchesFilter = filter === 'all' || payout.status === filter;
    const matchesSearch = payout.hostName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         payout.hostEmail.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>;
      case 'processing':
        return <Badge className="bg-blue-100 text-blue-800">Processing</Badge>;
      case 'completed':
        return <Badge className="bg-green-100 text-green-800">Completed</Badge>;
      case 'failed':
        return <Badge className="bg-red-100 text-red-800">Failed</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const pendingTotal = mockPayoutRequests
    .filter(p => p.status === 'pending')
    .reduce((a, b) => a + b.amount, 0);

  const processingTotal = mockPayoutRequests
    .filter(p => p.status === 'processing')
    .reduce((a, b) => a + b.amount, 0);

  const completedTotal = mockPayoutRequests
    .filter(p => p.status === 'completed')
    .reduce((a, b) => a + b.amount, 0);

  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminNavigation />
      
      <div className="flex-1 p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Payouts</h1>
            <p className="text-gray-600">Process host payout requests</p>
          </div>
          <Button className="bg-[#FF385C] hover:bg-[#E31C5F]">
            Process All Pending
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Pending</p>
                <p className="text-xl font-bold">LKR {(pendingTotal / 1000).toFixed(0)}k</p>
                <p className="text-xs text-gray-500">{mockPayoutRequests.filter(p => p.status === 'pending').length} requests</p>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Processing</p>
                <p className="text-xl font-bold">LKR {(processingTotal / 1000).toFixed(0)}k</p>
                <p className="text-xs text-gray-500">{mockPayoutRequests.filter(p => p.status === 'processing').length} requests</p>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Completed (This Month)</p>
                <p className="text-xl font-bold">LKR {(completedTotal / 1000).toFixed(0)}k</p>
                <p className="text-xs text-gray-500">{mockPayoutRequests.filter(p => p.status === 'completed').length} requests</p>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <Building className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Paid Out</p>
                <p className="text-xl font-bold">LKR 4.2M</p>
                <p className="text-xs text-gray-500">All time</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <div className="p-4 flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input 
                placeholder="Search by host name or email..." 
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant={filter === 'pending' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('pending')}
                className={filter === 'pending' ? 'bg-[#FF385C] hover:bg-[#E31C5F]' : ''}
              >
                Pending ({mockPayoutRequests.filter(p => p.status === 'pending').length})
              </Button>
              <Button
                variant={filter === 'processing' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('processing')}
                className={filter === 'processing' ? 'bg-[#FF385C] hover:bg-[#E31C5F]' : ''}
              >
                Processing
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
                variant={filter === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('all')}
                className={filter === 'all' ? 'bg-[#FF385C] hover:bg-[#E31C5F]' : ''}
              >
                All
              </Button>
            </div>
          </div>
        </Card>

        {/* Payouts Table */}
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Host</th>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Bank Details</th>
                  <th className="text-right p-4 font-medium text-sm text-gray-600">Amount</th>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Bookings</th>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Requested</th>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Status</th>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPayouts.map((payout) => (
                  <tr key={payout.id} className="border-b hover:bg-gray-50">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img src={payout.hostPhoto} alt={payout.hostName} className="w-10 h-10 rounded-full object-cover" />
                        <div>
                          <p className="font-medium">{payout.hostName}</p>
                          <p className="text-sm text-gray-500">{payout.hostEmail}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="text-sm">
                        <p className="font-medium">{payout.bankName}</p>
                        <p className="text-gray-500">{payout.accountNumber}</p>
                      </div>
                    </td>
                    <td className="p-4 text-right">
                      <span className="font-bold text-lg">LKR {payout.amount.toLocaleString()}</span>
                    </td>
                    <td className="p-4">
                      <Badge variant="outline">{payout.bookingsIncluded} bookings</Badge>
                    </td>
                    <td className="p-4">
                      <span className="text-sm">{payout.requestedDate}</span>
                    </td>
                    <td className="p-4">
                      {getStatusBadge(payout.status)}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                        {payout.status === 'pending' && (
                          <>
                            <Button size="sm" className="bg-green-600 hover:bg-green-700">
                              Approve
                            </Button>
                            <Button variant="outline" size="sm" className="text-red-600">
                              Reject
                            </Button>
                          </>
                        )}
                        {payout.status === 'processing' && (
                          <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                            Mark Complete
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
            <p className="text-sm text-gray-600">Showing {filteredPayouts.length} of {mockPayoutRequests.length} payout requests</p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" disabled>Previous</Button>
              <Button variant="outline" size="sm" className="bg-[#FF385C] text-white">1</Button>
              <Button variant="outline" size="sm">Next</Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
