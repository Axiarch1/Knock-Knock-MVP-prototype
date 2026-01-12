import React from 'react';
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Plus, Minus } from 'lucide-react';
import Navigation from '../components/Navigation';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Calendar } from '../components/ui/calendar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { Textarea } from '../components/ui/textarea';
import { mockMenus, mockHosts } from '../data/mockData';

export default function MenuDetail() {
  const { menuId } = useParams();
  const navigate = useNavigate();
  const menu = mockMenus.find((m) => m.id === menuId);
  const host = menu ? mockHosts.find((h) => h.id === menu.hostId) : null;

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [selectedTime, setSelectedTime] = useState('');
  const [guestCount, setGuestCount] = useState(menu?.minGuests || 2);
  const [specialRequests, setSpecialRequests] = useState('');

  if (!menu || !host) {
    return <div>Menu not found</div>;
  }

  const images = [menu.image, menu.image, menu.image]; // Mock multiple images
  const serviceFee = menu.pricePerPerson * guestCount * 0.15;
  const total = menu.pricePerPerson * guestCount + serviceFee;

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleReserve = () => {
    navigate(`/checkout/${menuId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Side - Menu Details */}
          <div className="flex-1">
            {/* Image Carousel */}
            <div className="relative aspect-video rounded-lg overflow-hidden mb-6 bg-gray-200">
              <img
                src={images[currentImageIndex]}
                alt={menu.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {images.map((_, i) => (
                  <div
                    key={i}
                    className={`w-2 h-2 rounded-full ${
                      i === currentImageIndex ? 'bg-white' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Menu Info */}
            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <div className="mb-4">
                <h1 className="text-3xl font-bold mb-2">{menu.title}</h1>
                <p className="text-gray-600">by {host.name}</p>
              </div>

              <div className="flex items-center gap-4 mb-6">
                <span className="text-2xl font-bold text-[#FF385C]">
                  LKR {menu.pricePerPerson.toLocaleString()}/person
                </span>
                <span className="text-gray-600">{menu.courses} Course Meal</span>
              </div>

              <p className="text-gray-700 mb-6">{menu.description}</p>

              {/* Course Listing */}
              <div className="mb-6">
                <h2 className="text-xl font-bold mb-4">Menu</h2>
                <div className="space-y-3">
                  {menu.coursesDetail.map((course, index) => (
                    <div key={index} className="border-l-4 border-[#FF385C] pl-4">
                      <h3 className="font-semibold">{course.name}</h3>
                      <p className="text-gray-600 text-sm">{course.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dietary Accommodations */}
              <div className="mb-6">
                <h3 className="font-semibold mb-2">Dietary Accommodations</h3>
                <div className="flex flex-wrap gap-2">
                  {menu.dietary.map((d) => (
                    <span key={d} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                      {d}
                    </span>
                  ))}
                </div>
              </div>

              {/* What's Included */}
              <div className="mb-6">
                <h3 className="font-semibold mb-2">What's Included</h3>
                <ul className="space-y-1 text-gray-700">
                  <li>• All ingredients</li>
                  <li>• Professional chef service</li>
                  <li>• Kitchen cleanup</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-2">What's Not Included</h3>
                <ul className="space-y-1 text-gray-700">
                  <li>• Alcohol (BYOB)</li>
                  <li>• Dinnerware rental</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right Side - Booking Panel */}
          <div className="lg:w-96 flex-shrink-0">
            <Card className="p-6 sticky top-24">
              <h2 className="text-xl font-bold mb-4">Book this experience</h2>

              {/* Date Selection */}
              <div className="mb-4">
                <label className="block text-sm font-semibold mb-2">Select Date</label>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-md border"
                  disabled={(date) => date < new Date()}
                />
              </div>

              {/* Time Selection */}
              <div className="mb-4">
                <label className="block text-sm font-semibold mb-2">Select Time</label>
                <Select value={selectedTime} onValueChange={setSelectedTime}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a time slot" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="lunch">Lunch (12:00 PM - 2:00 PM)</SelectItem>
                    <SelectItem value="dinner">Dinner (6:00 PM - 9:00 PM)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Guest Count */}
              <div className="mb-4">
                <label className="block text-sm font-semibold mb-2">Number of Guests</label>
                <div className="flex items-center justify-between border rounded-md p-3">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setGuestCount(Math.max(menu.minGuests, guestCount - 1))}
                    disabled={guestCount <= menu.minGuests}
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="font-semibold">{guestCount} guests</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setGuestCount(Math.min(menu.maxGuests, guestCount + 1))}
                    disabled={guestCount >= menu.maxGuests}
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Minimum {menu.minGuests} guests required
                </p>
              </div>

              {/* Price Breakdown */}
              <div className="mb-4 space-y-2 border-t pt-4">
                <div className="flex justify-between text-sm">
                  <span>Base Price ({guestCount} guests)</span>
                  <span>LKR {(menu.pricePerPerson * guestCount).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Service Fee (15%)</span>
                  <span>LKR {serviceFee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between font-bold text-lg border-t pt-2">
                  <span>Total</span>
                  <span>LKR {total.toLocaleString()}</span>
                </div>
                <p className="text-xs text-gray-500">Final price shown at checkout</p>
              </div>

              {/* Special Requests */}
              <div className="mb-4">
                <label className="block text-sm font-semibold mb-2">
                  Special Requests (Optional)
                </label>
                <Textarea
                  placeholder="E.g., celebration, dietary needs, timing adjustments"
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  maxLength={500}
                  rows={3}
                />
                <p className="text-xs text-gray-500 mt-1">{specialRequests.length}/500</p>
              </div>

              {/* Reserve Button */}
              <Button
                className="w-full bg-[#FF385C] hover:bg-[#E31C5F]"
                size="lg"
                onClick={handleReserve}
                disabled={!selectedDate || !selectedTime}
              >
                Reserve Now
              </Button>
              <p className="text-xs text-center text-gray-500 mt-2">
                Free cancellation until 24 hours before event
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
