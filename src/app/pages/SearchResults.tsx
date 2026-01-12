import React from 'react';
import { useState } from 'react';
import Navigation from '../components/Navigation';
import HostCard from '../components/HostCard';
import { Slider } from '../components/ui/slider';
import { Checkbox } from '../components/ui/checkbox';
import { Label } from '../components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { mockHosts, cuisineTypes } from '../data/mockData';

export default function SearchResults() {
  const [priceRange, setPriceRange] = useState([1000, 10000]);
  const [selectedCuisines, setSelectedCuisines] = useState<string[]>([]);
  const [selectedDietary, setSelectedDietary] = useState<string[]>([]);
  const [distance, setDistance] = useState(25);
  const [rating, setRating] = useState('all');
  const [sortBy, setSortBy] = useState('relevance');

  const dietaryOptions = [
    'Vegetarian',
    'Vegan',
    'Halal',
    'Gluten-Free',
    'Dairy-Free',
  ];

  const toggleCuisine = (cuisine: string) => {
    setSelectedCuisines((prev) =>
      prev.includes(cuisine)
        ? prev.filter((c) => c !== cuisine)
        : [...prev, cuisine]
    );
  };

  const toggleDietary = (dietary: string) => {
    setSelectedDietary((prev) =>
      prev.includes(dietary)
        ? prev.filter((d) => d !== dietary)
        : [...prev, dietary]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-80 flex-shrink-0">
            <div className="bg-white rounded-lg shadow p-6 sticky top-24">
              <h2 className="text-xl font-bold mb-6">Filters</h2>

              {/* Price Range */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3">Price Range (LKR)</h3>
                <Slider
                  value={priceRange}
                  onValueChange={setPriceRange}
                  min={500}
                  max={15000}
                  step={500}
                  className="mb-2"
                />
                <div className="flex justify-between text-sm text-gray-600">
                  <span>LKR {priceRange[0]}</span>
                  <span>LKR {priceRange[1]}</span>
                </div>
              </div>

              {/* Cuisine Type */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3">Cuisine Type</h3>
                <div className="space-y-2">
                  {cuisineTypes
                    .filter((c) => c !== 'All')
                    .map((cuisine) => (
                      <div key={cuisine} className="flex items-center">
                        <Checkbox
                          id={cuisine}
                          checked={selectedCuisines.includes(cuisine)}
                          onCheckedChange={() => toggleCuisine(cuisine)}
                        />
                        <Label htmlFor={cuisine} className="ml-2 cursor-pointer">
                          {cuisine}
                        </Label>
                      </div>
                    ))}
                </div>
              </div>

              {/* Dietary Options */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3">Dietary Options</h3>
                <div className="space-y-2">
                  {dietaryOptions.map((dietary) => (
                    <div key={dietary} className="flex items-center">
                      <Checkbox
                        id={dietary}
                        checked={selectedDietary.includes(dietary)}
                        onCheckedChange={() => toggleDietary(dietary)}
                      />
                      <Label htmlFor={dietary} className="ml-2 cursor-pointer">
                        {dietary}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Distance */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3">Distance</h3>
                <Select value={distance.toString()} onValueChange={(v) => setDistance(Number(v))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">Within 5 km</SelectItem>
                    <SelectItem value="10">Within 10 km</SelectItem>
                    <SelectItem value="15">Within 15 km</SelectItem>
                    <SelectItem value="20">Within 20 km</SelectItem>
                    <SelectItem value="25">Within 25 km+</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Rating */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3">Rating</h3>
                <Select value={rating} onValueChange={setRating}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Ratings</SelectItem>
                    <SelectItem value="4">4+ Stars</SelectItem>
                    <SelectItem value="4.5">4.5+ Stars</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Results Grid */}
          <div className="flex-1">
            {/* Results Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {mockHosts.length} chefs available
                </h1>
                <p className="text-gray-600">for your date</p>
              </div>
              <div className="w-full sm:w-auto">
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="relevance">Relevance</SelectItem>
                    <SelectItem value="distance">Distance (nearest)</SelectItem>
                    <SelectItem value="price-low">Price (low-high)</SelectItem>
                    <SelectItem value="rating">Rating (high-low)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Results Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockHosts.map((host) => (
                <HostCard key={host.id} host={host} />
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-8 flex justify-center">
              <div className="inline-flex rounded-md shadow-sm">
                <button className="px-4 py-2 bg-white border border-gray-300 rounded-l-md hover:bg-gray-50">
                  Previous
                </button>
                <button className="px-4 py-2 bg-[#FF385C] text-white border border-[#FF385C]">
                  1
                </button>
                <button className="px-4 py-2 bg-white border border-gray-300 hover:bg-gray-50">
                  2
                </button>
                <button className="px-4 py-2 bg-white border border-gray-300 hover:bg-gray-50">
                  3
                </button>
                <button className="px-4 py-2 bg-white border border-gray-300 rounded-r-md hover:bg-gray-50">
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
