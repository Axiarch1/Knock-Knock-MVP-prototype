import React from 'react';
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navigation from '../components/Navigation';
import { Button } from '../components/ui/button';
import { Textarea } from '../components/ui/textarea';
import { Plus, Minus } from 'lucide-react';
import { mockBookings, mockHosts, mockMenus } from '../data/mockData';

export default function ModifyBooking() {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const booking = mockBookings.find(b => b.id === bookingId);
  const host = booking ? mockHosts.find(h => h.id === booking.hostId) : null;
  const menu = booking ? mockMenus.find(m => m.id === booking.menuId) : null;

  const [newGuests, setNewGuests] = useState(booking?.guests || 4);
  const [message, setMessage] = useState('');

  if (!booking || !host || !menu) {
    return <div>Booking not found</div>;
  }

  const pricePerPerson = menu.pricePerPerson;
  const originalTotal = booking.guests * pricePerPerson;
  const newTotal = newGuests * pricePerPerson;
  const difference = newTotal - originalTotal;
  const isIncrease = difference > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Modification request sent to ${host.name}. You'll be notified when the chef responds (usually within 24 hours).`);
    navigate('/');
  };

  const incrementGuests = () => {
    if (newGuests < menu.maxGuests) {
      setNewGuests(newGuests + 1);
    }
  };

  const decrementGuests = () => {
    if (newGuests > menu.minGuests) {
      setNewGuests(newGuests - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h1 className="text-2xl mb-2">Modify Booking with {host.name}</h1>
          <p className="text-gray-600">Request changes to your booking details</p>
        </div>

        {/* Current Booking Details */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="font-medium mb-4">Current Booking Details</h2>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Date</span>
              <span className="font-medium">{booking.eventDate}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Time</span>
              <span className="font-medium">{booking.eventTime}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Guests</span>
              <span className="font-medium">{booking.guests} people</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Menu</span>
              <span className="font-medium">{menu.title}</span>
            </div>
            <div className="flex justify-between text-sm pt-3 border-t">
              <span className="text-gray-600">Total Paid</span>
              <span className="font-medium">LKR {originalTotal.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Modification Section */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-lg mb-4">What would you like to change?</h2>
            
            {/* Number of Guests */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Number of Guests</label>
              <div className="flex items-center gap-4">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={decrementGuests}
                  disabled={newGuests <= menu.minGuests}
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <div className="flex-1 text-center">
                  <span className="text-2xl font-medium">{newGuests}</span>
                  <span className="text-gray-600 text-sm ml-2">guests</span>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={incrementGuests}
                  disabled={newGuests >= menu.maxGuests}
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-sm text-gray-500 text-center mt-2">
                Min: {menu.minGuests} • Max: {menu.maxGuests}
              </p>
            </div>

            {/* Price Calculation */}
            {newGuests !== booking.guests && (
              <div className={`p-4 rounded-lg ${isIncrease ? 'bg-green-50 border border-green-200' : 'bg-blue-50 border border-blue-200'}`}>
                <h3 className="font-medium mb-3">Price Adjustment</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Original ({booking.guests} guests)</span>
                    <span>LKR {originalTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">New ({newGuests} guests)</span>
                    <span>LKR {newTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t font-medium">
                    <span>{isIncrease ? 'Additional Amount Due' : 'Refund Amount'}</span>
                    <span className={isIncrease ? 'text-green-700' : 'text-blue-700'}>
                      {isIncrease ? '+' : '-'} LKR {Math.abs(difference).toLocaleString()}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-gray-600 mt-3">
                  {isIncrease 
                    ? "You'll pay the difference after chef approves"
                    : "Refund issued after chef approves, subject to policy"
                  }
                </p>
              </div>
            )}
          </div>

          {/* Message to Chef */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-lg mb-2">Message to Chef (Optional)</h2>
            <p className="text-sm text-gray-600 mb-4">Explain why you need to modify</p>
            <Textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Example: Two more friends want to join! Can you accommodate?"
              className="min-h-24"
              maxLength={500}
            />
            <p className="text-sm text-gray-500 mt-2 text-right">{message.length}/500</p>
          </div>

          {/* Impact Summary */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="font-medium mb-3">Impact on Chef</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Additional Guests</span>
                <span className="font-medium">{isIncrease ? `+${newGuests - booking.guests}` : `${newGuests - booking.guests}`} people</span>
              </div>
              {isIncrease && (
                <>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Additional Earnings</span>
                    <span className="font-medium text-green-700">+LKR {Math.abs(difference * 0.85).toLocaleString()}</span>
                  </div>
                  <p className="text-xs text-gray-500 pt-2">
                    (After 15% platform commission)
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex gap-4">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => navigate(-1)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="flex-1 bg-[#FF385C] hover:bg-[#E31C5F]"
                disabled={newGuests === booking.guests}
              >
                Request Modification
              </Button>
            </div>
            <p className="text-sm text-gray-500 text-center mt-4">
              Chef {host.name} will respond within 24 hours
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
