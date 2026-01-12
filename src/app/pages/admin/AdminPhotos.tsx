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
  CheckCircle,
  XCircle,
  Eye,
  Image,
  User,
  FileText,
  Star,
  Utensils
} from 'lucide-react';
import { mockPhotoModeration } from '../../data/adminMockData';

export default function AdminPhotos() {
  const [filter, setFilter] = useState('pending');
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');

  const filteredPhotos = mockPhotoModeration.filter(photo => {
    if (filter === 'all') return true;
    return photo.status === filter;
  });

  const selectedPhotoData = mockPhotoModeration.find(p => p.id === selectedPhoto);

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

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'profile':
        return <User className="w-4 h-4" />;
      case 'menu':
        return <Utensils className="w-4 h-4" />;
      case 'review':
        return <Star className="w-4 h-4" />;
      case 'document':
        return <FileText className="w-4 h-4" />;
      default:
        return <Image className="w-4 h-4" />;
    }
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'profile':
        return <Badge className="bg-blue-100 text-blue-800">Profile</Badge>;
      case 'menu':
        return <Badge className="bg-green-100 text-green-800">Menu</Badge>;
      case 'review':
        return <Badge className="bg-purple-100 text-purple-800">Review</Badge>;
      case 'document':
        return <Badge className="bg-orange-100 text-orange-800">Document</Badge>;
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
          <h1 className="text-3xl font-bold text-gray-900">Photo Moderation</h1>
          <p className="text-gray-600">Review and approve user-uploaded photos</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Eye className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{mockPhotoModeration.filter(p => p.status === 'pending').length}</p>
                <p className="text-sm text-gray-600">Pending Review</p>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{mockPhotoModeration.filter(p => p.status === 'approved').length}</p>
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
                <p className="text-2xl font-bold">{mockPhotoModeration.filter(p => p.status === 'rejected').length}</p>
                <p className="text-sm text-gray-600">Rejected</p>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <Image className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{mockPhotoModeration.length}</p>
                <p className="text-sm text-gray-600">Total Photos</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <div className="p-4 flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input placeholder="Search by uploader..." className="pl-10" />
            </div>
            <div className="flex gap-2">
              <Button
                variant={filter === 'pending' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('pending')}
                className={filter === 'pending' ? 'bg-[#FF385C] hover:bg-[#E31C5F]' : ''}
              >
                Pending ({mockPhotoModeration.filter(p => p.status === 'pending').length})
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
                variant={filter === 'rejected' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('rejected')}
                className={filter === 'rejected' ? 'bg-[#FF385C] hover:bg-[#E31C5F]' : ''}
              >
                Rejected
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
        </Card>

        {/* Photo Grid */}
        <Card className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredPhotos.map((photo) => (
              <div
                key={photo.id}
                onClick={() => setSelectedPhoto(photo.id)}
                className={`relative group cursor-pointer rounded-lg overflow-hidden border-2 transition ${
                  selectedPhoto === photo.id ? 'border-[#FF385C]' : 'border-transparent hover:border-gray-300'
                }`}
              >
                <img
                  src={photo.imageUrl}
                  alt=""
                  className="w-full aspect-square object-cover"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                  <Button variant="secondary" size="sm">
                    <Eye className="w-4 h-4 mr-1" /> View
                  </Button>
                </div>

                {/* Status Badge */}
                <div className="absolute top-2 right-2">
                  {getStatusBadge(photo.status)}
                </div>

                {/* Type Badge */}
                <div className="absolute bottom-2 left-2">
                  {getTypeBadge(photo.type)}
                </div>
              </div>
            ))}
          </div>

          {filteredPhotos.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              No photos found matching your criteria
            </div>
          )}
        </Card>

        {/* Selected Photo Modal/Panel */}
        {selectedPhotoData && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setSelectedPhoto(null)}>
            <Card className="w-full max-w-2xl m-4" onClick={(e) => e.stopPropagation()}>
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold">Photo Review</h2>
                  <Button variant="ghost" size="sm" onClick={() => setSelectedPhoto(null)}>
                    <XCircle className="w-5 h-5" />
                  </Button>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  {/* Image */}
                  <div>
                    <img
                      src={selectedPhotoData.imageUrl}
                      alt=""
                      className="w-full rounded-lg"
                    />
                  </div>

                  {/* Details */}
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Status</p>
                      {getStatusBadge(selectedPhotoData.status)}
                    </div>

                    <div>
                      <p className="text-sm text-gray-600 mb-1">Type</p>
                      <div className="flex items-center gap-2">
                        {getTypeIcon(selectedPhotoData.type)}
                        {getTypeBadge(selectedPhotoData.type)}
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-gray-600 mb-1">Uploaded By</p>
                      <div className="flex items-center gap-2">
                        <img src={selectedPhotoData.uploaderPhoto} alt="" className="w-8 h-8 rounded-full" />
                        <span className="font-medium">{selectedPhotoData.uploadedBy}</span>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-gray-600 mb-1">Upload Date</p>
                      <p className="font-medium">{selectedPhotoData.uploadedDate}</p>
                    </div>

                    {selectedPhotoData.rejectionReason && (
                      <div className="p-3 bg-red-50 rounded-lg">
                        <p className="text-sm text-gray-600 mb-1">Rejection Reason</p>
                        <p className="text-sm text-red-700">{selectedPhotoData.rejectionReason}</p>
                      </div>
                    )}

                    {selectedPhotoData.status === 'pending' && (
                      <div className="space-y-3 pt-4 border-t">
                        <div className="flex gap-2">
                          <Button className="flex-1 bg-green-600 hover:bg-green-700">
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Approve
                          </Button>
                        </div>
                        
                        <div>
                          <label className="text-sm font-medium mb-2 block">Rejection Reason</label>
                          <Textarea
                            value={rejectionReason}
                            onChange={(e) => setRejectionReason(e.target.value)}
                            placeholder="Why is this photo being rejected?"
                            rows={2}
                          />
                        </div>
                        
                        <Button variant="destructive" className="w-full">
                          <XCircle className="w-4 h-4 mr-2" />
                          Reject Photo
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
