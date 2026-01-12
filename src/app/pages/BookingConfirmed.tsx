import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle, Download, Calendar as CalendarIcon, MessageCircle } from 'lucide-react';
import Navigation from '../components/Navigation';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { mockHosts } from '../data/mockData';

export default function BookingConfirmed() {
  const { bookingId } = useParams();
  const host = mockHosts[0]; // Mock data

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Success Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold mb-2">You're all set!</h1>
          <p className="text-xl text-gray-600 mb-1">Chef {host.name} has been booked</p>
          <p className="text-gray-500">
            Booking confirmation sent to <span className="font-semibold">guest@example.com</span>
          </p>
          <p className="text-sm text-gray-500 mt-2">Booking Reference: KK-2025-{bookingId}</p>
        </div>

        {/* Booking Summary Card */}
        <Card className="p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">Booking Details</h2>
          <div className="flex items-start gap-4 mb-6">
            <img src={host.photo} alt={host.name} className="w-20 h-20 rounded-full" />
            <div className="flex-1">
              <h3 className="font-bold text-lg">{host.name}</h3>
              <p className="text-gray-600">Romantic Tuscan Dinner</p>
              <div className="mt-2 space-y-1 text-sm">
                <p>
                  <span className="font-semibold">Date & Time:</span> Saturday, March 15, 2025 at 7:00 PM
                </p>
                <p>
                  <span className="font-semibold">Location:</span> 123 Galle Road, Colombo 3
                </p>
                <p>
                  <span className="font-semibold">Guests:</span> 4 people
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Total Paid</p>
              <p className="text-2xl font-bold text-[#FF385C]">LKR 16,100</p>
            </div>
          </div>
        </Card>

        {/* What Happens Next */}
        <Card className="p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">What Happens Next</h2>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700">Confirmation email sent to your inbox</p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700">Chef {host.name} will reach out within 24 hours</p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700">You can message the chef anytime through your booking</p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700">We'll send reminders 24 hours before your event</p>
            </div>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Button className="bg-[#FF385C] hover:bg-[#E31C5F]">
            <MessageCircle className="w-4 h-4 mr-2" />
            Message Chef
          </Button>
          <Button variant="outline">
            <CalendarIcon className="w-4 h-4 mr-2" />
            Add to Calendar
          </Button>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Download Receipt
          </Button>
        </div>

        {/* Prepare for Experience */}
        <Card className="p-6 bg-blue-50 border-blue-200">
          <h3 className="font-bold mb-3">Prepare for your experience</h3>
          <ul className="space-y-2 text-sm">
            <li>• Ensure kitchen access for chef</li>
            <li>• Have dining table ready</li>
            <li>• Any dietary changes? Message chef now</li>
          </ul>
        </Card>

        {/* Back to Home */}
        <div className="text-center mt-8">
          <Link to="/">
            <Button variant="outline">Back to Homepage</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
