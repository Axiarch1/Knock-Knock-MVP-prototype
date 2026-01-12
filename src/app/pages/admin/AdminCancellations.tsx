import React from 'react';
import { useState } from 'react';
import AdminNavigation from '../../components/AdminNavigation';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Input } from '../../components/ui/input';
import { Textarea } from '../../components/ui/textarea';
import {
  Search,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  DollarSign
} from 'lucide-react';
import { mockCancellations } from '../../data/adminMockData';

export default function AdminCancellations() {
  const [selectedRequest, setSelectedRequest] = useState<string | null>(mockCancellations[0]?.id || null);
  const [filter, setFilter] = useState('pending');
  const [adminNotes, setAdminNotes] = useState('');

  const filteredRequests = mockCancellations.filter(req => {
    if (filter === 'all') return true;
    return req.status === filter;
  });

  const selectedCancellation = mockCancellations.find(req => req.id === selectedRequest);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>;
      case 'approved':
        return <Badge className="bg-green-100 text-green-800">Approved</Badge>;
      case 'rejected':
        return <Badge className="bg-red-100 text-red-800">Rejected</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const getRefundTypeBadge = (type: string) => {
    switch (type) {
      case 'full':
        return <Badge className="bg-green-100 text-green-800">Full Refund</Badge>;
      case 'partial':
        return <Badge className="bg-yellow-100 text-yellow-800">Partial Refund</Badge>;
      case 'store_credit':
        return <Badge className="bg-blue-100 text-blue-800">Store Credit</Badge>;
      case 'none':
        return <Badge className="bg-gray-100 text-gray-800">No Refund</Badge>;
      default:
        return <Badge>{type}</Badge>;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminNavigation />
      
      <div className="flex-1 p-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Cancellation Requests</h1>
          <p className="text-gray-600">Review and process booking cancellation requests</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{mockCancellations.filter(c => c.status === 'pending').length}</p>
                <p className="text-sm text-gray-600">Pending</p>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{mockCancellations.filter(c => c.status === 'approved').length}</p>
                <p className="text-sm text-gray-600">Approved</p>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                <XCircle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{mockCancellations.filter(c => c.status === 'rejected').length}</p>
                <p className="text-sm text-gray-600">Rejected</p>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">LKR {(mockCancellations.filter(c => c.status === 'pending').reduce((a, b) => a + b.refundAmount, 0) / 1000).toFixed(0)}k</p>
                <p className="text-sm text-gray-600">Pending Refunds</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Main Content */}
        <Card className="overflow-hidden">
          {/* Filters */}
          <div className="p-4 border-b flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input placeholder="Search by booking # or guest name..." className="pl-10" />
            </div>
            <div className="flex gap-2">
              <Button
                variant={filter === 'pending' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('pending')}
                className={filter === 'pending' ? 'bg-[#FF385C] hover:bg-[#E31C5F]' : ''}
              >
                Pending ({mockCancellations.filter(c => c.status === 'pending').length})
              </Button>
              <Button
                variant={filter === 'approved' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('approved')}
                className={filter === 'approved' ? 'bg-[#FF385C] hover:bg-[#E31C5F]' : ''}
              >
                Approved
              </Button>
              <Button
                variant={filter === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('all')}
                className={filter === 'all' ? 'bg-[#FF385C] hover:bg-[#E31C5F]' : ''}
              >
                All
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 divide-x min-h-[500px]">
            {/* Request List */}
            <div className="overflow-y-auto max-h-[500px]">
              {filteredRequests.length === 0 ? (
                <div className="p-8 text-center text-gray-500">
                  No cancellation requests found
                </div>
              ) : (
                filteredRequests.map((request) => (
                  <div
                    key={request.id}
                    onClick={() => setSelectedRequest(request.id)}
                    className={`p-4 border-b cursor-pointer hover:bg-gray-50 transition ${
                      selectedRequest === request.id ? 'bg-blue-50' : ''
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <img
                        src={request.guestPhoto}
                        alt={request.guestName}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-medium text-sm">{request.guestName}</h3>
                          {getStatusBadge(request.status)}
                        </div>
                        <p className="text-xs text-gray-600 mb-1">Booking: {request.bookingNumber}</p>
                        <p className="text-xs text-gray-500">Event: {request.eventDate}</p>
                        <div className="flex items-center gap-2 mt-2">
                          {getRefundTypeBadge(request.refundType)}
                          <span className="text-xs text-gray-600">
                            LKR {request.refundAmount.toLocaleString()}
                          </span>
                        </div>
                        {request.daysUntilEvent <= 1 && (
                          <div className="flex items-center gap-1 mt-2 text-red-600 text-xs">
                            <AlertTriangle className="w-3 h-3" />
                            Event in {request.daysUntilEvent} day(s)
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Request Detail */}
            <div className="p-6 overflow-y-auto max-h-[500px]">
              {selectedCancellation ? (
                <div>
                  {/* Header */}
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-semibold">Cancellation Request</h2>
                    {getStatusBadge(selectedCancellation.status)}
                  </div>

                  {/* Booking Info */}
                  <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                    <h3 className="font-medium mb-3">Booking Details</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Booking #</span>
                        <span className="font-mono text-[#FF385C]">{selectedCancellation.bookingNumber}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Guest</span>
                        <span>{selectedCancellation.guestName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Host</span>
                        <span>{selectedCancellation.hostName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Menu</span>
                        <span>{selectedCancellation.menuTitle}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Event Date</span>
                        <span>{selectedCancellation.eventDate}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Days Until Event</span>
                        <span className={selectedCancellation.daysUntilEvent <= 1 ? 'text-red-600 font-medium' : ''}>
                          {selectedCancellation.daysUntilEvent} days
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Cancellation Details */}
                  <div className="mb-6">
                    <h3 className="font-medium mb-3">Cancellation Details</h3>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Reason</p>
                        <p className="text-sm font-medium">{selectedCancellation.reason}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Requested Date</p>
                        <p className="text-sm">{selectedCancellation.requestedDate}</p>
                      </div>
                    </div>
                  </div>

                  {/* Refund Details */}
                  <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                    <h3 className="font-medium mb-3">Refund Information</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Original Amount</span>
                        <span>LKR {selectedCancellation.totalAmount.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Refund Type</span>
                        {getRefundTypeBadge(selectedCancellation.refundType)}
                      </div>
                      <div className="flex justify-between pt-2 border-t border-blue-200">
                        <span className="font-medium">Refund Amount</span>
                        <span className="font-medium text-[#FF385C]">
                          LKR {selectedCancellation.refundAmount.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Admin Actions */}
                  {selectedCancellation.status === 'pending' && (
                    <div className="space-y-4 pt-4 border-t">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Admin Notes</label>
                        <Textarea
                          value={adminNotes}
                          onChange={(e) => setAdminNotes(e.target.value)}
                          placeholder="Add notes about this decision..."
                          rows={3}
                        />
                      </div>
                      
                      <div className="flex gap-3">
                        <Button className="flex-1 bg-green-600 hover:bg-green-700">
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Approve Refund
                        </Button>
                        <Button variant="destructive" className="flex-1">
                          <XCircle className="w-4 h-4 mr-2" />
                          Reject
                        </Button>
                      </div>

                      <Button variant="outline" className="w-full">
                        Request More Information
                      </Button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="h-full flex items-center justify-center text-gray-400">
                  Select a cancellation request to view details
                </div>
              )}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
