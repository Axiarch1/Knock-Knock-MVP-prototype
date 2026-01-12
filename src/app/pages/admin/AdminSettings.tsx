import React from 'react';
import { useState } from 'react';
import AdminNavigation from '../../components/AdminNavigation';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Input } from '../../components/ui/input';
import { Textarea } from '../../components/ui/textarea';
import { Switch } from '../../components/ui/switch';
import { Label } from '../../components/ui/label';
import {
  Settings,
  DollarSign,
  Shield,
  Bell,
  Mail,
  Globe,
  CreditCard,
  FileText,
  Users,
  Save,
  AlertTriangle
} from 'lucide-react';

export default function AdminSettings() {
  const [activeTab, setActiveTab] = useState('general');

  const tabs = [
    { id: 'general', label: 'General', icon: Settings },
    { id: 'fees', label: 'Fees & Pricing', icon: DollarSign },
    { id: 'payments', label: 'Payment Settings', icon: CreditCard },
    { id: 'policies', label: 'Policies', icon: FileText },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminNavigation />
      
      <div className="flex-1 p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Platform Settings</h1>
            <p className="text-gray-600">Configure platform-wide settings and policies</p>
          </div>
          <Button className="bg-[#FF385C] hover:bg-[#E31C5F] gap-2">
            <Save className="w-4 h-4" />
            Save All Changes
          </Button>
        </div>

        <div className="flex gap-6">
          {/* Sidebar */}
          <Card className="w-64 p-4 h-fit">
            <nav className="space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition text-left ${
                      activeTab === tab.id
                        ? 'bg-[#FF385C] text-white'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </Card>

          {/* Content */}
          <div className="flex-1">
            {/* General Settings */}
            {activeTab === 'general' && (
              <Card className="p-6">
                <h2 className="text-lg font-semibold mb-6">General Settings</h2>
                
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <Label>Platform Name</Label>
                      <Input defaultValue="Knock Knock" className="mt-1" />
                    </div>
                    <div>
                      <Label>Support Email</Label>
                      <Input defaultValue="support@knockknock.lk" className="mt-1" />
                    </div>
                  </div>

                  <div>
                    <Label>Platform Description</Label>
                    <Textarea 
                      defaultValue="Sri Lanka's premier home chef marketplace connecting talented home cooks with food lovers."
                      className="mt-1"
                      rows={3}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <Label>Default Currency</Label>
                      <Input defaultValue="LKR" className="mt-1" disabled />
                      <p className="text-xs text-gray-500 mt-1">Currency cannot be changed</p>
                    </div>
                    <div>
                      <Label>Default Language</Label>
                      <Input defaultValue="English" className="mt-1" />
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">Maintenance Mode</p>
                      <p className="text-sm text-gray-600">Temporarily disable the platform for maintenance</p>
                    </div>
                    <Switch />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">New Registrations</p>
                      <p className="text-sm text-gray-600">Allow new users to register</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>
              </Card>
            )}

            {/* Fees & Pricing */}
            {activeTab === 'fees' && (
              <Card className="p-6">
                <h2 className="text-lg font-semibold mb-6">Fees & Pricing</h2>
                
                <div className="space-y-6">
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="w-4 h-4 text-blue-600" />
                      <p className="font-medium text-blue-800">Important</p>
                    </div>
                    <p className="text-sm text-blue-700">Changes to fees will only apply to new bookings. Existing bookings will retain their original fee structure.</p>
                  </div>

                  <div>
                    <Label>Platform Fee (%)</Label>
                    <div className="flex items-center gap-2 mt-1">
                      <Input type="number" defaultValue="15" className="w-32" />
                      <span className="text-gray-600">% of booking total</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Current: Hosts receive 85% of booking value</p>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <Label>Minimum Booking Value</Label>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-gray-600">LKR</span>
                        <Input type="number" defaultValue="5000" />
                      </div>
                    </div>
                    <div>
                      <Label>Maximum Booking Value</Label>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-gray-600">LKR</span>
                        <Input type="number" defaultValue="500000" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label>Payment Processing Fee (%)</Label>
                    <div className="flex items-center gap-2 mt-1">
                      <Input type="number" defaultValue="2.9" step="0.1" className="w-32" />
                      <span className="text-gray-600">% + LKR</span>
                      <Input type="number" defaultValue="50" className="w-24" />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Charged by payment gateway, passed to customer</p>
                  </div>
                </div>
              </Card>
            )}

            {/* Payment Settings */}
            {activeTab === 'payments' && (
              <Card className="p-6">
                <h2 className="text-lg font-semibold mb-6">Payment Settings</h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="font-medium mb-4">Enabled Payment Methods</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <CreditCard className="w-5 h-5 text-gray-600" />
                          <div>
                            <p className="font-medium">Credit/Debit Cards</p>
                            <p className="text-sm text-gray-600">Visa, Mastercard, Amex</p>
                          </div>
                        </div>
                        <Switch defaultChecked />
                      </div>

                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <Globe className="w-5 h-5 text-gray-600" />
                          <div>
                            <p className="font-medium">PayHere</p>
                            <p className="text-sm text-gray-600">Local payment gateway</p>
                          </div>
                        </div>
                        <Switch defaultChecked />
                      </div>

                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <DollarSign className="w-5 h-5 text-gray-600" />
                          <div>
                            <p className="font-medium">Bank Transfer</p>
                            <p className="text-sm text-gray-600">Direct bank payment</p>
                          </div>
                        </div>
                        <Switch />
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t">
                    <h3 className="font-medium mb-4">Escrow Settings</h3>
                    <div>
                      <Label>Hold Period After Event (hours)</Label>
                      <div className="flex items-center gap-2 mt-1">
                        <Input type="number" defaultValue="24" className="w-32" />
                        <span className="text-gray-600">hours before auto-release</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">Funds are held in escrow and released to host after this period</p>
                    </div>
                  </div>

                  <div className="pt-6 border-t">
                    <h3 className="font-medium mb-4">Payout Settings</h3>
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <Label>Minimum Payout Amount</Label>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-gray-600">LKR</span>
                          <Input type="number" defaultValue="10000" />
                        </div>
                      </div>
                      <div>
                        <Label>Payout Processing Time</Label>
                        <div className="flex items-center gap-2 mt-1">
                          <Input type="number" defaultValue="3" className="w-24" />
                          <span className="text-gray-600">business days</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {/* Policies */}
            {activeTab === 'policies' && (
              <Card className="p-6">
                <h2 className="text-lg font-semibold mb-6">Platform Policies</h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="font-medium mb-4">Cancellation Policy</h3>
                    <div className="space-y-4">
                      <div className="grid grid-cols-3 gap-4">
                        <div className="p-4 border rounded-lg">
                          <p className="font-medium mb-2">24+ hours before</p>
                          <div className="flex items-center gap-2">
                            <Input type="number" defaultValue="100" className="w-20" />
                            <span>% refund</span>
                          </div>
                        </div>
                        <div className="p-4 border rounded-lg">
                          <p className="font-medium mb-2">12-24 hours before</p>
                          <div className="flex items-center gap-2">
                            <Input type="number" defaultValue="50" className="w-20" />
                            <span>% refund</span>
                          </div>
                        </div>
                        <div className="p-4 border rounded-lg">
                          <p className="font-medium mb-2">Less than 12 hours</p>
                          <div className="flex items-center gap-2">
                            <Input type="number" defaultValue="0" className="w-20" />
                            <span>% refund</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t">
                    <h3 className="font-medium mb-4">Booking Rules</h3>
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <Label>Minimum Advance Booking</Label>
                        <div className="flex items-center gap-2 mt-1">
                          <Input type="number" defaultValue="24" className="w-24" />
                          <span className="text-gray-600">hours</span>
                        </div>
                      </div>
                      <div>
                        <Label>Maximum Advance Booking</Label>
                        <div className="flex items-center gap-2 mt-1">
                          <Input type="number" defaultValue="90" className="w-24" />
                          <span className="text-gray-600">days</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t">
                    <h3 className="font-medium mb-4">Host Requirements</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium">Require National ID</p>
                          <p className="text-sm text-gray-600">Hosts must verify their identity</p>
                        </div>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium">Require Health Certificate</p>
                          <p className="text-sm text-gray-600">Food safety certification required</p>
                        </div>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium">Require Food Handler Certificate</p>
                          <p className="text-sm text-gray-600">PHI certification required</p>
                        </div>
                        <Switch defaultChecked />
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {/* Notifications */}
            {activeTab === 'notifications' && (
              <Card className="p-6">
                <h2 className="text-lg font-semibold mb-6">Notification Settings</h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="font-medium mb-4">Admin Notifications</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <Mail className="w-5 h-5 text-gray-600" />
                          <div>
                            <p className="font-medium">New Host Applications</p>
                            <p className="text-sm text-gray-600">Get notified when hosts apply</p>
                          </div>
                        </div>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <AlertTriangle className="w-5 h-5 text-gray-600" />
                          <div>
                            <p className="font-medium">New Disputes</p>
                            <p className="text-sm text-gray-600">Get notified of new disputes</p>
                          </div>
                        </div>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <DollarSign className="w-5 h-5 text-gray-600" />
                          <div>
                            <p className="font-medium">Large Transactions</p>
                            <p className="text-sm text-gray-600">Notify for transactions over LKR 100,000</p>
                          </div>
                        </div>
                        <Switch defaultChecked />
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t">
                    <h3 className="font-medium mb-4">Admin Email Recipients</h3>
                    <div>
                      <Label>Notification Emails (comma separated)</Label>
                      <Input 
                        defaultValue="admin@knockknock.lk, operations@knockknock.lk"
                        className="mt-1"
                      />
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {/* Security */}
            {activeTab === 'security' && (
              <Card className="p-6">
                <h2 className="text-lg font-semibold mb-6">Security Settings</h2>
                
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">Two-Factor Authentication</p>
                      <p className="text-sm text-gray-600">Require 2FA for all admin accounts</p>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">Session Timeout</p>
                      <p className="text-sm text-gray-600">Auto-logout after inactivity</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Input type="number" defaultValue="30" className="w-20" />
                      <span className="text-gray-600">minutes</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">IP Whitelisting</p>
                      <p className="text-sm text-gray-600">Restrict admin access to specific IPs</p>
                    </div>
                    <Switch />
                  </div>

                  <div className="pt-6 border-t">
                    <h3 className="font-medium mb-4">Admin Users</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-[#FF385C] rounded-full flex items-center justify-center text-white font-bold">
                            A
                          </div>
                          <div>
                            <p className="font-medium">Admin User</p>
                            <p className="text-sm text-gray-600">admin@knockknock.lk</p>
                          </div>
                        </div>
                        <Badge className="bg-purple-100 text-purple-800">Super Admin</Badge>
                      </div>
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                            S
                          </div>
                          <div>
                            <p className="font-medium">Sarah Admin</p>
                            <p className="text-sm text-gray-600">sarah@knockknock.lk</p>
                          </div>
                        </div>
                        <Badge className="bg-blue-100 text-blue-800">Moderator</Badge>
                      </div>
                    </div>
                    <Button variant="outline" className="mt-4 w-full">
                      <Users className="w-4 h-4 mr-2" />
                      Manage Admin Users
                    </Button>
                  </div>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
