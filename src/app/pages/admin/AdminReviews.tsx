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
  Star,
  CheckCircle,
  XCircle,
  Flag,
  Eye,
  AlertTriangle
} from 'lucide-react';
import { mockReviewModeration } from '../../data/adminMockData';

export default function AdminReviews() {
  const [selectedReview, setSelectedReview] = useState<string | null>(mockReviewModeration[0]?.id || null);
  const [filter, setFilter] = useState('all');
  const [removalReason, setRemovalReason] = useState('');

  const filteredReviews = mockReviewModeration.filter(review => {
    if (filter === 'all') return true;
    return review.status === filter;
  });

  const selectedReviewData = mockReviewModeration.find(r => r.id === selectedReview);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>;
      case 'approved':
        return <Badge className="bg-green-100 text-green-800">Approved</Badge>;
      case 'flagged':
        return <Badge className="bg-red-100 text-red-800">Flagged</Badge>;
      case 'removed':
        return <Badge className="bg-gray-100 text-gray-800">Removed</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              star <= rating ? 'fill-[#FF385C] text-[#FF385C]' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminNavigation />
      
      <div className="flex-1 p-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Review Moderation</h1>
          <p className="text-gray-600">Review and moderate user-submitted reviews</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Eye className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{mockReviewModeration.filter(r => r.status === 'pending').length}</p>
                <p className="text-sm text-gray-600">Pending</p>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                <Flag className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{mockReviewModeration.filter(r => r.status === 'flagged').length}</p>
                <p className="text-sm text-gray-600">Flagged</p>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{mockReviewModeration.filter(r => r.status === 'approved').length}</p>
                <p className="text-sm text-gray-600">Approved</p>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <XCircle className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{mockReviewModeration.filter(r => r.status === 'removed').length}</p>
                <p className="text-sm text-gray-600">Removed</p>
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
              <Input placeholder="Search reviews..." className="pl-10" />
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
                variant={filter === 'flagged' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('flagged')}
                className={filter === 'flagged' ? 'bg-red-500 hover:bg-red-600' : ''}
              >
                Flagged
              </Button>
              <Button
                variant={filter === 'approved' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('approved')}
                className={filter === 'approved' ? 'bg-[#FF385C] hover:bg-[#E31C5F]' : ''}
              >
                Approved
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 divide-x min-h-[500px]">
            {/* Review List */}
            <div className="overflow-y-auto max-h-[500px]">
              {filteredReviews.map((review) => (
                <div
                  key={review.id}
                  onClick={() => setSelectedReview(review.id)}
                  className={`p-4 border-b cursor-pointer hover:bg-gray-50 transition ${
                    selectedReview === review.id ? 'bg-blue-50' : ''
                  } ${review.status === 'flagged' ? 'border-l-4 border-l-red-500' : ''}`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <img src={review.reviewerPhoto} alt={review.reviewerName} className="w-8 h-8 rounded-full" />
                      <div>
                        <p className="font-medium text-sm">{review.reviewerName}</p>
                        <p className="text-xs text-gray-500">
                          {review.reviewType === 'guest_to_host' ? 'Guest → Host' : 'Host → Guest'}
                        </p>
                      </div>
                    </div>
                    {getStatusBadge(review.status)}
                  </div>
                  
                  <div className="mb-2">
                    {renderStars(review.rating)}
                  </div>
                  
                  <p className="text-sm text-gray-700 line-clamp-2 mb-2">{review.text}</p>
                  
                  {review.status === 'flagged' && review.flagReason && (
                    <div className="flex items-center gap-1 text-xs text-red-600">
                      <AlertTriangle className="w-3 h-3" />
                      {review.flagReason}
                    </div>
                  )}
                  
                  <p className="text-xs text-gray-500 mt-2">{review.submittedDate}</p>
                </div>
              ))}
            </div>

            {/* Review Detail */}
            <div className="p-6 overflow-y-auto max-h-[500px]">
              {selectedReviewData ? (
                <div>
                  {/* Header */}
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold">Review Details</h2>
                    {getStatusBadge(selectedReviewData.status)}
                  </div>

                  {/* Review Type */}
                  <Badge variant="outline" className="mb-4">
                    {selectedReviewData.reviewType === 'guest_to_host' ? 'Guest reviewing Host' : 'Host reviewing Guest'}
                  </Badge>

                  {/* Parties */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <p className="text-xs text-gray-500 mb-2">Reviewer</p>
                      <div className="flex items-center gap-2">
                        <img src={selectedReviewData.reviewerPhoto} alt="" className="w-10 h-10 rounded-full" />
                        <p className="font-medium text-sm">{selectedReviewData.reviewerName}</p>
                      </div>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <p className="text-xs text-gray-500 mb-2">Reviewee</p>
                      <div className="flex items-center gap-2">
                        <img src={selectedReviewData.revieweePhoto} alt="" className="w-10 h-10 rounded-full" />
                        <p className="font-medium text-sm">{selectedReviewData.revieweeName}</p>
                      </div>
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="mb-6">
                    <h3 className="font-medium mb-2">Rating</h3>
                    <div className="flex items-center gap-2">
                      {renderStars(selectedReviewData.rating)}
                      <span className="text-lg font-bold">{selectedReviewData.rating}/5</span>
                    </div>
                  </div>

                  {/* Review Text */}
                  <div className="mb-6">
                    <h3 className="font-medium mb-2">Review Text</h3>
                    <p className="text-sm text-gray-700 p-3 bg-gray-50 rounded-lg">
                      {selectedReviewData.text}
                    </p>
                  </div>

                  {/* Photos */}
                  {selectedReviewData.photos.length > 0 && (
                    <div className="mb-6">
                      <h3 className="font-medium mb-2">Photos ({selectedReviewData.photos.length})</h3>
                      <div className="flex gap-2">
                        {selectedReviewData.photos.map((photo, idx) => (
                          <img key={idx} src={photo} alt="" className="w-20 h-20 object-cover rounded-lg" />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Booking Reference */}
                  <div className="mb-6 p-3 bg-blue-50 rounded-lg">
                    <p className="text-sm text-gray-600">Related Booking</p>
                    <p className="font-mono text-[#FF385C]">{selectedReviewData.bookingNumber}</p>
                  </div>

                  {/* Flag Reason */}
                  {selectedReviewData.status === 'flagged' && selectedReviewData.flagReason && (
                    <div className="mb-6 p-3 bg-red-50 rounded-lg border border-red-200">
                      <div className="flex items-center gap-2 mb-1">
                        <AlertTriangle className="w-4 h-4 text-red-600" />
                        <p className="font-medium text-red-800">Flag Reason</p>
                      </div>
                      <p className="text-sm text-red-700">{selectedReviewData.flagReason}</p>
                    </div>
                  )}

                  {/* Actions */}
                  {(selectedReviewData.status === 'pending' || selectedReviewData.status === 'flagged') && (
                    <div className="space-y-4 pt-4 border-t">
                      <div className="flex gap-3">
                        <Button className="flex-1 bg-green-600 hover:bg-green-700">
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Approve
                        </Button>
                        <Button variant="outline" className="flex-1">
                          <Flag className="w-4 h-4 mr-2" />
                          Flag for Review
                        </Button>
                      </div>
                      
                      <div>
                        <label className="text-sm font-medium mb-2 block">Removal Reason (if removing)</label>
                        <Textarea
                          value={removalReason}
                          onChange={(e) => setRemovalReason(e.target.value)}
                          placeholder="Explain why this review is being removed..."
                          rows={2}
                        />
                      </div>
                      
                      <Button variant="destructive" className="w-full">
                        <XCircle className="w-4 h-4 mr-2" />
                        Remove Review
                      </Button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="h-full flex items-center justify-center text-gray-400">
                  Select a review to view details
                </div>
              )}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
