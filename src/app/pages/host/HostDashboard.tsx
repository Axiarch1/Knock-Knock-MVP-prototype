import React from 'react';
import { Link } from 'react-router-dom';
import Navigation from '../../components/Navigation';
import { Calendar, DollarSign, Star, TrendingUp, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '../../components/ui/button';

export default function HostDashboard() {
  // Mock data for the logged-in host
  const earnings = {
    thisMonth: {
      gross: 245000,
      platformFee: 36750,
      net: 208250
    },
    pending: 50000,
    available: 158250,
    paidOut: 0
  };

  const upcomingBookings = [
    { id: '1', date: 'Today', time: '19:00', guest: 'Sarah W.', guests: 4, menu: 'Romantic Tuscan Dinner' },
    { id: '2', date: 'Tomorrow', time: '12:00', guest: 'John D.', guests: 6, menu: 'Sicilian Seafood Feast' },
    { id: '3', date: 'Jan 17', time: '20:00', guest: 'Emma L.', guests: 2, menu: 'Romantic Tuscan Dinner' }
  ];

  const stats = {
    totalBookings: 156,
    thisMonth: 12,
    avgRating: 4.9,
    totalReviews: 142,
    responseRate: 98,
    avgResponseTime: '2.3 hours',
    completionRate: 99,
    cancellations: 2
  };

  const pendingActions = [
    { id: '1', type: 'review', text: '2 Reviews Pending', color: 'red' },
    { id: '2', type: 'request', text: '1 Custom Request Awaiting Response (expires in 2 days)', color: 'yellow' },
    { id: '3', type: 'cert', text: 'Health Certificate Expiring Soon (45 days)', color: 'green' }
  ];

  const recentActivity = [
    { id: '1', time: '2 hours ago', text: 'New booking from Sarah W. (Jan 20)' },
    { id: '2', time: '5 hours ago', text: 'Payment received: LKR 16,500' },
    { id: '3', time: 'Yesterday', text: 'Review submitted by John D. (5 stars)' },
    { id: '4', time: '2 days ago', text: 'Custom request from Mike L.' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl mb-2">Dashboard</h1>
          <p className="text-gray-600">Welcome back, Marco! Here's what's happening with your bookings.</p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Earnings Summary Card */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl">Earnings Summary</h2>
              <DollarSign className="w-6 h-6 text-[#FF385C]" />
            </div>
            
            <div className="mb-6">
              <p className="text-sm text-gray-600 mb-1">This Month</p>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Gross Earnings</span>
                  <span className="font-medium">LKR {earnings.thisMonth.gross.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Platform Fee (15%)</span>
                  <span className="text-red-600">-LKR {earnings.thisMonth.platformFee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between pt-2 border-t">
                  <span className="font-medium">Net Earnings</span>
                  <span className="font-medium text-green-600">LKR {earnings.thisMonth.net.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="p-3 bg-orange-50 rounded-lg">
                <p className="text-xs text-gray-600 mb-1">Pending</p>
                <p className="text-sm font-medium">LKR {earnings.pending.toLocaleString()}</p>
                <p className="text-xs text-gray-500">2 events</p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <p className="text-xs text-gray-600 mb-1">Available</p>
                <p className="text-sm font-medium">LKR {earnings.available.toLocaleString()}</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-600 mb-1">Paid Out</p>
                <p className="text-sm font-medium">LKR {earnings.paidOut.toLocaleString()}</p>
              </div>
            </div>

            <Button className="w-full bg-[#FF385C] hover:bg-[#E31C5F]">
              Request Payout
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center gap-3 mb-4">
                <Calendar className="w-5 h-5 text-[#FF385C]" />
                <h3 className="font-medium">Total Bookings</h3>
              </div>
              <p className="text-3xl font-medium mb-1">{stats.totalBookings}</p>
              <p className="text-sm text-green-600">+{stats.thisMonth} this month</p>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center gap-3 mb-4">
                <Star className="w-5 h-5 text-[#FF385C]" />
                <h3 className="font-medium">Average Rating</h3>
              </div>
              <p className="text-3xl font-medium mb-1">{stats.avgRating} ★</p>
              <p className="text-sm text-gray-600">From {stats.totalReviews} reviews</p>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-5 h-5 text-[#FF385C]" />
                <h3 className="font-medium">Response Rate</h3>
              </div>
              <p className="text-3xl font-medium mb-1">{stats.responseRate}%</p>
              <p className="text-sm text-gray-600">Avg: {stats.avgResponseTime}</p>
            </div>
          </div>
        </div>

        {/* Second Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Upcoming Bookings */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-medium">Upcoming Bookings</h2>
              <Link to="/host/bookings" className="text-sm text-[#FF385C] hover:underline">
                View All
              </Link>
            </div>

            <div className="space-y-3">
              {upcomingBookings.map((booking) => (
                <div key={booking.id} className="p-3 border rounded-lg hover:border-[#FF385C] transition cursor-pointer">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium">{booking.date}</span>
                    <span className="text-sm text-gray-600">{booking.time}</span>
                  </div>
                  <p className="text-sm text-gray-600">{booking.guest} • {booking.guests} guests</p>
                  <p className="text-sm text-gray-500">{booking.menu}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Action Required */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-medium mb-4">Action Required</h2>
            
            <div className="space-y-3">
              {pendingActions.map((action) => (
                <div key={action.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                  {action.color === 'red' && <AlertCircle className="w-5 h-5 text-red-500 mt-0.5" />}
                  {action.color === 'yellow' && <Clock className="w-5 h-5 text-yellow-500 mt-0.5" />}
                  {action.color === 'green' && <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />}
                  <p className="text-sm flex-1">{action.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <div className="flex items-start gap-2">
                <TrendingUp className="w-5 h-5 text-blue-600 mt-0.5" />
                <p className="text-sm text-blue-900">
                  💡 Hosts who respond to requests within 1 hour get 30% more bookings!
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-medium mb-4">Recent Activity</h2>
          
          <div className="space-y-3">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3 pb-3 border-b last:border-0">
                <div className="w-2 h-2 bg-[#FF385C] rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm">{activity.text}</p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
