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
  Download,
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  CreditCard,
  RefreshCcw,
  Wallet
} from 'lucide-react';
import { mockTransactions } from '../../data/adminMockData';

export default function AdminTransactions() {
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTransactions = mockTransactions.filter(txn => {
    const matchesFilter = filter === 'all' || txn.type === filter;
    const matchesSearch = txn.transactionId.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         txn.fromUser.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         txn.toUser.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'booking_payment':
        return <Badge className="bg-green-100 text-green-800">Payment</Badge>;
      case 'refund':
        return <Badge className="bg-orange-100 text-orange-800">Refund</Badge>;
      case 'payout':
        return <Badge className="bg-blue-100 text-blue-800">Payout</Badge>;
      case 'platform_fee':
        return <Badge className="bg-purple-100 text-purple-800">Platform Fee</Badge>;
      case 'store_credit':
        return <Badge className="bg-yellow-100 text-yellow-800">Store Credit</Badge>;
      default:
        return <Badge>{type}</Badge>;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-800">Completed</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>;
      case 'failed':
        return <Badge className="bg-red-100 text-red-800">Failed</Badge>;
      case 'processing':
        return <Badge className="bg-blue-100 text-blue-800">Processing</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'booking_payment':
        return <ArrowDownRight className="w-4 h-4 text-green-600" />;
      case 'refund':
        return <RefreshCcw className="w-4 h-4 text-orange-600" />;
      case 'payout':
        return <ArrowUpRight className="w-4 h-4 text-blue-600" />;
      case 'platform_fee':
        return <DollarSign className="w-4 h-4 text-purple-600" />;
      case 'store_credit':
        return <Wallet className="w-4 h-4 text-yellow-600" />;
      default:
        return <CreditCard className="w-4 h-4 text-gray-600" />;
    }
  };

  const totalInflow = mockTransactions
    .filter(t => t.type === 'booking_payment')
    .reduce((a, b) => a + b.amount, 0);
  
  const totalOutflow = mockTransactions
    .filter(t => t.type === 'payout' || t.type === 'refund')
    .reduce((a, b) => a + b.amount, 0);

  const platformRevenue = mockTransactions
    .filter(t => t.type === 'platform_fee')
    .reduce((a, b) => a + b.amount, 0);

  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminNavigation />
      
      <div className="flex-1 p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Transactions</h1>
            <p className="text-gray-600">View all platform transactions</p>
          </div>
          <Button className="bg-[#FF385C] hover:bg-[#E31C5F] gap-2">
            <Download className="w-4 h-4" />
            Export Report
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <ArrowDownRight className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Inflow</p>
                <p className="text-xl font-bold text-green-600">LKR {(totalInflow / 1000).toFixed(0)}k</p>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <ArrowUpRight className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Outflow</p>
                <p className="text-xl font-bold text-blue-600">LKR {(totalOutflow / 1000).toFixed(0)}k</p>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Platform Revenue</p>
                <p className="text-xl font-bold text-purple-600">LKR {(platformRevenue / 1000).toFixed(0)}k</p>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Transactions</p>
                <p className="text-xl font-bold">{mockTransactions.length}</p>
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
                placeholder="Search by transaction ID, user..." 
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
                variant={filter === 'booking_payment' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('booking_payment')}
                className={filter === 'booking_payment' ? 'bg-[#FF385C] hover:bg-[#E31C5F]' : ''}
              >
                Payments
              </Button>
              <Button
                variant={filter === 'payout' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('payout')}
                className={filter === 'payout' ? 'bg-[#FF385C] hover:bg-[#E31C5F]' : ''}
              >
                Payouts
              </Button>
              <Button
                variant={filter === 'refund' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('refund')}
                className={filter === 'refund' ? 'bg-[#FF385C] hover:bg-[#E31C5F]' : ''}
              >
                Refunds
              </Button>
              <Button
                variant={filter === 'platform_fee' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('platform_fee')}
                className={filter === 'platform_fee' ? 'bg-[#FF385C] hover:bg-[#E31C5F]' : ''}
              >
                Fees
              </Button>
            </div>
            <Button variant="outline" className="gap-2">
              <Filter className="w-4 h-4" />
              Date Range
            </Button>
          </div>
        </Card>

        {/* Transactions Table */}
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Transaction ID</th>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Type</th>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">From</th>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">To</th>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Booking</th>
                  <th className="text-right p-4 font-medium text-sm text-gray-600">Amount</th>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Method</th>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Date</th>
                  <th className="text-left p-4 font-medium text-sm text-gray-600">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.map((txn) => (
                  <tr key={txn.id} className="border-b hover:bg-gray-50">
                    <td className="p-4">
                      <span className="font-mono text-sm">{txn.transactionId}</span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        {getTypeIcon(txn.type)}
                        {getTypeBadge(txn.type)}
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="text-sm">{txn.fromUser}</span>
                    </td>
                    <td className="p-4">
                      <span className="text-sm">{txn.toUser}</span>
                    </td>
                    <td className="p-4">
                      {txn.bookingNumber ? (
                        <span className="font-mono text-sm text-[#FF385C]">{txn.bookingNumber}</span>
                      ) : (
                        <span className="text-sm text-gray-400">—</span>
                      )}
                    </td>
                    <td className="p-4 text-right">
                      <span className={`font-medium ${
                        txn.type === 'booking_payment' || txn.type === 'platform_fee' 
                          ? 'text-green-600' 
                          : txn.type === 'refund' || txn.type === 'payout'
                          ? 'text-blue-600'
                          : ''
                      }`}>
                        {txn.type === 'refund' || txn.type === 'payout' ? '-' : '+'}
                        LKR {txn.amount.toLocaleString()}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="text-sm text-gray-600">{txn.paymentMethod}</span>
                    </td>
                    <td className="p-4">
                      <span className="text-sm">{txn.date}</span>
                    </td>
                    <td className="p-4">
                      {getStatusBadge(txn.status)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="p-4 border-t flex items-center justify-between">
            <p className="text-sm text-gray-600">Showing {filteredTransactions.length} of {mockTransactions.length} transactions</p>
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
