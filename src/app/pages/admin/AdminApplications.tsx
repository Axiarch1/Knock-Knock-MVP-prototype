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
  Filter,
  CheckCircle,
  XCircle,
  Clock,
  FileText,
  MapPin,
  Phone,
  Mail,
  ChefHat,
  Eye
} from 'lucide-react';
import { mockHostApplications } from '../../data/adminMockData';

export default function AdminApplications() {
  const [selectedApp, setSelectedApp] = useState<string | null>(mockHostApplications[0]?.id || null);
  const [filter, setFilter] = useState('all');
  const [rejectionReason, setRejectionReason] = useState('');

  const filteredApps = mockHostApplications.filter(app => {
    if (filter === 'all') return true;
    return app.status === filter;
  });

  const selectedApplication = mockHostApplications.find(app => app.id === selectedApp);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>;
      case 'under_review':
        return <Badge className="bg-blue-100 text-blue-800">Under Review</Badge>;
      case 'approved':
        return <Badge className="bg-green-100 text-green-800">Approved</Badge>;
      case 'rejected':
        return <Badge className="bg-red-100 text-red-800">Rejected</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800">{status}</Badge>;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminNavigation />
      
      <div className="flex-1 p-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Host Applications</h1>
          <p className="text-gray-600">Review and manage new host applications</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{mockHostApplications.filter(a => a.status === 'pending').length}</p>
                <p className="text-sm text-gray-600">Pending</p>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Eye className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{mockHostApplications.filter(a => a.status === 'under_review').length}</p>
                <p className="text-sm text-gray-600">Under Review</p>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{mockHostApplications.filter(a => a.status === 'approved').length}</p>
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
                <p className="text-2xl font-bold">{mockHostApplications.filter(a => a.status === 'rejected').length}</p>
                <p className="text-sm text-gray-600">Rejected</p>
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
              <Input placeholder="Search applications..." className="pl-10" />
            </div>
            <div className="flex gap-2">
              <Button
                variant={filter === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('all')}
                className={filter === 'all' ? 'bg-[#FF385C] hover:bg-[#E31C5F]' : ''}
              >
                All
              </Button>
              <Button
                variant={filter === 'pending' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('pending')}
                className={filter === 'pending' ? 'bg-[#FF385C] hover:bg-[#E31C5F]' : ''}
              >
                Pending
              </Button>
              <Button
                variant={filter === 'under_review' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('under_review')}
                className={filter === 'under_review' ? 'bg-[#FF385C] hover:bg-[#E31C5F]' : ''}
              >
                Under Review
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 divide-x">
            {/* Application List */}
            <div className="overflow-y-auto max-h-[600px]">
              {filteredApps.map((app) => (
                <div
                  key={app.id}
                  onClick={() => setSelectedApp(app.id)}
                  className={`p-4 border-b cursor-pointer hover:bg-gray-50 transition ${
                    selectedApp === app.id ? 'bg-blue-50' : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={app.photo}
                      alt={app.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-medium">{app.name}</h3>
                        {getStatusBadge(app.status)}
                      </div>
                      <p className="text-sm text-gray-600 mb-1">{app.cuisine.join(', ')}</p>
                      <p className="text-xs text-gray-500">{app.location}</p>
                      <p className="text-xs text-gray-500 mt-1">Applied: {app.appliedDate}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Application Detail */}
            <div className="p-6 overflow-y-auto max-h-[600px]">
              {selectedApplication ? (
                <div>
                  {/* Header */}
                  <div className="flex items-start gap-4 mb-6">
                    <img
                      src={selectedApplication.photo}
                      alt={selectedApplication.name}
                      className="w-20 h-20 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h2 className="text-xl font-semibold">{selectedApplication.name}</h2>
                        {getStatusBadge(selectedApplication.status)}
                      </div>
                      <p className="text-gray-600">{selectedApplication.experience}</p>
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                    <h3 className="font-medium mb-3">Contact Information</h3>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <Mail className="w-4 h-4 text-gray-400" />
                        <span>{selectedApplication.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="w-4 h-4 text-gray-400" />
                        <span>{selectedApplication.phone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span>{selectedApplication.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Cuisines */}
                  <div className="mb-6">
                    <h3 className="font-medium mb-3">Cuisines</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedApplication.cuisine.map((c) => (
                        <Badge key={c} variant="outline">{c}</Badge>
                      ))}
                    </div>
                  </div>

                  {/* Bio */}
                  <div className="mb-6">
                    <h3 className="font-medium mb-3">Bio</h3>
                    <p className="text-sm text-gray-700">{selectedApplication.bio}</p>
                  </div>

                  {/* Documents */}
                  <div className="mb-6">
                    <h3 className="font-medium mb-3">Document Verification</h3>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-gray-400" />
                          <span className="text-sm">National ID</span>
                        </div>
                        {selectedApplication.documents.nationalId ? (
                          <Badge className="bg-green-100 text-green-800">
                            <CheckCircle className="w-3 h-3 mr-1" /> Verified
                          </Badge>
                        ) : (
                          <Badge className="bg-red-100 text-red-800">
                            <XCircle className="w-3 h-3 mr-1" /> Missing
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-gray-400" />
                          <span className="text-sm">Health Certificate</span>
                        </div>
                        {selectedApplication.documents.healthCertificate ? (
                          <Badge className="bg-green-100 text-green-800">
                            <CheckCircle className="w-3 h-3 mr-1" /> Verified
                          </Badge>
                        ) : (
                          <Badge className="bg-red-100 text-red-800">
                            <XCircle className="w-3 h-3 mr-1" /> Missing
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-gray-400" />
                          <span className="text-sm">Food Handler Certificate</span>
                        </div>
                        {selectedApplication.documents.foodHandler ? (
                          <Badge className="bg-green-100 text-green-800">
                            <CheckCircle className="w-3 h-3 mr-1" /> Verified
                          </Badge>
                        ) : (
                          <Badge className="bg-red-100 text-red-800">
                            <XCircle className="w-3 h-3 mr-1" /> Missing
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  {(selectedApplication.status === 'pending' || selectedApplication.status === 'under_review') && (
                    <div className="space-y-4 pt-4 border-t">
                      <div className="flex gap-3">
                        <Button className="flex-1 bg-green-600 hover:bg-green-700">
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Approve
                        </Button>
                        <Button variant="outline" className="flex-1">
                          <Clock className="w-4 h-4 mr-2" />
                          Mark Under Review
                        </Button>
                      </div>
                      
                      <div>
                        <label className="text-sm font-medium mb-2 block">Rejection Reason (if rejecting)</label>
                        <Textarea
                          value={rejectionReason}
                          onChange={(e) => setRejectionReason(e.target.value)}
                          placeholder="Enter reason for rejection..."
                          rows={3}
                        />
                      </div>
                      
                      <Button variant="destructive" className="w-full">
                        <XCircle className="w-4 h-4 mr-2" />
                        Reject Application
                      </Button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="h-full flex items-center justify-center text-gray-400">
                  Select an application to view details
                </div>
              )}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
