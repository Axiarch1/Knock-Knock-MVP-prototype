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
  AlertTriangle,
  Clock,
  CheckCircle,
  Eye,
  FileText,
  DollarSign,
  User,
  MessageSquare
} from 'lucide-react';
import { mockDisputes } from '../../data/adminMockData';

export default function AdminDisputes() {
  const [selectedDispute, setSelectedDispute] = useState<string | null>(mockDisputes[0]?.id || null);
  const [filter, setFilter] = useState('all');
  const [resolution, setResolution] = useState('');

  const filteredDisputes = mockDisputes.filter(dispute => {
    if (filter === 'all') return true;
    if (filter === 'urgent') return dispute.priority === 'urgent';
    return dispute.status === filter;
  });

  const selectedDisputeData = mockDisputes.find(d => d.id === selectedDispute);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'open':
        return <Badge className="bg-yellow-100 text-yellow-800">Open</Badge>;
      case 'under_review':
        return <Badge className="bg-blue-100 text-blue-800">Under Review</Badge>;
      case 'resolved':
        return <Badge className="bg-green-100 text-green-800">Resolved</Badge>;
      case 'escalated':
        return <Badge className="bg-red-100 text-red-800">Escalated</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    if (priority === 'urgent') {
      return <Badge className="bg-red-500 text-white">Urgent</Badge>;
    }
    return <Badge className="bg-gray-100 text-gray-800">Standard</Badge>;
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminNavigation />
      
      <div className="flex-1 p-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Dispute Resolution</h1>
          <p className="text-gray-600">Review and resolve disputes between guests and hosts</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-5 gap-4 mb-6">
          <Card className="p-4 border-l-4 border-l-yellow-500">
            <p className="text-sm text-gray-600">Open</p>
            <p className="text-2xl font-bold">{mockDisputes.filter(d => d.status === 'open').length}</p>
          </Card>
          <Card className="p-4 border-l-4 border-l-blue-500">
            <p className="text-sm text-gray-600">Under Review</p>
            <p className="text-2xl font-bold">{mockDisputes.filter(d => d.status === 'under_review').length}</p>
          </Card>
          <Card className="p-4 border-l-4 border-l-red-500">
            <p className="text-sm text-gray-600">Escalated</p>
            <p className="text-2xl font-bold">{mockDisputes.filter(d => d.status === 'escalated').length}</p>
          </Card>
          <Card className="p-4 border-l-4 border-l-green-500">
            <p className="text-sm text-gray-600">Resolved</p>
            <p className="text-2xl font-bold">{mockDisputes.filter(d => d.status === 'resolved').length}</p>
          </Card>
          <Card className="p-4 border-l-4 border-l-[#FF385C]">
            <p className="text-sm text-gray-600">At Stake</p>
            <p className="text-2xl font-bold">LKR {(mockDisputes.filter(d => d.status !== 'resolved').reduce((a, b) => a + b.requestedAmount, 0) / 1000).toFixed(0)}k</p>
          </Card>
        </div>

        {/* Main Content */}
        <Card className="overflow-hidden">
          {/* Filters */}
          <div className="p-4 border-b flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input placeholder="Search by dispute # or booking #..." className="pl-10" />
            </div>
            <div className="flex gap-2 flex-wrap">
              <Button
                variant={filter === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('all')}
                className={filter === 'all' ? 'bg-[#FF385C] hover:bg-[#E31C5F]' : ''}
              >
                All
              </Button>
              <Button
                variant={filter === 'urgent' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('urgent')}
                className={filter === 'urgent' ? 'bg-red-500 hover:bg-red-600' : ''}
              >
                🚨 Urgent
              </Button>
              <Button
                variant={filter === 'open' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('open')}
                className={filter === 'open' ? 'bg-[#FF385C] hover:bg-[#E31C5F]' : ''}
              >
                Open
              </Button>
              <Button
                variant={filter === 'under_review' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('under_review')}
                className={filter === 'under_review' ? 'bg-[#FF385C] hover:bg-[#E31C5F]' : ''}
              >
                Under Review
              </Button>
              <Button
                variant={filter === 'escalated' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('escalated')}
                className={filter === 'escalated' ? 'bg-[#FF385C] hover:bg-[#E31C5F]' : ''}
              >
                Escalated
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 divide-x min-h-[600px]">
            {/* Dispute List */}
            <div className="overflow-y-auto max-h-[600px]">
              {filteredDisputes.map((dispute) => (
                <div
                  key={dispute.id}
                  onClick={() => setSelectedDispute(dispute.id)}
                  className={`p-4 border-b cursor-pointer hover:bg-gray-50 transition ${
                    selectedDispute === dispute.id ? 'bg-blue-50' : ''
                  } ${dispute.priority === 'urgent' ? 'border-l-4 border-l-red-500' : ''}`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-medium">{dispute.disputeNumber}</span>
                      {getPriorityBadge(dispute.priority)}
                    </div>
                    {getStatusBadge(dispute.status)}
                  </div>
                  
                  <div className="flex items-center gap-4 mb-2">
                    <div className="flex items-center gap-2">
                      <img src={dispute.guestPhoto} alt={dispute.guestName} className="w-6 h-6 rounded-full" />
                      <span className="text-sm">{dispute.guestName}</span>
                    </div>
                    <span className="text-gray-400">vs</span>
                    <div className="flex items-center gap-2">
                      <img src={dispute.hostPhoto} alt={dispute.hostName} className="w-6 h-6 rounded-full" />
                      <span className="text-sm">{dispute.hostName}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 mb-2">
                    {dispute.issues.slice(0, 2).map((issue, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">{issue}</Badge>
                    ))}
                    {dispute.issues.length > 2 && (
                      <Badge variant="outline" className="text-xs">+{dispute.issues.length - 2}</Badge>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>Filed: {dispute.filedDate}</span>
                    <span className="font-medium text-[#FF385C]">LKR {dispute.requestedAmount.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Dispute Detail */}
            <div className="p-6 overflow-y-auto max-h-[600px]">
              {selectedDisputeData ? (
                <div>
                  {/* Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h2 className="text-lg font-semibold">{selectedDisputeData.disputeNumber}</h2>
                        {getPriorityBadge(selectedDisputeData.priority)}
                      </div>
                      <p className="text-sm text-gray-600">Booking: {selectedDisputeData.bookingNumber}</p>
                    </div>
                    {getStatusBadge(selectedDisputeData.status)}
                  </div>

                  {/* Parties Involved */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <p className="text-xs text-gray-500 mb-2">Guest (Complainant)</p>
                      <div className="flex items-center gap-2">
                        <img src={selectedDisputeData.guestPhoto} alt="" className="w-10 h-10 rounded-full" />
                        <div>
                          <p className="font-medium text-sm">{selectedDisputeData.guestName}</p>
                          <Button variant="link" size="sm" className="text-xs text-[#FF385C] p-0 h-auto">
                            View Profile
                          </Button>
                        </div>
                      </div>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <p className="text-xs text-gray-500 mb-2">Host (Respondent)</p>
                      <div className="flex items-center gap-2">
                        <img src={selectedDisputeData.hostPhoto} alt="" className="w-10 h-10 rounded-full" />
                        <div>
                          <p className="font-medium text-sm">{selectedDisputeData.hostName}</p>
                          <Button variant="link" size="sm" className="text-xs text-[#FF385C] p-0 h-auto">
                            View Profile
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Issues */}
                  <div className="mb-6">
                    <h3 className="font-medium mb-2">Reported Issues</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedDisputeData.issues.map((issue, idx) => (
                        <Badge key={idx} className="bg-red-100 text-red-800">{issue}</Badge>
                      ))}
                    </div>
                  </div>

                  {/* Description */}
                  <div className="mb-6">
                    <h3 className="font-medium mb-2">Description</h3>
                    <p className="text-sm text-gray-700 p-3 bg-gray-50 rounded-lg">
                      {selectedDisputeData.description}
                    </p>
                  </div>

                  {/* Evidence */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium">Evidence</h3>
                      <Badge variant="outline">{selectedDisputeData.evidenceCount} files</Badge>
                    </div>
                    <Button variant="outline" className="w-full gap-2">
                      <FileText className="w-4 h-4" />
                      View All Evidence
                    </Button>
                  </div>

                  {/* Financial */}
                  <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                    <h3 className="font-medium mb-3">Financial Impact</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Booking Amount</span>
                        <span>LKR {selectedDisputeData.totalAmount.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Requested Resolution</span>
                        <span>{selectedDisputeData.requestedResolution}</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-blue-200">
                        <span className="font-medium">Requested Amount</span>
                        <span className="font-medium text-[#FF385C]">
                          LKR {selectedDisputeData.requestedAmount.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Assignment */}
                  <div className="mb-6">
                    <h3 className="font-medium mb-2">Assignment</h3>
                    {selectedDisputeData.assignedTo ? (
                      <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                        <User className="w-4 h-4 text-gray-400" />
                        <span className="text-sm">{selectedDisputeData.assignedTo}</span>
                        <Button variant="link" size="sm" className="text-xs ml-auto">Reassign</Button>
                      </div>
                    ) : (
                      <Button variant="outline" className="w-full">Assign to Me</Button>
                    )}
                  </div>

                  {/* Actions */}
                  {selectedDisputeData.status !== 'resolved' && (
                    <div className="space-y-4 pt-4 border-t">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Resolution Notes</label>
                        <Textarea
                          value={resolution}
                          onChange={(e) => setResolution(e.target.value)}
                          placeholder="Document your decision and reasoning..."
                          rows={3}
                        />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3">
                        <Button className="bg-green-600 hover:bg-green-700">
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Resolve - Favor Guest
                        </Button>
                        <Button variant="outline">
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Resolve - Favor Host
                        </Button>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3">
                        <Button variant="outline">
                          <MessageSquare className="w-4 h-4 mr-2" />
                          Contact Both Parties
                        </Button>
                        <Button variant="outline" className="text-red-600 border-red-300 hover:bg-red-50">
                          <AlertTriangle className="w-4 h-4 mr-2" />
                          Escalate
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="h-full flex items-center justify-center text-gray-400">
                  Select a dispute to view details
                </div>
              )}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
