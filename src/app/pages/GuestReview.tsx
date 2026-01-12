import React from 'react';
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navigation from '../components/Navigation';
import { Button } from '../components/ui/button';
import { Textarea } from '../components/ui/textarea';
import { Slider } from '../components/ui/slider';
import { Checkbox } from '../components/ui/checkbox';
import { Star, Upload, X } from 'lucide-react';
import { mockBookings, mockHosts, mockMenus } from '../data/mockData';

export default function GuestReview() {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const booking = mockBookings.find(b => b.id === bookingId);
  const host = booking ? mockHosts.find(h => h.id === booking.hostId) : null;
  const menu = booking ? mockMenus.find(m => m.id === booking.menuId) : null;

  const [overallRating, setOverallRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [foodQuality, setFoodQuality] = useState([4]);
  const [professionalism, setProfessionalism] = useState([4]);
  const [cleanliness, setCleanliness] = useState([4]);
  const [valueForMoney, setValueForMoney] = useState([4]);
  const [reviewText, setReviewText] = useState('');
  const [privateFeedback, setPrivateFeedback] = useState('');
  const [anonymous, setAnonymous] = useState(false);
  const [photos, setPhotos] = useState<string[]>([]);

  if (!booking || !host || !menu) {
    return <div>Booking not found</div>;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would submit to the backend
    alert('Review submitted successfully! Your review will be published after the chef reviews you, or in 14 days.');
    navigate('/');
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Mock photo upload
    if (e.target.files && photos.length < 10) {
      setPhotos([...photos, 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&h=200&fit=crop']);
    }
  };

  const removePhoto = (index: number) => {
    setPhotos(photos.filter((_, i) => i !== index));
  };

  const ratingLabels = ['Terrible', 'Poor', 'Okay', 'Good', 'Excellent'];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h1 className="text-2xl mb-2">Rate Your Experience with {host.name}</h1>
          <p className="text-gray-600">Your feedback helps the community and the chef improve</p>
          
          {/* Booking Info */}
          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-4">
              <img src={host.photo} alt={host.name} className="w-16 h-16 rounded-full object-cover" />
              <div>
                <p className="font-medium">{menu.title}</p>
                <p className="text-sm text-gray-600">{booking.eventDate} • {booking.guests} guests</p>
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Overall Rating */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-lg mb-4">Overall Rating <span className="text-red-500">*</span></h2>
            <div className="flex items-center gap-4 mb-2">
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
            <div className="flex justify-between text-sm text-gray-600">
              {ratingLabels.map((label) => (
                <span key={label}>{label}</span>
              ))}
            </div>
          </div>

          {/* Category Ratings */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-lg mb-4">Category Ratings (Optional)</h2>
            
            <div className="space-y-6">
              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm">Food Quality</label>
                  <span className="text-sm text-gray-600">{foodQuality[0]}/5</span>
                </div>
                <Slider
                  value={foodQuality}
                  onValueChange={setFoodQuality}
                  max={5}
                  min={1}
                  step={1}
                  className="w-full"
                />
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm">Professionalism</label>
                  <span className="text-sm text-gray-600">{professionalism[0]}/5</span>
                </div>
                <Slider
                  value={professionalism}
                  onValueChange={setProfessionalism}
                  max={5}
                  min={1}
                  step={1}
                  className="w-full"
                />
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm">Cleanliness</label>
                  <span className="text-sm text-gray-600">{cleanliness[0]}/5</span>
                </div>
                <Slider
                  value={cleanliness}
                  onValueChange={setCleanliness}
                  max={5}
                  min={1}
                  step={1}
                  className="w-full"
                />
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm">Value for Money</label>
                  <span className="text-sm text-gray-600">{valueForMoney[0]}/5</span>
                </div>
                <Slider
                  value={valueForMoney}
                  onValueChange={setValueForMoney}
                  max={5}
                  min={1}
                  step={1}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          {/* Written Review */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-lg mb-2">Written Review</h2>
            <p className="text-sm text-gray-600 mb-4">Share details of your experience</p>
            <Textarea
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              placeholder="What did you love? What could be improved?"
              className="min-h-32"
              maxLength={1000}
            />
            <p className="text-sm text-gray-500 mt-2 text-right">{reviewText.length}/1000</p>
          </div>

          {/* Photo Upload */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-lg mb-2">Add Photos (Optional)</h2>
            <p className="text-sm text-gray-600 mb-4">Add photos from your experience (up to 10)</p>
            
            <div className="grid grid-cols-5 gap-4">
              {photos.map((photo, index) => (
                <div key={index} className="relative aspect-square">
                  <img src={photo} alt={`Upload ${index + 1}`} className="w-full h-full object-cover rounded-lg" />
                  <button
                    type="button"
                    onClick={() => removePhoto(index)}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
              
              {photos.length < 10 && (
                <label className="aspect-square border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-gray-400 transition">
                  <Upload className="w-6 h-6 text-gray-400 mb-1" />
                  <span className="text-xs text-gray-500">Upload</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </label>
              )}
            </div>
          </div>

          {/* Private Feedback */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-lg mb-2">Private Note to Chef (Optional)</h2>
            <p className="text-sm text-gray-600 mb-4">Share constructive feedback directly with the chef (not published)</p>
            <Textarea
              value={privateFeedback}
              onChange={(e) => setPrivateFeedback(e.target.value)}
              placeholder="Share constructive feedback..."
              className="min-h-24"
              maxLength={500}
            />
            <p className="text-sm text-gray-500 mt-2 text-right">{privateFeedback.length}/500</p>
          </div>

          {/* Anonymous Option */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="anonymous"
                checked={anonymous}
                onCheckedChange={(checked) => setAnonymous(checked as boolean)}
              />
              <label htmlFor="anonymous" className="text-sm cursor-pointer">
                Post anonymously (hide my name - shows as "Verified Guest")
              </label>
            </div>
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
              Your review will be published after the chef reviews you (or in 14 days)
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
