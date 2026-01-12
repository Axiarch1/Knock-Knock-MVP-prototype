import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, MapPin, MessageCircle, CheckCircle } from 'lucide-react';
import Navigation from '../components/Navigation';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { mockHosts, mockMenus, mockReviews } from '../data/mockData';

export default function HostProfile() {
  const { hostId } = useParams();
  const host = mockHosts.find((h) => h.id === hostId);
  const hostMenus = mockMenus.filter((m) => m.hostId === hostId);
  const hostReviews = mockReviews.filter((r) => r.hostId === hostId);

  if (!host) {
    return <div>Host not found</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      {/* Host Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Profile Photo */}
            <div className="flex-shrink-0">
              <div className="w-32 h-32 rounded-full overflow-hidden">
                <img
                  src={host.photo}
                  alt={host.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Host Info */}
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h1 className="text-3xl font-bold">{host.name}</h1>
                    {host.verified && (
                      <Badge className="bg-[#FF385C]">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Verified Chef
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-4 text-gray-600 mb-3">
                    <div className="flex items-center">
                      <Star className="w-5 h-5 fill-current text-[#FF385C] mr-1" />
                      <span className="font-semibold text-lg">{host.rating}</span>
                      <span className="ml-1">({host.reviewCount} reviews)</span>
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {host.location} · {host.distance} km from you
                    </div>
                  </div>
                  <div className="flex gap-4 text-sm text-gray-600">
                    <span>{host.experience}</span>
                    <span>·</span>
                    <span>{host.bookingCount}+ bookings</span>
                    <span>·</span>
                    <span>{host.responseRate}% response rate</span>
                  </div>
                </div>
                <Button className="bg-[#FF385C] hover:bg-[#E31C5F]">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Message
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* About Section */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4">About</h2>
          <p className="text-gray-700 mb-4">{host.bio}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-semibold mb-2">Specialties</h3>
              <div className="flex flex-wrap gap-2">
                {host.cuisine.map((c) => (
                  <Badge key={c} variant="secondary">
                    {c}
                  </Badge>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Languages</h3>
              <p className="text-gray-700">{host.languages.join(', ')}</p>
            </div>
          </div>
          <div className="mt-4 flex gap-4">
            <Badge className="bg-green-100 text-green-800">
              <CheckCircle className="w-3 h-3 mr-1" />
              Health Certificate
            </Badge>
            <Badge className="bg-green-100 text-green-800">
              <CheckCircle className="w-3 h-3 mr-1" />
              Food Handler
            </Badge>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="menus" className="w-full">
          <TabsList className="w-full justify-start border-b rounded-none bg-transparent p-0 h-auto">
            <TabsTrigger
              value="menus"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#FF385C] data-[state=active]:bg-transparent px-6 py-3"
            >
              Preset Menus
            </TabsTrigger>
            <TabsTrigger
              value="custom"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#FF385C] data-[state=active]:bg-transparent px-6 py-3"
            >
              Custom Request
            </TabsTrigger>
            <TabsTrigger
              value="reviews"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#FF385C] data-[state=active]:bg-transparent px-6 py-3"
            >
              Reviews
            </TabsTrigger>
          </TabsList>

          {/* Preset Menus Tab */}
          <TabsContent value="menus" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {hostMenus.map((menu) => (
                <Link key={menu.id} to={`/menu/${menu.id}`}>
                  <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                    <div className="aspect-video relative overflow-hidden">
                      <img
                        src={menu.image}
                        alt={menu.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-lg mb-1">{menu.title}</h3>
                      <p className="text-sm text-gray-600 mb-2">{menu.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#FF385C]">
                          LKR {menu.pricePerPerson.toLocaleString()}/person
                        </span>
                        <span className="text-sm text-gray-600">{menu.courses} Course Meal</span>
                      </div>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {menu.dietary.map((d) => (
                          <Badge key={d} variant="outline" className="text-xs">
                            {d}
                          </Badge>
                        ))}
                      </div>
                      <Button className="w-full mt-4 bg-[#FF385C] hover:bg-[#E31C5F]">
                        View Details
                      </Button>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </TabsContent>

          {/* Custom Request Tab */}
          <TabsContent value="custom" className="mt-6">
            <Card className="p-8">
              <h3 className="text-2xl font-bold mb-4">Request a Custom Menu</h3>
              <p className="text-gray-600 mb-6">
                Have something specific in mind? {host.name} can create a personalized menu just for you.
              </p>
              <Button className="bg-[#FF385C] hover:bg-[#E31C5F]" size="lg">
                Request Custom Menu
              </Button>
            </Card>
          </TabsContent>

          {/* Reviews Tab */}
          <TabsContent value="reviews" className="mt-6">
            {/* Rating Breakdown */}
            <Card className="p-6 mb-6">
              <h3 className="text-xl font-bold mb-4">Overall Rating</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Food Quality</p>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 fill-current text-[#FF385C] mr-1" />
                    <span className="font-bold">4.9</span>
                    <span className="text-gray-600">/5</span>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Professionalism</p>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 fill-current text-[#FF385C] mr-1" />
                    <span className="font-bold">5.0</span>
                    <span className="text-gray-600">/5</span>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Cleanliness</p>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 fill-current text-[#FF385C] mr-1" />
                    <span className="font-bold">4.8</span>
                    <span className="text-gray-600">/5</span>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Value for Money</p>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 fill-current text-[#FF385C] mr-1" />
                    <span className="font-bold">4.7</span>
                    <span className="text-gray-600">/5</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Reviews List */}
            <div className="space-y-6">
              {hostReviews.map((review) => (
                <Card key={review.id} className="p-6">
                  <div className="flex items-start gap-4">
                    <img
                      src={review.guestPhoto}
                      alt={review.guestName}
                      className="w-12 h-12 rounded-full"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <h4 className="font-semibold">{review.guestName}</h4>
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < review.rating
                                    ? 'fill-current text-[#FF385C]'
                                    : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <span className="text-sm text-gray-500">
                          {new Date(review.date).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-gray-700">{review.text}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
