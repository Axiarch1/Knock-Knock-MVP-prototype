import React from 'react';
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navigation from '../components/Navigation';
import { Button } from '../components/ui/button';
import { Textarea } from '../components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { Label } from '../components/ui/label';
import { Checkbox } from '../components/ui/checkbox';
import { AlertCircle, CheckCircle } from 'lucide-react';
import { mockBookings, mockHosts, mockMenus } from '../data/mockData';

export default function CancelBooking() {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const booking = mockBookings.find(b => b.id === bookingId);
  const host = booking ? mockHosts.find(h => h.id === booking.hostId) : null;
  const menu = booking ? mockMenus.find(m => m.id === booking.menuId) : null;

  const [reason, setReason] = useState('');
  const [explanation, setExplanation] = useState('');
  const [refundType, setRefundType] = useState('store-credit');
  const [confirmed, setConfirmed] = useState(false);

  if (!booking || !host || !menu) {
    return <div>Booking not found</div>;
  }

  // Calculate days until event
  const eventDate = new Date(booking.eventDate);
  const today = new Date();
  const daysUntilEvent = Math.ceil((eventDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  
  const isEligibleFullRefund = daysUntilEvent >= 1; // 24+ hours
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (refundType === 'store-credit') {
      alert('Booking cancelled! LKR ' + booking.totalAmount.toLocaleString() + ' has been credited to your wallet.');
      navigate('/');
    } else {
      alert('Your cancellation request has been submitted for admin review. You will be notified within 24 hours.');
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h1 className="text-2xl mb-2">Cancel Booking with {host.name}?</h1>
          <p className="text-gray-600">Booking #{booking.bookingNumber}</p>
        </div>

        {/* Booking Summary */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="font-medium mb-4">Booking Summary</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Chef</span>
              <span className="font-medium">{host.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Date</span>
              <span className="font-medium">{booking.eventDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Time</span>
              <span className="font-medium">{booking.eventTime}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Menu</span>
              <span className="font-medium">{menu.title}</span>
            </div>
            <div className="flex justify-between pt-2 border-t">
              <span className="text-gray-600">Total Paid</span>
              <span className="font-medium">LKR {booking.totalAmount.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Cancellation Policy */}
        <div className={`rounded-lg p-4 mb-6 ${isEligibleFullRefund ? 'bg-green-50 border border-green-200' : 'bg-orange-50 border border-orange-200'}`}>
          <div className="flex items-start gap-3">
            {isEligibleFullRefund ? (
              <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
            ) : (
              <AlertCircle className="w-5 h-5 text-orange-600 mt-0.5" />
            )}
            <div>
              <h3 className="font-medium mb-1">Cancellation Policy</h3>
              {isEligibleFullRefund ? (
                <p className="text-sm text-gray-700">
                  Full refund eligible (event is {daysUntilEvent} days away)
                </p>
              ) : (
                <p className="text-sm text-gray-700">
                  Partial or no refund (event is less than 24 hours away - subject to admin review)
                </p>
              )}
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Reason for Cancellation */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-lg mb-4">Reason for Cancellation <span className="text-red-500">*</span></h2>
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#FF385C]"
              required
            >
              <option value="">Select a reason...</option>
              <option value="family-emergency">Family emergency</option>
              <option value="schedule-conflict">Schedule conflict</option>
              <option value="change-of-plans">Change of plans</option>
              <option value="health-issue">Health issue</option>
              <option value="found-another">Found another option</option>
              <option value="price-concerns">Price concerns</option>
              <option value="other">Other (please specify)</option>
            </select>
          </div>

          {/* Detailed Explanation */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-lg mb-2">Detailed Explanation (Optional)</h2>
            <p className="text-sm text-gray-600 mb-4">Tell us more (helps us improve)</p>
            <Textarea
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
              placeholder="Provide additional context..."
              className="min-h-24"
              maxLength={500}
            />
            <p className="text-sm text-gray-500 mt-2 text-right">{explanation.length}/500</p>
          </div>

          {/* Refund Preference */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-lg mb-4">Refund Preference <span className="text-red-500">*</span></h2>
            
            <RadioGroup value={refundType} onValueChange={setRefundType}>
              <div className="space-y-4">
                {/* Store Credit */}
                <div className="flex items-start space-x-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-[#FF385C] transition">
                  <RadioGroupItem value="store-credit" id="store-credit" className="mt-1" />
                  <Label htmlFor="store-credit" className="cursor-pointer flex-1">
                    <div className="font-medium mb-1">Store Credit (Instant)</div>
                    <div className="text-sm text-gray-600">
                      <p>LKR {booking.totalAmount.toLocaleString()} credited to your wallet immediately</p>
                      <p>Use anytime within 12 months</p>
                      <p className="text-green-600 font-medium mt-1">✓ No admin review needed</p>
                    </div>
                  </Label>
                </div>

                {/* Bank Refund */}
                <div className="flex items-start space-x-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-[#FF385C] transition">
                  <RadioGroupItem value="bank-refund" id="bank-refund" className="mt-1" />
                  <Label htmlFor="bank-refund" className="cursor-pointer flex-1">
                    <div className="font-medium mb-1">Refund to Original Payment Method</div>
                    <div className="text-sm text-gray-600">
                      <p>Bank refund takes 5-10 business days</p>
                      <p className="text-orange-600 font-medium mt-1">Subject to admin review</p>
                    </div>
                  </Label>
                </div>
              </div>
            </RadioGroup>
          </div>

          {/* Confirmation */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="confirm"
                checked={confirmed}
                onCheckedChange={(checked) => setConfirmed(checked as boolean)}
              />
              <label htmlFor="confirm" className="text-sm cursor-pointer">
                I understand the cancellation policy
              </label>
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
                Nevermind, Keep Booking
              </Button>
              <Button
                type="submit"
                className="flex-1 bg-red-500 hover:bg-red-600"
                disabled={!reason || !confirmed}
              >
                Cancel Booking
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
