import React from 'react';
import { useState } from 'react';
import Navigation from '../../components/Navigation';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import { Search, Filter, Calendar, Users, MessageCircle, MapPin } from 'lucide-react';

export default function HostBookings() {
  const [activeTab, setActiveTab] = useState('all');
  const [selectedBooking, setSelectedBooking] = useState<string | null>('1');

  const tabs = [
    { id: 'all', label: 'All', count: 45 },
    { id: 'upcoming', label: 'Upcoming', count: 12 },
    { id: 'completed', label: 'Completed', count: 30 },
    { id: 'pending', label: 'Pending', count: 2 },
    { id: 'cancelled', label: 'Cancelled', count: 1 }
  ];

  const bookings = [
    {
      id: '1',
      guestName: 'Sarah Williams',
      guestPhoto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      bookingType: 'Preset',
      date: 'March 15, 2025',
      time: '19:00',
      guests: 4,
      menu: 'Romantic Tuscan Dinner',
      status: 'Confirmed',
      price: 14000,
      hasUnread: true,
      location: 'Colombo 5',
      previousBookings: 3,
      guestRating: 4.8
    },
    {
      id: '2',
      guestName: 'John Davis',
      guestPhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      bookingType: 'Custom Request',
      date: 'March 18, 2025',
      time: '20:00',
      guests: 6,
      menu: 'Custom Seafood Menu',
      status: 'Pending',
      price: 25200,
      hasUnread: true,
      location: 'Colombo 3',
      previousBookings: 0,
      guestRating: null
    },
    {
      id: '3',
      guestName: 'Emma Thompson',
      guestPhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
      bookingType: 'Preset',
      date: 'March 20, 2025',
      time: '18:30',
      guests: 2,
      menu: 'Romantic Tuscan Dinner',
      status: 'Confirmed',
      price: 7000,
      hasUnread: false,
      location: 'Colombo 7',
      previousBookings: 1,
      guestRating: 5.0
    }
  ];

  const selectedBookingData = bookings.find(b => b.id === selectedBooking);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Confirmed': return 'bg-green-100 text-green-800';
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      case 'Completed': return 'bg-blue-100 text-blue-800';
      case 'Cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl mb-2">Bookings</h1>
          <p className="text-gray-600">Manage all your bookings and requests</p>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm mb-6">
          <div className="flex border-b overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-4 font-medium whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-b-2 border-[#FF385C] text-[#FF385C]'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab.label} <span className="ml-1 text-sm">({tab.count})</span>
              </button>
            ))}
          </div>

          {/* Filters */}
          <div className="p-4 flex gap-4 border-b">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input placeholder="Search bookings..." className="pl-10" />
            </div>
            <Button variant="outline" className="gap-2">
              <Filter className="w-4 h-4" />
              Filters
            </Button>
          </div>

          {/* Split View */}
          <div className="grid grid-cols-1 lg:grid-cols-2 divide-x min-h-[600px]">
            {/* Booking List */}
            <div className="overflow-y-auto max-h-[600px]">
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  onClick={() => setSelectedBooking(booking.id)}
                  className={`p-4 border-b cursor-pointer hover:bg-gray-50 transition ${
                    selectedBooking === booking.id ? 'bg-blue-50' : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={booking.guestPhoto}
                      alt={booking.guestName}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-medium truncate">{booking.guestName}</h3>
                        {booking.hasUnread && (
                          <div className="w-2 h-2 bg-[#FF385C] rounded-full"></div>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className="text-xs">
                          {booking.bookingType}
                        </Badge>
                        <Badge className={`text-xs ${getStatusColor(booking.status)}`}>
                          {booking.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-1">
                        {booking.date} • {booking.time}
                      </p>
                      <p className="text-sm text-gray-600">
                        {booking.guests} guests • {booking.menu}
                      </p>
                      <p className="text-sm font-medium text-green-600 mt-1">
                        LKR {booking.price.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Booking Detail Panel */}
            <div className="p-6 overflow-y-auto max-h-[600px]">
              {selectedBookingData ? (
                <div>
                  {/* Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                      <h2 className="text-xl font-medium">Booking #{selectedBookingData.id}</h2>
                      <Badge className={getStatusColor(selectedBookingData.status)}>
                        {selectedBookingData.status}
                      </Badge>
                    </div>
                    <Button variant="outline" className="gap-2">
                      <MessageCircle className="w-4 h-4" />
                      Message
                    </Button>
                  </div>

                  {/* Guest Information */}
                  <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                    <h3 className="font-medium mb-3">Guest Information</h3>
                    <div className="flex items-center gap-4 mb-3">
                      <img
                        src={selectedBookingData.guestPhoto}
                        alt={selectedBookingData.guestName}
                        className="w-16 h-16 rounded-full object-cover"
                      />
                      <div>
                        <p className="font-medium">{selectedBookingData.guestName}</p>
                        {selectedBookingData.guestRating && (
                          <p className="text-sm text-gray-600">{selectedBookingData.guestRating} ★ rating</p>
                        )}
                        {selectedBookingData.previousBookings > 0 ? (
                          <p className="text-sm text-gray-600">
                            {selectedBookingData.previousBookings}{' '}
                            {selectedBookingData.previousBookings === 1 ? 'previous booking' : 'previous bookings'} with you
                          </p>
                        ) : (
                          <p className="text-sm text-gray-600">New guest</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Event Details */}
                  <div className="mb-6">
                    <h3 className="font-medium mb-3">Event Details</h3>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium">{selectedBookingData.date}</p>
                          <p className="text-sm text-gray-600">{selectedBookingData.time}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Users className="w-5 h-5 text-gray-400 mt-0.5" />
                        <p className="text-sm">{selectedBookingData.guests} guests</p>
                      </div>
                      <div className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                        <div>
                          <p className="text-sm">{selectedBookingData.location}</p>
                          <a href="#" className="text-sm text-[#FF385C] hover:underline">View on map</a>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Menu */}
                  <div className="mb-6">
                    <h3 className="font-medium mb-3">Menu</h3>
                    <p className="text-sm">{selectedBookingData.menu}</p>
                  </div>

                  {/* Financial */}
                  <div className="mb-6 p-4 bg-green-50 rounded-lg">
                    <h3 className="font-medium mb-3">Financial</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Base Price</span>
                        <span>LKR {selectedBookingData.price.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Your Earnings (after 15% fee)</span>
                        <span className="font-medium text-green-700">
                          LKR {(selectedBookingData.price * 0.85).toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between pt-2 border-t">
                        <span className="text-gray-600">Payment Status</span>
                        <Badge className="bg-green-100 text-green-800">Paid, In Escrow</Badge>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="space-y-3">
                    <Button className="w-full bg-[#FF385C] hover:bg-[#E31C5F]">
                      Message Guest
                    </Button>
                    <Button variant="outline" className="w-full">
                      View on Calendar
                    </Button>
                    {selectedBookingData.status === 'Pending' && (
                      <div className="flex gap-3">
                        <Button className="flex-1 bg-green-600 hover:bg-green-700">
                          Accept
                        </Button>
                        <Button variant="outline" className="flex-1">
                          Decline
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="h-full flex items-center justify-center text-gray-400">
                  Select a booking to view details
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
