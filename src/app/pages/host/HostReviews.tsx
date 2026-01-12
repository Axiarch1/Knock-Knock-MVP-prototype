import React from 'react';
import { useState } from 'react';
import Navigation from '../../components/Navigation';
import { Button } from '../../components/ui/button';
import { Star, Filter } from 'lucide-react';

export default function HostReviews() {
  const [filter, setFilter] = useState('all');

  const stats = {
    overall: 4.9,
    totalReviews: 142,
    foodQuality: 4.9,
    professionalism: 5.0,
    cleanliness: 4.8,
    valueForMoney: 4.7
  };

  const distribution = [
    { stars: 5, count: 125, percentage: 88 },
    { stars: 4, count: 15, percentage: 11 },
    { stars: 3, count: 2, percentage: 1 },
    { stars: 2, count: 0, percentage: 0 },
    { stars: 1, count: 0, percentage: 0 }
  ];

  const reviews = [
    {
      id: '1',
      guestName: 'Sarah Johnson',
      guestPhoto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      isAnonymous: false,
      rating: 5,
      date: 'March 10, 2025',
      bookingDate: 'March 5, 2025',
      text: 'Marco is an incredible chef! The pasta was handmade right in front of us and the flavors were absolutely authentic. Best Italian meal I\'ve had outside of Italy. Highly recommend!',
      photos: ['https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&h=200&fit=crop'],
      privateFeedback: 'Great job! Maybe bring extra napkins next time.',
      hasReplied: true,
      reply: 'Thank you so much Sarah! It was a pleasure cooking for you. I\'ll definitely bring extra napkins next time! 😊'
    },
    {
      id: '2',
      guestName: 'Anonymous Verified Guest',
      guestPhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      isAnonymous: true,
      rating: 5,
      date: 'March 8, 2025',
      bookingDate: 'March 3, 2025',
      text: 'Amazing experience for our anniversary. Marco was professional, friendly, and the food was outstanding. The tiramisu was the best I\'ve ever tasted!',
      photos: [],
      privateFeedback: null,
      hasReplied: false,
      reply: null
    },
    {
      id: '3',
      guestName: 'Emma Williams',
      guestPhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
      isAnonymous: false,
      rating: 4,
      date: 'March 3, 2025',
      bookingDate: 'February 28, 2025',
      text: 'Really enjoyed the meal! Food was delicious and Marco was very professional. Only minor feedback is the timing - started a bit later than planned. Otherwise excellent!',
      photos: [],
      privateFeedback: null,
      hasReplied: true,
      reply: 'Thank you Emma! I sincerely apologize for the delay. I appreciate your understanding and I\'m glad you enjoyed the food!'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl mb-2">Reviews</h1>
          <p className="text-gray-600">View and manage reviews received</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Overall Rating */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="font-medium mb-4">Overall Rating</h2>
            <div className="flex items-center gap-4 mb-4">
              <div className="text-5xl font-medium">{stats.overall}</div>
              <div>
                <div className="flex gap-1 mb-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-5 h-5 fill-[#FF385C] text-[#FF385C]" />
                  ))}
                </div>
                <p className="text-sm text-gray-600">From {stats.totalReviews} reviews</p>
              </div>
            </div>

            {/* Rating Distribution */}
            <div className="space-y-2">
              {distribution.map((item) => (
                <div key={item.stars} className="flex items-center gap-3">
                  <span className="text-sm w-8">{item.stars}★</span>
                  <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#FF385C]"
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600 w-12 text-right">
                    {item.count}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Category Ratings */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="font-medium mb-4">Category Breakdown</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">Food Quality</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-[#FF385C]" style={{ width: '98%' }}></div>
                  </div>
                  <span className="font-medium">{stats.foodQuality}★</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Professionalism</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-[#FF385C]" style={{ width: '100%' }}></div>
                  </div>
                  <span className="font-medium">{stats.professionalism}★</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Cleanliness</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-[#FF385C]" style={{ width: '96%' }}></div>
                  </div>
                  <span className="font-medium">{stats.cleanliness}★</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Value for Money</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-[#FF385C]" style={{ width: '94%' }}></div>
                  </div>
                  <span className="font-medium">{stats.valueForMoney}★</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews List */}
        <div className="bg-white rounded-lg shadow-sm">
          {/* Filters */}
          <div className="p-4 border-b flex gap-4">
            <Button
              variant={filter === 'all' ? 'default' : 'outline'}
              onClick={() => setFilter('all')}
              className={filter === 'all' ? 'bg-[#FF385C] hover:bg-[#E31C5F]' : ''}
            >
              All
            </Button>
            <Button
              variant={filter === '5-star' ? 'default' : 'outline'}
              onClick={() => setFilter('5-star')}
              className={filter === '5-star' ? 'bg-[#FF385C] hover:bg-[#E31C5F]' : ''}
            >
              5 Stars
            </Button>
            <Button
              variant={filter === '4-star' ? 'default' : 'outline'}
              onClick={() => setFilter('4-star')}
              className={filter === '4-star' ? 'bg-[#FF385C] hover:bg-[#E31C5F]' : ''}
            >
              4 Stars
            </Button>
            <Button variant="outline" className="ml-auto gap-2">
              <Filter className="w-4 h-4" />
              More Filters
            </Button>
          </div>

          {/* Reviews */}
          <div className="divide-y">
            {reviews.map((review) => (
              <div key={review.id} className="p-6">
                <div className="flex items-start gap-4">
                  <img
                    src={review.guestPhoto}
                    alt={review.guestName}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-medium">{review.guestName}</h3>
                      {review.isAnonymous && (
                        <span className="text-xs bg-gray-100 px-2 py-1 rounded">Anonymous</span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-4 h-4 ${
                              star <= review.rating
                                ? 'fill-[#FF385C] text-[#FF385C]'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600">•</span>
                      <span className="text-sm text-gray-600">{review.date}</span>
                    </div>
                    <p className="text-sm mb-3">{review.text}</p>
                    
                    {review.photos.length > 0 && (
                      <div className="flex gap-2 mb-3">
                        {review.photos.map((photo, index) => (
                          <img
                            key={index}
                            src={photo}
                            alt={`Review photo ${index + 1}`}
                            className="w-24 h-24 rounded-lg object-cover"
                          />
                        ))}
                      </div>
                    )}

                    {review.privateFeedback && (
                      <div className="p-3 bg-blue-50 rounded-lg mb-3">
                        <p className="text-xs font-medium text-blue-900 mb-1">Private Feedback (only you can see)</p>
                        <p className="text-sm text-blue-800">{review.privateFeedback}</p>
                      </div>
                    )}

                    {review.hasReplied && review.reply ? (
                      <div className="pl-4 border-l-2 border-gray-200 mt-3">
                        <p className="text-xs text-gray-600 mb-1">Your reply • {review.date}</p>
                        <p className="text-sm">{review.reply}</p>
                      </div>
                    ) : (
                      <Button variant="outline" size="sm">
                        Reply to Review
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}