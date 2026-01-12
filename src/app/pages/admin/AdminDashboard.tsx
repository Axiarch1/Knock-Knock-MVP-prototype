import React from 'react';
import { Link } from 'react-router-dom';
import AdminNavigation from '../../components/AdminNavigation';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import {
  Users,
  ChefHat,
  Calendar,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  Clock,
  CheckCircle,
  XCircle,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { platformStats, mockHostApplications, mockDisputes, mockCancellations } from '../../data/adminMockData';

export default function AdminDashboard() {
  const recentActivity = [
    { id: 1, type: 'booking', text: 'New booking KK-2025-0015 created', time: '5 min ago' },
    { id: 2, type: 'application', text: 'New host application from Nimal Perera', time: '15 min ago' },
    { id: 3, type: 'dispute', text: 'Dispute DISP-2025-003 escalated to urgent', time: '1 hour ago' },
    { id: 4, type: 'payout', text: 'Payout of LKR 158,250 processed for Marco Rossi', time: '2 hours ago' },
    { id: 5, type: 'review', text: 'Review flagged for moderation', time: '3 hours ago' },
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'booking': return <Calendar className="w-4 h-4 text-blue-500" />;
      case 'application': return <ChefHat className="w-4 h-4 text-green-500" />;
      case 'dispute': return <AlertTriangle className="w-4 h-4 text-red-500" />;
      case 'payout': return <DollarSign className="w-4 h-4 text-purple-500" />;
      case 'review': return <Clock className="w-4 h-4 text-orange-500" />;
      default: return <CheckCircle className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminNavigation />
      
      <div className="flex-1 p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here is what is happening on Knock Knock today.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <ChefHat className="w-6 h-6 text-blue-600" />
              </div>
              <Badge className="bg-green-100 text-green-800 flex items-center gap-1">
                <ArrowUpRight className="w-3 h-3" /> +12%
              </Badge>
            </div>
            <p className="text-2xl font-bold">{platformStats.totalHosts}</p>
            <p className="text-sm text-gray-600">Total Hosts</p>
            <p className="text-xs text-gray-500 mt-1">{platformStats.activeHosts} active</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <Badge className="bg-green-100 text-green-800 flex items-center gap-1">
                <ArrowUpRight className="w-3 h-3" /> +8%
              </Badge>
            </div>
            <p className="text-2xl font-bold">{platformStats.totalGuests.toLocaleString()}</p>
            <p className="text-sm text-gray-600">Total Guests</p>
            <p className="text-xs text-gray-500 mt-1">{platformStats.activeGuests.toLocaleString()} active</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-green-600" />
              </div>
              <Badge className="bg-green-100 text-green-800 flex items-center gap-1">
                <ArrowUpRight className="w-3 h-3" /> +15%
              </Badge>
            </div>
            <p className="text-2xl font-bold">{platformStats.totalBookings.toLocaleString()}</p>
            <p className="text-sm text-gray-600">Total Bookings</p>
            <p className="text-xs text-gray-500 mt-1">{platformStats.completedBookings.toLocaleString()} completed</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-[#FF385C]/10 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-[#FF385C]" />
              </div>
              <Badge className="bg-green-100 text-green-800 flex items-center gap-1">
                <ArrowUpRight className="w-3 h-3" /> +22%
              </Badge>
            </div>
            <p className="text-2xl font-bold">LKR {(platformStats.totalRevenue / 1000000).toFixed(1)}M</p>
            <p className="text-sm text-gray-600">Total Revenue</p>
            <p className="text-xs text-gray-500 mt-1">LKR {(platformStats.platformFees / 1000000).toFixed(1)}M in fees</p>
          </Card>
        </div>

        {/* Second Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Pending Actions */}
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Pending Actions</h2>
            <div className="space-y-4">
              <Link to="/admin/applications" className="flex items-center justify-between p-3 bg-orange-50 rounded-lg hover:bg-orange-100 transition">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                    <ChefHat className="w-4 h-4 text-orange-600" />
                  </div>
                  <span className="text-sm">Host Applications</span>
                </div>
                <Badge className="bg-orange-500 text-white">{platformStats.pendingApplications}</Badge>
              </Link>

              <Link to="/admin/cancellations" className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg hover:bg-yellow-100 transition">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                    <XCircle className="w-4 h-4 text-yellow-600" />
                  </div>
                  <span className="text-sm">Cancellation Requests</span>
                </div>
                <Badge className="bg-yellow-500 text-white">{mockCancellations.filter(c => c.status === 'pending').length}</Badge>
              </Link>

              <Link to="/admin/disputes" className="flex items-center justify-between p-3 bg-red-50 rounded-lg hover:bg-red-100 transition">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                    <AlertTriangle className="w-4 h-4 text-red-600" />
                  </div>
                  <span className="text-sm">Open Disputes</span>
                </div>
                <Badge className="bg-red-500 text-white">{mockDisputes.filter(d => d.status === 'open' || d.status === 'escalated').length}</Badge>
              </Link>

              <Link to="/admin/payouts" className="flex items-center justify-between p-3 bg-purple-50 rounded-lg hover:bg-purple-100 transition">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <DollarSign className="w-4 h-4 text-purple-600" />
                  </div>
                  <span className="text-sm">Pending Payouts</span>
                </div>
                <Badge className="bg-purple-500 text-white">LKR {(platformStats.pendingPayouts / 1000).toFixed(0)}k</Badge>
              </Link>
            </div>
          </Card>

          {/* Quick Stats */}
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Platform Health</h2>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Booking Completion Rate</span>
                  <span className="font-medium">{((platformStats.completedBookings / platformStats.totalBookings) * 100).toFixed(1)}%</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full">
                  <div 
                    className="h-full bg-green-500 rounded-full" 
                    style={{ width: `${(platformStats.completedBookings / platformStats.totalBookings) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Cancellation Rate</span>
                  <span className="font-medium">{((platformStats.cancelledBookings / platformStats.totalBookings) * 100).toFixed(1)}%</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full">
                  <div 
                    className="h-full bg-yellow-500 rounded-full" 
                    style={{ width: `${(platformStats.cancelledBookings / platformStats.totalBookings) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Dispute Rate</span>
                  <span className="font-medium">{((platformStats.disputedBookings / platformStats.totalBookings) * 100).toFixed(2)}%</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full">
                  <div 
                    className="h-full bg-red-500 rounded-full" 
                    style={{ width: `${(platformStats.disputedBookings / platformStats.totalBookings) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Average Rating</span>
                  <span className="font-medium">{platformStats.averageRating} / 5.0</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full">
                  <div 
                    className="h-full bg-[#FF385C] rounded-full" 
                    style={{ width: `${(platformStats.averageRating / 5) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </Card>

          {/* Recent Activity */}
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
            <div className="space-y-3">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start gap-3 pb-3 border-b last:border-0">
                  {getActivityIcon(activity.type)}
                  <div className="flex-1">
                    <p className="text-sm">{activity.text}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Third Row - Recent Applications and Disputes */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Applications */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Recent Host Applications</h2>
              <Link to="/admin/applications">
                <Button variant="outline" size="sm">View All</Button>
              </Link>
            </div>
            <div className="space-y-3">
              {mockHostApplications.slice(0, 3).map((app) => (
                <div key={app.id} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                  <img src={app.photo} alt={app.name} className="w-10 h-10 rounded-full object-cover" />
                  <div className="flex-1">
                    <p className="font-medium text-sm">{app.name}</p>
                    <p className="text-xs text-gray-600">{app.cuisine.join(', ')}</p>
                  </div>
                  <Badge className={
                    app.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    app.status === 'under_review' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }>
                    {app.status.replace('_', ' ')}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>

          {/* Recent Disputes */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Active Disputes</h2>
              <Link to="/admin/disputes">
                <Button variant="outline" size="sm">View All</Button>
              </Link>
            </div>
            <div className="space-y-3">
              {mockDisputes.slice(0, 3).map((dispute) => (
                <div key={dispute.id} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    dispute.priority === 'urgent' ? 'bg-red-100' : 'bg-yellow-100'
                  }`}>
                    <AlertTriangle className={`w-5 h-5 ${
                      dispute.priority === 'urgent' ? 'text-red-600' : 'text-yellow-600'
                    }`} />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{dispute.disputeNumber}</p>
                    <p className="text-xs text-gray-600">{dispute.issues[0]}</p>
                  </div>
                  <Badge className={
                    dispute.status === 'escalated' ? 'bg-red-100 text-red-800' :
                    dispute.status === 'open' ? 'bg-yellow-100 text-yellow-800' :
                    dispute.status === 'under_review' ? 'bg-blue-100 text-blue-800' :
                    'bg-green-100 text-green-800'
                  }>
                    {dispute.status.replace('_', ' ')}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
