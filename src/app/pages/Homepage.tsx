import React from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Calendar, Users, ChefHat } from 'lucide-react';
import Navigation from '../components/Navigation';
import HostCard from '../components/HostCard';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { mockHosts, cuisineTypes } from '../data/mockData';

export default function Homepage() {
  const navigate = useNavigate();
  const [location, setLocation] = useState('');
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState('');
  const [cuisine, setCuisine] = useState('All');

  const handleSearch = () => {
    navigate('/search');
  };

  const featuredHosts = mockHosts.slice(0, 4);

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-[#FF385C]/10 to-[#FF385C]/5 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">
              Experience Authentic Home Cooking
            </h1>
            <p className="text-xl text-gray-600">
              Book talented home cooks for an unforgettable dining experience
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-4xl mx-auto bg-white rounded-full shadow-xl p-2 flex flex-col md:flex-row gap-2">
            <div className="flex-1 flex items-center px-4 border-r">
              <MapPin className="w-5 h-5 text-gray-400 mr-2" />
              <Input
                type="text"
                placeholder="Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
              />
            </div>

            <div className="flex-1 flex items-center px-4 border-r">
              <Calendar className="w-5 h-5 text-gray-400 mr-2" />
              <Input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
              />
            </div>

            <div className="flex-1 flex items-center px-4 border-r">
              <Users className="w-5 h-5 text-gray-400 mr-2" />
              <Select value={guests} onValueChange={setGuests}>
                <SelectTrigger className="border-0 focus:ring-0">
                  <SelectValue placeholder="Guests" />
                </SelectTrigger>
                <SelectContent>
                  {[2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => (
                    <SelectItem key={num} value={num.toString()}>
                      {num} {num === 1 ? 'guest' : 'guests'}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex-1 flex items-center px-4 border-r">
              <ChefHat className="w-5 h-5 text-gray-400 mr-2" />
              <Select value={cuisine} onValueChange={setCuisine}>
                <SelectTrigger className="border-0 focus:ring-0">
                  <SelectValue placeholder="Cuisine" />
                </SelectTrigger>
                <SelectContent>
                  {cuisineTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button
              size="lg"
              className="bg-[#FF385C] hover:bg-[#E31C5F] rounded-full px-8"
              onClick={handleSearch}
            >
              <Search className="w-5 h-5 mr-2" />
              Search
            </Button>
          </div>
        </div>
      </div>

      {/* Featured Hosts */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Featured Hosts</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredHosts.map((host) => (
            <HostCard key={host.id} host={host} />
          ))}
        </div>
      </div>

      {/* Cuisine Categories */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Explore Cuisines</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {cuisineTypes.filter((c) => c !== 'All').map((cuisine) => (
              <div
                key={cuisine}
                className="bg-white rounded-lg p-6 text-center hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => {
                  setCuisine(cuisine);
                  navigate('/search');
                }}
              >
                <div className="text-4xl mb-2">🍽️</div>
                <h3 className="font-semibold text-gray-900">{cuisine}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="bg-[#FF385C]/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-[#FF385C]" />
            </div>
            <h3 className="text-xl font-semibold mb-2">1. Search</h3>
            <p className="text-gray-600">
              Browse talented home cooks in your area and explore their unique menus
            </p>
          </div>
          <div className="text-center">
            <div className="bg-[#FF385C]/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-8 h-8 text-[#FF385C]" />
            </div>
            <h3 className="text-xl font-semibold mb-2">2. Book</h3>
            <p className="text-gray-600">
              Choose your menu, select a date, and confirm your booking securely
            </p>
          </div>
          <div className="text-center">
            <div className="bg-[#FF385C]/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <ChefHat className="w-8 h-8 text-[#FF385C]" />
            </div>
            <h3 className="text-xl font-semibold mb-2">3. Enjoy</h3>
            <p className="text-gray-600">
              Relax as your chef prepares an amazing meal in your own home
            </p>
          </div>
        </div>
      </div>

      {/* Trust Indicators */}
      <div className="bg-[#FF385C] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="text-3xl font-bold mb-2">✓</h3>
              <p className="text-xl font-semibold">Verified Chefs</p>
              <p className="text-white/80">All cooks are background checked</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold mb-2">🔒</h3>
              <p className="text-xl font-semibold">Secure Payments</p>
              <p className="text-white/80">Your money is protected</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold mb-2">⭐</h3>
              <p className="text-xl font-semibold">Quality Guaranteed</p>
              <p className="text-white/80">Read real reviews from guests</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">© 2025 Knock Knock. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
