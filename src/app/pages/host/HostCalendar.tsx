import React from 'react';
import { useState } from 'react';
import Navigation from '../../components/Navigation';
import { Button } from '../../components/ui/button';
import { Switch } from '../../components/ui/switch';
import { Label } from '../../components/ui/label';
import { Calendar, ChevronLeft, ChevronRight, Settings } from 'lucide-react';

export default function HostCalendar() {
  const [currentMonth, setCurrentMonth] = useState(new Date(2025, 2)); // March 2025
  const [vacationMode, setVacationMode] = useState(false);

  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
  const firstDay = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();

  // Mock bookings and blocked dates
  const bookedDates = [5, 12, 15, 18, 22, 25];
  const blockedDates = [7, 14, 21, 28];

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const previousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const getDayStatus = (day: number) => {
    if (bookedDates.includes(day)) return 'booked';
    if (blockedDates.includes(day)) return 'blocked';
    return 'available';
  };

  const getDayColor = (status: string) => {
    switch (status) {
      case 'booked': return 'bg-green-100 border-green-500 text-green-900';
      case 'blocked': return 'bg-red-100 border-red-500 text-red-900';
      default: return 'bg-white hover:border-gray-400';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl mb-2">Calendar & Availability</h1>
          <p className="text-gray-600">Manage your availability for bookings</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calendar */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-sm p-6">
            {/* Month Navigation */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-medium">
                {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
              </h2>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={previousMonth}>
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm" onClick={nextMonth}>
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Legend */}
            <div className="flex gap-6 mb-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-100 border border-green-500 rounded"></div>
                <span>Booked</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-red-100 border border-red-500 rounded"></div>
                <span>Blocked</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-white border border-gray-300 rounded"></div>
                <span>Available</span>
              </div>
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-2">
              {/* Day Names */}
              {dayNames.map((day) => (
                <div key={day} className="text-center font-medium text-sm text-gray-600 py-2">
                  {day}
                </div>
              ))}

              {/* Empty cells for days before month starts */}
              {Array.from({ length: firstDay }).map((_, index) => (
                <div key={`empty-${index}`} className="aspect-square"></div>
              ))}

              {/* Days */}
              {Array.from({ length: daysInMonth }).map((_, index) => {
                const day = index + 1;
                const status = getDayStatus(day);
                const isToday = day === 12; // Mock today

                return (
                  <button
                    key={day}
                    className={`aspect-square border-2 rounded-lg flex flex-col items-center justify-center transition ${getDayColor(status)} ${
                      isToday ? 'ring-2 ring-[#FF385C]' : ''
                    }`}
                  >
                    <span className="font-medium">{day}</span>
                    {status === 'booked' && (
                      <span className="text-xs mt-1">2 events</span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Bulk Actions */}
            <div className="mt-6 pt-6 border-t">
              <p className="text-sm font-medium mb-3">Quick Actions</p>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" size="sm">Block Next 2 Weeks</Button>
                <Button variant="outline" size="sm">Open All Weekends</Button>
                <Button variant="outline" size="sm">Copy Last Month</Button>
              </div>
            </div>
          </div>

          {/* Availability Settings */}
          <div className="space-y-6">
            {/* Vacation Mode */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center gap-3 mb-4">
                <Calendar className="w-5 h-5 text-[#FF385C]" />
                <h3 className="font-medium">Vacation Mode</h3>
              </div>
              
              <div className="flex items-center justify-between mb-4">
                <Label htmlFor="vacation-mode">I'm on vacation</Label>
                <Switch
                  id="vacation-mode"
                  checked={vacationMode}
                  onCheckedChange={setVacationMode}
                />
              </div>

              {vacationMode && (
                <div className="space-y-3">
                  <div>
                    <Label className="text-sm">From</Label>
                    <input
                      type="date"
                      className="w-full border rounded-lg px-3 py-2 mt-1"
                    />
                  </div>
                  <div>
                    <Label className="text-sm">To</Label>
                    <input
                      type="date"
                      className="w-full border rounded-lg px-3 py-2 mt-1"
                    />
                  </div>
                  <div>
                    <Label className="text-sm">Auto-reply message</Label>
                    <textarea
                      className="w-full border rounded-lg px-3 py-2 mt-1"
                      rows={3}
                      placeholder="I'm currently away and will be back on..."
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Default Availability */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center gap-3 mb-4">
                <Settings className="w-5 h-5 text-[#FF385C]" />
                <h3 className="font-medium">Default Weekly Availability</h3>
              </div>

              <div className="space-y-3">
                {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => (
                  <div key={day} className="border rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-sm">{day}</span>
                      <Switch defaultChecked={day !== 'Sunday'} />
                    </div>
                    {day !== 'Sunday' && (
                      <div className="flex gap-2 text-xs">
                        <label className="flex items-center gap-1">
                          <input type="checkbox" defaultChecked />
                          Lunch
                        </label>
                        <label className="flex items-center gap-1">
                          <input type="checkbox" defaultChecked />
                          Dinner
                        </label>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <Button className="w-full mt-4 bg-[#FF385C] hover:bg-[#E31C5F]">
                Apply to Calendar
              </Button>
            </div>

            {/* Booking Rules */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="font-medium mb-4">Booking Rules</h3>
              
              <div className="space-y-4">
                <div>
                  <Label className="text-sm">Minimum Notice</Label>
                  <select className="w-full border rounded-lg px-3 py-2 mt-1">
                    <option>24 hours</option>
                    <option selected>48 hours</option>
                    <option>72 hours</option>
                    <option>1 week</option>
                  </select>
                </div>

                <div>
                  <Label className="text-sm">Maximum Advance Booking</Label>
                  <select className="w-full border rounded-lg px-3 py-2 mt-1">
                    <option>1 month</option>
                    <option>2 months</option>
                    <option selected>3 months</option>
                    <option>6 months</option>
                  </select>
                </div>

                <div>
                  <Label className="text-sm">Turnaround Time</Label>
                  <select className="w-full border rounded-lg px-3 py-2 mt-1">
                    <option>3 hours</option>
                    <option selected>6 hours</option>
                    <option>12 hours</option>
                    <option>24 hours</option>
                  </select>
                  <p className="text-xs text-gray-500 mt-1">
                    Minimum time between bookings
                  </p>
                </div>

                <Button className="w-full bg-[#FF385C] hover:bg-[#E31C5F]">
                  Save Settings
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
