import React from 'react';
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CreditCard, Lock } from 'lucide-react';
import Navigation from '../components/Navigation';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Checkbox } from '../components/ui/checkbox';
import { Card } from '../components/ui/card';
import { mockMenus, mockHosts } from '../data/mockData';

export default function Checkout() {
  const { menuId } = useParams();
  const navigate = useNavigate();
  const menu = mockMenus.find((m) => m.id === menuId);
  const host = menu ? mockHosts.find((h) => h.id === menu.hostId) : null;

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardholderName, setCardholderName] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);

  if (!menu || !host) {
    return <div>Menu not found</div>;
  }

  const guestCount = 4; // Mock data
  const serviceFee = menu.pricePerPerson * guestCount * 0.15;
  const total = menu.pricePerPerson * guestCount + serviceFee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock booking ID
    navigate('/booking-confirmed/12345');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Side - Form */}
          <div className="flex-1">
            <form onSubmit={handleSubmit}>
              {/* Booking Summary */}
              <Card className="p-6 mb-6 bg-gray-100">
                <h2 className="text-lg font-bold mb-4">Booking Summary</h2>
                <div className="flex items-center gap-4">
                  <img src={host.photo} alt={host.name} className="w-16 h-16 rounded-full" />
                  <div className="flex-1">
                    <p className="font-semibold">{host.name}</p>
                    <p className="text-sm text-gray-600">{menu.title}</p>
                    <p className="text-sm text-gray-600">Saturday, March 15, 2025 • 7:00 PM</p>
                    <p className="text-sm text-gray-600">{guestCount} guests</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg">LKR {total.toLocaleString()}</p>
                  </div>
                </div>
              </Card>

              {/* Your Details */}
              <Card className="p-6 mb-6">
                <h2 className="text-xl font-bold mb-4">Your Details</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name*</Label>
                    <Input
                      id="firstName"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name*</Label>
                    <Input
                      id="lastName"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address*</Label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Mobile Phone*</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+94 XX XXX XXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                  </div>
                </div>
              </Card>

              {/* Service Location */}
              <Card className="p-6 mb-6">
                <h2 className="text-xl font-bold mb-4">Service Location</h2>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="address">Street Address*</Label>
                    <Input
                      id="address"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="city">City*</Label>
                      <Input
                        id="city"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="postalCode">Postal Code*</Label>
                      <Input
                        id="postalCode"
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                </div>
              </Card>

              {/* Payment Information */}
              <Card className="p-6 mb-6">
                <h2 className="text-xl font-bold mb-4 flex items-center">
                  <Lock className="w-5 h-5 mr-2" />
                  Payment Details
                </h2>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="cardNumber">Card Number*</Label>
                    <div className="relative">
                      <Input
                        id="cardNumber"
                        placeholder="1234 5678 9012 3456"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        required
                      />
                      <CreditCard className="absolute right-3 top-3 w-5 h-5 text-gray-400" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="expiryDate">Expiry Date*</Label>
                      <Input
                        id="expiryDate"
                        placeholder="MM/YY"
                        value={expiryDate}
                        onChange={(e) => setExpiryDate(e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="cvv">CVV*</Label>
                      <Input
                        id="cvv"
                        placeholder="123"
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value)}
                        maxLength={4}
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="cardholderName">Cardholder Name*</Label>
                    <Input
                      id="cardholderName"
                      value={cardholderName}
                      onChange={(e) => setCardholderName(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 text-sm text-gray-600">
                  <Lock className="w-4 h-4" />
                  <span>Your payment information is encrypted and secure</span>
                </div>
              </Card>

              {/* Terms & Policies */}
              <Card className="p-6 mb-6">
                <h2 className="text-xl font-bold mb-4">Cancellation Policy</h2>
                <div className="bg-gray-50 p-4 rounded-lg mb-4">
                  <ul className="space-y-2 text-sm">
                    <li>• Free cancellation until 24 hours before your event</li>
                    <li>• Cancel within 24 hours: Partial refund subject to admin review</li>
                    <li>• No-shows are non-refundable</li>
                  </ul>
                </div>
                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="terms"
                    checked={agreeTerms}
                    onCheckedChange={(checked) => setAgreeTerms(checked as boolean)}
                    required
                  />
                  <Label htmlFor="terms" className="text-sm cursor-pointer">
                    I agree to the Terms of Service, Privacy Policy, and Cancellation Policy
                  </Label>
                </div>
              </Card>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full bg-[#FF385C] hover:bg-[#E31C5F] py-6 text-lg"
                disabled={!agreeTerms}
              >
                Confirm & Pay LKR {total.toLocaleString()}
              </Button>
              <p className="text-center text-sm text-gray-500 mt-2">
                You won't be charged until your booking is confirmed
              </p>
            </form>
          </div>

          {/* Right Side - Price Summary (Desktop) */}
          <div className="lg:w-96 flex-shrink-0 hidden lg:block">
            <Card className="p-6 sticky top-24">
              <h3 className="font-bold mb-4">Price Breakdown</h3>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between">
                  <span>Base Price ({guestCount} guests)</span>
                  <span>LKR {(menu.pricePerPerson * guestCount).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Service Fee (15%)</span>
                  <span>LKR {serviceFee.toLocaleString()}</span>
                </div>
              </div>
              <div className="border-t pt-4">
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>LKR {total.toLocaleString()}</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
