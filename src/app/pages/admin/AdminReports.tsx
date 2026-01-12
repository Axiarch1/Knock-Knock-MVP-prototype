import React from 'react';
import AdminNavigation from '../../components/AdminNavigation';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import {
  Download,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Calendar,
  Users,
  ChefHat,
  BarChart3
} from 'lucide-react';
import { revenueData, platformStats } from '../../data/adminMockData';

export default function AdminReports() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminNavigation />
      
      <div className="flex-1 p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Revenue Reports</h1>
            <p className="text-gray-600">Platform analytics and financial reports</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
              <Calendar className="w-4 h-4" />
              Last 7 Months
            </Button>
            <Button className="bg-[#FF385C] hover:bg-[#E31C5F] gap-2">
              <Download className="w-4 h-4" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-green-600" />
              </div>
              <Badge className="bg-green-100 text-green-800 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> +22%
              </Badge>
            </div>
            <p className="text-2xl font-bold">LKR {(platformStats.totalRevenue / 1000000).toFixed(1)}M</p>
            <p className="text-sm text-gray-600">Total Revenue</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-purple-600" />
              </div>
              <Badge className="bg-green-100 text-green-800 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> +18%
              </Badge>
            </div>
            <p className="text-2xl font-bold">LKR {(platformStats.platformFees / 1000000).toFixed(1)}M</p>
            <p className="text-sm text-gray-600">Platform Fees (15%)</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-blue-600" />
              </div>
              <Badge className="bg-green-100 text-green-800 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> +15%
              </Badge>
            </div>
            <p className="text-2xl font-bold">{platformStats.totalBookings.toLocaleString()}</p>
            <p className="text-sm text-gray-600">Total Bookings</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-orange-600" />
              </div>
              <Badge className="bg-red-100 text-red-800 flex items-center gap-1">
                <TrendingDown className="w-3 h-3" /> -3%
              </Badge>
            </div>
            <p className="text-2xl font-bold">LKR {Math.round(platformStats.totalRevenue / platformStats.totalBookings).toLocaleString()}</p>
            <p className="text-sm text-gray-600">Avg. Booking Value</p>
          </Card>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-2 gap-6 mb-6">
          {/* Revenue Chart */}
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Monthly Revenue</h2>
            <div className="h-64 flex items-end justify-between gap-2">
              {revenueData.monthly.map((month, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center">
                  <div 
                    className="w-full bg-[#FF385C] rounded-t hover:bg-[#E31C5F] transition cursor-pointer"
                    style={{ height: `${(month.revenue / 6000000) * 200}px` }}
                    title={`LKR ${(month.revenue / 1000000).toFixed(1)}M`}
                  ></div>
                  <span className="text-xs text-gray-600 mt-2">{month.month}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t flex justify-between text-sm text-gray-600">
              <span>Total: LKR {(revenueData.monthly.reduce((a, b) => a + b.revenue, 0) / 1000000).toFixed(1)}M</span>
              <span>Avg: LKR {(revenueData.monthly.reduce((a, b) => a + b.revenue, 0) / revenueData.monthly.length / 1000000).toFixed(1)}M/month</span>
            </div>
          </Card>

          {/* Bookings Chart */}
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Monthly Bookings</h2>
            <div className="h-64 flex items-end justify-between gap-2">
              {revenueData.monthly.map((month, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center">
                  <div 
                    className="w-full bg-blue-500 rounded-t hover:bg-blue-600 transition cursor-pointer"
                    style={{ height: `${(month.bookings / 500) * 200}px` }}
                    title={`${month.bookings} bookings`}
                  ></div>
                  <span className="text-xs text-gray-600 mt-2">{month.month}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t flex justify-between text-sm text-gray-600">
              <span>Total: {revenueData.monthly.reduce((a, b) => a + b.bookings, 0).toLocaleString()} bookings</span>
              <span>Avg: {Math.round(revenueData.monthly.reduce((a, b) => a + b.bookings, 0) / revenueData.monthly.length)}/month</span>
            </div>
          </Card>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-3 gap-6">
          {/* Top Hosts */}
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Top Earning Hosts</h2>
            <div className="space-y-4">
              {revenueData.topHosts.map((host, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${
                    idx === 0 ? 'bg-yellow-500' : idx === 1 ? 'bg-gray-400' : idx === 2 ? 'bg-orange-400' : 'bg-gray-300'
                  }`}>
                    {idx + 1}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{host.name}</p>
                    <p className="text-xs text-gray-500">{host.bookings} bookings</p>
                  </div>
                  <p className="font-bold text-[#FF385C]">LKR {(host.earnings / 1000000).toFixed(1)}M</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Top Cuisines */}
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Bookings by Cuisine</h2>
            <div className="space-y-3">
              {revenueData.topCuisines.map((cuisine, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>{cuisine.cuisine}</span>
                    <span className="text-gray-600">{cuisine.bookings} ({cuisine.percentage}%)</span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full">
                    <div 
                      className="h-full bg-[#FF385C] rounded-full"
                      style={{ width: `${cuisine.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Platform Health */}
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Platform Health</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <ChefHat className="w-4 h-4 text-green-600" />
                  <span className="text-sm">Active Hosts</span>
                </div>
                <span className="font-bold">{platformStats.activeHosts}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-blue-600" />
                  <span className="text-sm">Active Guests</span>
                </div>
                <span className="font-bold">{platformStats.activeGuests.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-purple-600" />
                  <span className="text-sm">Completion Rate</span>
                </div>
                <span className="font-bold">{((platformStats.completedBookings / platformStats.totalBookings) * 100).toFixed(1)}%</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-yellow-600" />
                  <span className="text-sm">Avg Rating</span>
                </div>
                <span className="font-bold">{platformStats.averageRating} ★</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
