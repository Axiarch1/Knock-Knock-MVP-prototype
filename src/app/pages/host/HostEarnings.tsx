import React from 'react';
import { useState } from 'react';
import Navigation from '../../components/Navigation';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { DollarSign, Download, TrendingUp, Clock } from 'lucide-react';

export default function HostEarnings() {
  const [activeTab, setActiveTab] = useState('overview');

  const earnings = {
    available: 158250,
    pending: 50000,
    thisMonth: {
      gross: 245000,
      platformFee: 36750,
      net: 208250,
      bookings: 14
    },
    allTime: {
      total: 1245000,
      bookings: 156
    }
  };

  const transactions = [
    {
      id: '1',
      date: 'March 12, 2025',
      bookingId: 'BK001',
      guest: 'Sarah Williams',
      menu: 'Romantic Tuscan Dinner',
      gross: 14000,
      fee: 2100,
      net: 11900,
      status: 'Released'
    },
    {
      id: '2',
      date: 'March 10, 2025',
      bookingId: 'BK002',
      guest: 'John Davis',
      menu: 'Sicilian Seafood Feast',
      gross: 25200,
      fee: 3780,
      net: 21420,
      status: 'Released'
    },
    {
      id: '3',
      date: 'March 15, 2025',
      bookingId: 'BK003',
      guest: 'Emma Thompson',
      menu: 'Romantic Tuscan Dinner',
      gross: 16100,
      fee: 2415,
      net: 13685,
      status: 'Pending'
    }
  ];

  const payoutHistory = [
    {
      id: '1',
      date: 'February 28, 2025',
      amount: 185000,
      bank: 'Commercial Bank ****1234',
      status: 'Completed'
    },
    {
      id: '2',
      date: 'January 31, 2025',
      amount: 165000,
      bank: 'Commercial Bank ****1234',
      status: 'Completed'
    }
  ];

  const monthlyData = [
    { month: 'Sep', amount: 180000 },
    { month: 'Oct', amount: 195000 },
    { month: 'Nov', amount: 175000 },
    { month: 'Dec', amount: 210000 },
    { month: 'Jan', amount: 200000 },
    { month: 'Feb', amount: 185000 },
    { month: 'Mar', amount: 208250 }
  ];

  const maxAmount = Math.max(...monthlyData.map(d => d.amount));

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl mb-2">Earnings & Payouts</h1>
          <p className="text-gray-600">Track your income and request withdrawals</p>
        </div>

        {/* Balance Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-green-600" />
              </div>
              <p className="text-sm text-gray-600">Available for Payout</p>
            </div>
            <p className="text-3xl font-medium mb-2">LKR {earnings.available.toLocaleString()}</p>
            <Button className="w-full bg-[#FF385C] hover:bg-[#E31C5F]">
              Request Payout
            </Button>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-orange-600" />
              </div>
              <p className="text-sm text-gray-600">Pending (In Escrow)</p>
            </div>
            <p className="text-3xl font-medium mb-2">LKR {earnings.pending.toLocaleString()}</p>
            <p className="text-sm text-gray-500">2 bookings completed</p>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-blue-600" />
              </div>
              <p className="text-sm text-gray-600">Total Earned</p>
            </div>
            <p className="text-3xl font-medium mb-2">
              LKR {(earnings.allTime.total / 1000).toFixed(0)}k
            </p>
            <p className="text-sm text-gray-500">Since joining</p>
          </div>
        </div>

        {/* This Month Summary */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-lg font-medium mb-4">This Month (March 2025)</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <div>
              <p className="text-sm text-gray-600 mb-1">Gross Earnings</p>
              <p className="text-2xl font-medium">LKR {earnings.thisMonth.gross.toLocaleString()}</p>
              <p className="text-sm text-gray-500">{earnings.thisMonth.bookings} bookings</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Platform Fee (15%)</p>
              <p className="text-2xl font-medium text-red-600">
                -LKR {earnings.thisMonth.platformFee.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Net Earnings</p>
              <p className="text-2xl font-medium text-green-600">
                LKR {earnings.thisMonth.net.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Avg Per Booking</p>
              <p className="text-2xl font-medium">
                LKR {(earnings.thisMonth.net / earnings.thisMonth.bookings).toLocaleString(undefined, {maximumFractionDigits: 0})}
              </p>
            </div>
          </div>

          {/* Chart */}
          <div className="pt-6 border-t">
            <p className="text-sm font-medium mb-4">Monthly Earnings Trend</p>
            <div className="flex items-end gap-2 h-32">
              {monthlyData.map((data, index) => (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div className="w-full bg-[#FF385C] rounded-t" style={{ height: `${(data.amount / maxAmount) * 100}%` }}></div>
                  <p className="text-xs text-gray-600 mt-2">{data.month}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-6 py-4 font-medium ${
                activeTab === 'overview'
                  ? 'border-b-2 border-[#FF385C] text-[#FF385C]'
                  : 'text-gray-600'
              }`}
            >
              Transaction History
            </button>
            <button
              onClick={() => setActiveTab('payouts')}
              className={`px-6 py-4 font-medium ${
                activeTab === 'payouts'
                  ? 'border-b-2 border-[#FF385C] text-[#FF385C]'
                  : 'text-gray-600'
              }`}
            >
              Payout History
            </button>
          </div>

          {/* Transaction History */}
          {activeTab === 'overview' && (
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-gray-600">Showing all transactions</p>
                <Button variant="outline" size="sm" className="gap-2">
                  <Download className="w-4 h-4" />
                  Export CSV
                </Button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b">
                    <tr className="text-left text-sm text-gray-600">
                      <th className="pb-3">Date</th>
                      <th className="pb-3">Booking ID</th>
                      <th className="pb-3">Guest</th>
                      <th className="pb-3">Menu</th>
                      <th className="pb-3 text-right">Gross</th>
                      <th className="pb-3 text-right">Fee</th>
                      <th className="pb-3 text-right">Net</th>
                      <th className="pb-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((transaction) => (
                      <tr key={transaction.id} className="border-b last:border-0">
                        <td className="py-4 text-sm">{transaction.date}</td>
                        <td className="py-4 text-sm">
                          <a href="#" className="text-[#FF385C] hover:underline">
                            {transaction.bookingId}
                          </a>
                        </td>
                        <td className="py-4 text-sm">{transaction.guest}</td>
                        <td className="py-4 text-sm">{transaction.menu}</td>
                        <td className="py-4 text-sm text-right">
                          LKR {transaction.gross.toLocaleString()}
                        </td>
                        <td className="py-4 text-sm text-right text-red-600">
                          -LKR {transaction.fee.toLocaleString()}
                        </td>
                        <td className="py-4 text-sm text-right font-medium">
                          LKR {transaction.net.toLocaleString()}
                        </td>
                        <td className="py-4">
                          <Badge className={
                            transaction.status === 'Released'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }>
                            {transaction.status}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Payout History */}
          {activeTab === 'payouts' && (
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-gray-600">Your payout history</p>
              </div>

              <div className="space-y-4">
                {payoutHistory.map((payout) => (
                  <div key={payout.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p className="font-medium">LKR {payout.amount.toLocaleString()}</p>
                        <p className="text-sm text-gray-600">{payout.date}</p>
                      </div>
                      <Badge className="bg-green-100 text-green-800">
                        {payout.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600">{payout.bank}</p>
                    <Button variant="link" size="sm" className="text-[#FF385C] px-0">
                      Download Receipt
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
