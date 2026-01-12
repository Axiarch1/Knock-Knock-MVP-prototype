import React from 'react';
import { useState } from 'react';
import Navigation from '../../components/Navigation';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Switch } from '../../components/ui/switch';
import { Badge } from '../../components/ui/badge';
import { User, MapPin, FileText, CreditCard, Shield, Bell, Globe, AlertTriangle } from 'lucide-react';

export default function HostSettings() {
  const [activeSection, setActiveSection] = useState('profile');

  const sections = [
    { id: 'profile', label: 'Public Profile', icon: User },
    { id: 'location', label: 'Service Area & Pricing', icon: MapPin },
    { id: 'documents', label: 'Verification Documents', icon: FileText },
    { id: 'banking', label: 'Banking Information', icon: CreditCard },
    { id: 'security', label: 'Account Security', icon: Shield },
    { id: 'notifications', label: 'Notification Preferences', icon: Bell },
    { id: 'preferences', label: 'Preferences', icon: Globe },
    { id: 'account', label: 'Account Actions', icon: AlertTriangle }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl mb-2">Profile Settings</h1>
          <p className="text-gray-600">Manage your account and preferences</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-4 space-y-1">
              {sections.map((section) => {
                const Icon = section.icon;
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                      activeSection === section.id
                        ? 'bg-[#FF385C] text-white'
                        : 'hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm">{section.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            {/* Public Profile */}
            {activeSection === 'profile' && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-medium mb-6">Public Profile</h2>
                
                <div className="space-y-6">
                  <div>
                    <Label>Profile Photo</Label>
                    <div className="flex items-center gap-4 mt-2">
                      <img
                        src="https://images.unsplash.com/photo-1566554273541-37a9ca77b91f?w=100&h=100&fit=crop"
                        alt="Profile"
                        className="w-20 h-20 rounded-full object-cover"
                      />
                      <Button variant="outline">Change Photo</Button>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea
                      id="bio"
                      className="mt-2"
                      rows={5}
                      defaultValue="Born and raised in Naples, Italy, I bring authentic Italian flavors to your table. My passion for cooking started in my grandmother's kitchen..."
                      maxLength={500}
                    />
                    <p className="text-sm text-gray-500 mt-1">450/500 characters</p>
                  </div>

                  <div>
                    <Label>Specialties</Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <Badge>Italian</Badge>
                      <Badge>Mediterranean</Badge>
                      <Button variant="outline" size="sm">+ Add Specialty</Button>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="experience">Years of Experience</Label>
                    <select id="experience" className="w-full border rounded-lg px-3 py-2 mt-2">
                      <option>1-2 years</option>
                      <option>3-5 years</option>
                      <option selected>5-10 years</option>
                      <option>10+ years</option>
                    </select>
                  </div>

                  <div>
                    <Label>Languages Spoken</Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <Badge>English</Badge>
                      <Badge>Italian</Badge>
                      <Badge>Sinhala</Badge>
                      <Button variant="outline" size="sm">+ Add Language</Button>
                    </div>
                  </div>

                  <div className="flex gap-4 pt-6 border-t">
                    <Button className="bg-[#FF385C] hover:bg-[#E31C5F]">Save Changes</Button>
                    <Button variant="outline">View Public Profile</Button>
                  </div>
                </div>
              </div>
            )}

            {/* Service Area & Pricing */}
            {activeSection === 'location' && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-medium mb-6">Service Area & Pricing</h2>
                
                <div className="space-y-6">
                  <div>
                    <Label htmlFor="city">Primary Location</Label>
                    <Input id="city" className="mt-2" defaultValue="Colombo 5" />
                  </div>

                  <div>
                    <Label htmlFor="postal">Postal Code</Label>
                    <Input id="postal" className="mt-2" defaultValue="00500" />
                  </div>

                  <div>
                    <Label htmlFor="radius">Service Radius (km)</Label>
                    <Input id="radius" type="number" className="mt-2" defaultValue="15" />
                    <p className="text-sm text-gray-500 mt-1">How far you're willing to travel</p>
                  </div>

                  <div>
                    <Label htmlFor="avgPrice">Default Price Per Person (LKR)</Label>
                    <Input id="avgPrice" type="number" className="mt-2" defaultValue="3500" />
                    <p className="text-sm text-gray-500 mt-1">For search algorithm purposes</p>
                  </div>

                  <div className="flex gap-4 pt-6 border-t">
                    <Button className="bg-[#FF385C] hover:bg-[#E31C5F]">Save Changes</Button>
                  </div>
                </div>
              </div>
            )}

            {/* Verification Documents */}
            {activeSection === 'documents' && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-medium mb-6">Verification Documents</h2>
                
                <div className="space-y-6">
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p className="font-medium">National ID</p>
                        <p className="text-sm text-gray-600">Expiry: N/A</p>
                      </div>
                      <Badge className="bg-green-100 text-green-800">Verified ✓</Badge>
                    </div>
                    <Button variant="outline" size="sm">View Document</Button>
                  </div>

                  <div className="p-4 border rounded-lg border-orange-300 bg-orange-50">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p className="font-medium">Health Certificate</p>
                        <p className="text-sm text-orange-700">Expiry: June 30, 2025 (45 days)</p>
                      </div>
                      <Badge className="bg-orange-100 text-orange-800">Expires Soon ⚠️</Badge>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <Button variant="outline" size="sm">View Document</Button>
                      <Button size="sm" className="bg-[#FF385C] hover:bg-[#E31C5F]">
                        Upload New Certificate
                      </Button>
                    </div>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p className="font-medium">Food Handler Certification</p>
                        <p className="text-sm text-gray-600">Expiry: Valid through 2027</p>
                      </div>
                      <Badge className="bg-green-100 text-green-800">Verified ✓</Badge>
                    </div>
                    <Button variant="outline" size="sm">View Document</Button>
                  </div>
                </div>
              </div>
            )}

            {/* Banking Information */}
            {activeSection === 'banking' && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-medium mb-6">Banking Information</h2>
                
                <div className="space-y-6">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <p className="text-sm text-blue-900">Your current bank account for payouts</p>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Bank</span>
                        <span className="font-medium">Commercial Bank</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Branch</span>
                        <span className="font-medium">Bambalapitiya</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Account Number</span>
                        <span className="font-medium">XXXXXXXXXX1234</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Account Holder</span>
                        <span className="font-medium">Marco Rossi</span>
                      </div>
                    </div>
                  </div>

                  <Button variant="outline">Change Bank Account</Button>
                  <p className="text-sm text-gray-500">
                    Changing your bank account requires re-verification. Payouts will be paused until verified.
                  </p>
                </div>
              </div>
            )}

            {/* Account Security */}
            {activeSection === 'security' && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-medium mb-6">Account Security</h2>
                
                <div className="space-y-6">
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <div className="flex gap-2 mt-2">
                      <Input id="email" type="email" defaultValue="marco@email.com" disabled />
                      <Button variant="outline">Change Email</Button>
                    </div>
                  </div>

                  <div>
                    <Label>Password</Label>
                    <div className="flex gap-2 mt-2">
                      <Input type="password" value="••••••••" disabled />
                      <Button variant="outline">Change Password</Button>
                    </div>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="font-medium">Two-Factor Authentication (2FA)</p>
                        <p className="text-sm text-gray-600">SMS to +94 XX XXX XXXX</p>
                      </div>
                      <Badge className="bg-green-100 text-green-800">Enabled ✓</Badge>
                    </div>
                    <Button variant="outline" size="sm">Change 2FA Method</Button>
                  </div>

                  <div>
                    <h3 className="font-medium mb-3">Active Sessions</h3>
                    <div className="space-y-2">
                      <div className="p-3 border rounded-lg flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium">Knock Knock Web - Chrome</p>
                          <p className="text-xs text-gray-600">Colombo • Active now</p>
                        </div>
                        <Button variant="outline" size="sm">Sign Out</Button>
                      </div>
                      <div className="p-3 border rounded-lg flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium">Knock Knock App - iPhone</p>
                          <p className="text-xs text-gray-600">Active 2 hours ago</p>
                        </div>
                        <Button variant="outline" size="sm">Sign Out</Button>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" className="mt-3">Sign Out All Devices</Button>
                  </div>
                </div>
              </div>
            )}

            {/* Notification Preferences */}
            {activeSection === 'notifications' && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-medium mb-6">Notification Preferences</h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="font-medium mb-4">Email Notifications</h3>
                    <div className="space-y-3">
                      {[
                        'New booking received',
                        'Custom request received',
                        'Booking modification requested',
                        'Payment received',
                        'Review posted about me',
                        'Certificate expiring soon',
                        'Weekly performance summary'
                      ].map((item) => (
                        <div key={item} className="flex items-center justify-between">
                          <Label>{item}</Label>
                          <Switch defaultChecked />
                        </div>
                      ))}
                      <div className="flex items-center justify-between">
                        <Label>Marketing and promotions</Label>
                        <Switch />
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t">
                    <h3 className="font-medium mb-4">SMS Notifications</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label>New booking (urgent)</Label>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label>Booking within 24 hours reminder</Label>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label>Marketing messages</Label>
                        <Switch />
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t">
                    <h3 className="font-medium mb-4">Quiet Hours</h3>
                    <div className="flex items-center justify-between mb-3">
                      <Label>Do Not Disturb</Label>
                      <Switch defaultChecked />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm">From</Label>
                        <Input type="time" defaultValue="22:00" className="mt-1" />
                      </div>
                      <div>
                        <Label className="text-sm">To</Label>
                        <Input type="time" defaultValue="07:00" className="mt-1" />
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4 pt-6 border-t">
                    <Button className="bg-[#FF385C] hover:bg-[#E31C5F]">Save Preferences</Button>
                  </div>
                </div>
              </div>
            )}

            {/* Preferences */}
            {activeSection === 'preferences' && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-medium mb-6">Preferences</h2>
                
                <div className="space-y-6">
                  <div>
                    <Label htmlFor="language">Language</Label>
                    <select id="language" className="w-full border rounded-lg px-3 py-2 mt-2">
                      <option selected>English</option>
                      <option>Sinhala</option>
                      <option>Tamil</option>
                    </select>
                  </div>

                  <div>
                    <Label htmlFor="currency">Currency Display</Label>
                    <select id="currency" className="w-full border rounded-lg px-3 py-2 mt-2" disabled>
                      <option>LKR (Sri Lankan Rupee)</option>
                    </select>
                    <p className="text-sm text-gray-500 mt-1">Locked for Sri Lanka</p>
                  </div>

                  <div>
                    <Label htmlFor="dateFormat">Date Format</Label>
                    <select id="dateFormat" className="w-full border rounded-lg px-3 py-2 mt-2">
                      <option selected>DD/MM/YYYY</option>
                      <option>MM/DD/YYYY</option>
                    </select>
                  </div>

                  <div>
                    <Label htmlFor="timeFormat">Time Format</Label>
                    <select id="timeFormat" className="w-full border rounded-lg px-3 py-2 mt-2">
                      <option selected>12-hour (7:00 PM)</option>
                      <option>24-hour (19:00)</option>
                    </select>
                  </div>

                  <div className="flex gap-4 pt-6 border-t">
                    <Button className="bg-[#FF385C] hover:bg-[#E31C5F]">Save Preferences</Button>
                  </div>
                </div>
              </div>
            )}

            {/* Account Actions */}
            {activeSection === 'account' && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-medium mb-6">Account Actions</h2>
                
                <div className="space-y-6">
                  <div className="p-4 border border-yellow-300 bg-yellow-50 rounded-lg">
                    <h3 className="font-medium mb-2">Temporarily Deactivate My Profile</h3>
                    <p className="text-sm text-gray-700 mb-3">
                      Your profile will be hidden from search and you won't receive new bookings. Existing bookings will be honored. You can reactivate anytime.
                    </p>
                    <Button variant="outline">Deactivate Account</Button>
                  </div>

                  <div className="p-4 border border-red-300 bg-red-50 rounded-lg">
                    <h3 className="font-medium mb-2 text-red-900">Permanently Delete My Account</h3>
                    <p className="text-sm text-red-800 mb-3">
                      This action cannot be undone. You must complete all active bookings first. Financial records will be kept for 7 years for legal compliance.
                    </p>
                    <Button variant="destructive">Delete Account</Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
