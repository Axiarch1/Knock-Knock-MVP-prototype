import React from 'react';
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navigation from '../components/Navigation';
import { Button } from '../components/ui/button';
import { Textarea } from '../components/ui/textarea';
import { Checkbox } from '../components/ui/checkbox';
import { Star } from 'lucide-react';
import { mockBookings, mockMenus } from '../data/mockData';

export default function HostReview() {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const booking = mockBookings.find(b => b.id === bookingId);
  const menu = booking ? mockMenus.find(m => m.id === booking.menuId) : null;

  const [overallRating, setOverallRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [respectful, setRespectful] = useState(true);
  const [goodCommunication, setGoodCommunication] = useState(true);
  const [clean, setClean] = useState(true);
  const [easyToWorkWith, setEasyToWorkWith] = useState(true);
  const [wouldHostAgain, setWouldHostAgain] = useState(true);
  const [publicFeedback, setPublicFeedback] = useState('');
  const [privateNotes, setPrivateNotes] = useState('');

  if (!booking || !menu) {
    return <div>Booking not found</div>;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Review submitted successfully! It will be published once the guest reviews you, or in 14 days.');
    navigate('/host/dashboard');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h1 className="text-2xl mb-2">Rate Your Guest: {booking.guestName}</h1>
          <p className="text-gray-600">Help other hosts by sharing your experience</p>
          
          {/* Booking Info */}
          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-4">
              <img src={booking.guestPhoto} alt={booking.guestName} className="w-16 h-16 rounded-full object-cover" />
              <div>
                <p className="font-medium">{booking.guestName}</p>
                <p className="text-sm text-gray-600">{menu.title}</p>
                <p className="text-sm text-gray-600">{booking.eventDate} • {booking.guests} guests</p>
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Overall Rating */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-lg mb-4">Overall Rating <span className="text-red-500">*</span></h2>
            <div className="flex items-center gap-4">
              {[1, 2, 3, 4, 5].map((rating) => (
                <button
                  key={rating}
                  type="button"
                  onMouseEnter={() => setHoverRating(rating)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setOverallRating(rating)}
                  className="focus:outline-none"
                >
                  <Star
                    className={`w-12 h-12 ${
                      rating <= (hoverRating || overallRating)
                        ? 'fill-[#FF385C] text-[#FF385C]'
                        : 'text-gray-300'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Category Checkboxes */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-lg mb-4">Guest Qualities (Optional)</h2>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="respectful"
                  checked={respectful}
                  onCheckedChange={(checked) => setRespectful(checked as boolean)}
                />
                <label htmlFor="respectful" className="text-sm cursor-pointer">
                  Respectful
                </label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="communication"
                  checked={goodCommunication}
                  onCheckedChange={(checked) => setGoodCommunication(checked as boolean)}
                />
                <label htmlFor="communication" className="text-sm cursor-pointer">
                  Good Communication
                </label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="clean"
                  checked={clean}
                  onCheckedChange={(checked) => setClean(checked as boolean)}
                />
                <label htmlFor="clean" className="text-sm cursor-pointer">
                  Clean (left space tidy)
                </label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="easy"
                  checked={easyToWorkWith}
                  onCheckedChange={(checked) => setEasyToWorkWith(checked as boolean)}
                />
                <label htmlFor="easy" className="text-sm cursor-pointer">
                  Easy to Work With
                </label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="again"
                  checked={wouldHostAgain}
                  onCheckedChange={(checked) => setWouldHostAgain(checked as boolean)}
                />
                <label htmlFor="again" className="text-sm cursor-pointer">
                  Would Host Again
                </label>
              </div>
            </div>
          </div>

          {/* Public Feedback */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-lg mb-2">Written Feedback (Optional)</h2>
            <p className="text-sm text-gray-600 mb-4">Share your experience hosting {booking.guestName}</p>
            <Textarea
              value={publicFeedback}
              onChange={(e) => setPublicFeedback(e.target.value)}
              placeholder="Share your experience..."
              className="min-h-24"
              maxLength={500}
            />
            <p className="text-sm text-gray-500 mt-2 text-right">{publicFeedback.length}/500</p>
            <p className="text-sm text-gray-500 mt-2">
              This feedback will be public and appear on the guest's profile (visible to other hosts)
            </p>
          </div>

          {/* Private Notes */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-lg mb-2">Private Notes (Optional)</h2>
            <p className="text-sm text-gray-600 mb-4">Internal notes (only you and Knock Knock team can see)</p>
            <Textarea
              value={privateNotes}
              onChange={(e) => setPrivateNotes(e.target.value)}
              placeholder="For flagging serious issues without public review..."
              className="min-h-20"
              maxLength={200}
            />
            <p className="text-sm text-gray-500 mt-2 text-right">{privateNotes.length}/200</p>
          </div>

          {/* Submit */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <Button
              type="submit"
              className="w-full bg-[#FF385C] hover:bg-[#E31C5F]"
              disabled={overallRating === 0}
            >
              Submit Review
            </Button>
            <p className="text-sm text-gray-500 text-center mt-4">
              Your review will be published once the guest reviews you, or in 14 days
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
