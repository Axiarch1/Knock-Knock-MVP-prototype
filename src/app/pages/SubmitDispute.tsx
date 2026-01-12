import React from 'react';
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navigation from '../components/Navigation';
import { Button } from '../components/ui/button';
import { Textarea } from '../components/ui/textarea';
import { Checkbox } from '../components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { Label } from '../components/ui/label';
import { Input } from '../components/ui/input';
import { Upload, X, AlertTriangle } from 'lucide-react';
import { mockBookings, mockHosts, mockMenus } from '../data/mockData';

export default function SubmitDispute() {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const booking = mockBookings.find(b => b.id === bookingId);
  const host = booking ? mockHosts.find(h => h.id === booking.hostId) : null;
  const menu = booking ? mockMenus.find(m => m.id === booking.menuId) : null;

  const [issues, setIssues] = useState({
    late: false,
    foodQuality: false,
    foodSafety: false,
    unprofessional: false,
    messy: false,
    incomplete: false,
    different: false,
    other: false
  });
  const [description, setDescription] = useState('');
  const [evidence, setEvidence] = useState<string[]>([]);
  const [resolution, setResolution] = useState('full-refund');
  const [partialAmount, setPartialAmount] = useState('');
  const [otherResolution, setOtherResolution] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [urgency, setUrgency] = useState('standard');
  const [confirmed, setConfirmed] = useState(false);

  if (!booking || !host || !menu) {
    return <div>Booking not found</div>;
  }

  const handleIssueToggle = (issue: keyof typeof issues) => {
    setIssues(prev => ({ ...prev, [issue]: !prev[issue] }));
  };

  const handleEvidenceUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && evidence.length < 10) {
      setEvidence([...evidence, 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&h=200&fit=crop']);
    }
  };

  const removeEvidence = (index: number) => {
    setEvidence(evidence.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Your dispute has been submitted. Dispute ID: DISPUTE-2025-001234. Our team will review and contact you within 24-48 hours. The chef\'s payout has been put on hold pending resolution.');
    navigate('/');
  };

  const selectedIssuesCount = Object.values(issues).filter(Boolean).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-orange-600 mt-1" />
            <div className="flex-1">
              <h1 className="text-2xl mb-2">Report an Issue</h1>
              <p className="text-gray-600">Booking #{booking.bookingNumber} with {host.name}</p>
              <p className="text-sm text-gray-500 mt-2">
                You must file within 24 hours of event end. This process is confidential and will be reviewed by our team.
              </p>
            </div>
          </div>
        </div>

        {/* Booking Summary */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="font-medium mb-4">Booking Details</h2>
          <div className="flex items-center gap-4">
            <img src={host.photo} alt={host.name} className="w-16 h-16 rounded-full object-cover" />
            <div className="flex-1">
              <p className="font-medium">{menu.title}</p>
              <p className="text-sm text-gray-600">{booking.eventDate} • {booking.eventTime}</p>
              <p className="text-sm text-gray-600">{booking.guests} guests • LKR {booking.totalAmount.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Issue Selection */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-lg mb-4">Select Issue Type <span className="text-red-500">*</span></h2>
            <p className="text-sm text-gray-600 mb-4">You can select multiple issues</p>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="late"
                  checked={issues.late}
                  onCheckedChange={() => handleIssueToggle('late')}
                />
                <label htmlFor="late" className="text-sm cursor-pointer">
                  Chef arrived late
                </label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="foodQuality"
                  checked={issues.foodQuality}
                  onCheckedChange={() => handleIssueToggle('foodQuality')}
                />
                <label htmlFor="foodQuality" className="text-sm cursor-pointer">
                  Food quality concerns
                </label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="foodSafety"
                  checked={issues.foodSafety}
                  onCheckedChange={() => handleIssueToggle('foodSafety')}
                />
                <label htmlFor="foodSafety" className="text-sm cursor-pointer">
                  Food safety concerns
                </label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="unprofessional"
                  checked={issues.unprofessional}
                  onCheckedChange={() => handleIssueToggle('unprofessional')}
                />
                <label htmlFor="unprofessional" className="text-sm cursor-pointer">
                  Chef was unprofessional
                </label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="messy"
                  checked={issues.messy}
                  onCheckedChange={() => handleIssueToggle('messy')}
                />
                <label htmlFor="messy" className="text-sm cursor-pointer">
                  Kitchen left messy
                </label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="incomplete"
                  checked={issues.incomplete}
                  onCheckedChange={() => handleIssueToggle('incomplete')}
                />
                <label htmlFor="incomplete" className="text-sm cursor-pointer">
                  Incomplete service (missing courses)
                </label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="different"
                  checked={issues.different}
                  onCheckedChange={() => handleIssueToggle('different')}
                />
                <label htmlFor="different" className="text-sm cursor-pointer">
                  Different food than agreed
                </label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="other"
                  checked={issues.other}
                  onCheckedChange={() => handleIssueToggle('other')}
                />
                <label htmlFor="other" className="text-sm cursor-pointer">
                  Other (please specify in description)
                </label>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-lg mb-2">Describe What Happened <span className="text-red-500">*</span></h2>
            <p className="text-sm text-gray-600 mb-4">
              Be specific about what went wrong, when, and how it affected your experience
            </p>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Please provide details of the issue..."
              className="min-h-32"
              maxLength={1000}
              required
            />
            <p className="text-sm text-gray-500 mt-2 text-right">{description.length}/1000</p>
          </div>

          {/* Evidence Upload */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-lg mb-2">Evidence Upload (Optional but Recommended)</h2>
            <p className="text-sm text-gray-600 mb-4">
              Upload photos or videos (max 10 files, 10MB each). Evidence helps us resolve your issue faster.
            </p>
            
            <div className="grid grid-cols-5 gap-4">
              {evidence.map((file, index) => (
                <div key={index} className="relative aspect-square">
                  <img src={file} alt={`Evidence ${index + 1}`} className="w-full h-full object-cover rounded-lg" />
                  <button
                    type="button"
                    onClick={() => removeEvidence(index)}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
              
              {evidence.length < 10 && (
                <label className="aspect-square border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-gray-400 transition">
                  <Upload className="w-6 h-6 text-gray-400 mb-1" />
                  <span className="text-xs text-gray-500">Upload</span>
                  <input
                    type="file"
                    accept="image/*,video/*"
                    onChange={handleEvidenceUpload}
                    className="hidden"
                  />
                </label>
              )}
            </div>
          </div>

          {/* Resolution Requested */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-lg mb-4">What Resolution Are You Seeking? <span className="text-red-500">*</span></h2>
            
            <RadioGroup value={resolution} onValueChange={setResolution}>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <RadioGroupItem value="full-refund" id="full-refund" className="mt-1" />
                  <Label htmlFor="full-refund" className="cursor-pointer">
                    <div className="font-medium">Full Refund</div>
                    <div className="text-sm text-gray-600">LKR {booking.totalAmount.toLocaleString()}</div>
                  </Label>
                </div>

                <div className="flex items-start space-x-3">
                  <RadioGroupItem value="partial-refund" id="partial-refund" className="mt-1" />
                  <Label htmlFor="partial-refund" className="cursor-pointer flex-1">
                    <div className="font-medium mb-2">Partial Refund</div>
                    {resolution === 'partial-refund' && (
                      <Input
                        type="number"
                        placeholder="Enter amount"
                        value={partialAmount}
                        onChange={(e) => setPartialAmount(e.target.value)}
                        className="max-w-xs"
                        min="0"
                        max={booking.totalAmount}
                      />
                    )}
                    <div className="text-sm text-gray-600 mt-1">
                      Suggest an amount based on the severity of the issue
                    </div>
                  </Label>
                </div>

                <div className="flex items-start space-x-3">
                  <RadioGroupItem value="no-refund" id="no-refund" className="mt-1" />
                  <Label htmlFor="no-refund" className="cursor-pointer">
                    <div className="font-medium">No refund, just want to report</div>
                  </Label>
                </div>

                <div className="flex items-start space-x-3">
                  <RadioGroupItem value="other" id="other-resolution" className="mt-1" />
                  <Label htmlFor="other-resolution" className="cursor-pointer flex-1">
                    <div className="font-medium mb-2">Other resolution</div>
                    {resolution === 'other' && (
                      <Textarea
                        placeholder="Describe what you're seeking..."
                        value={otherResolution}
                        onChange={(e) => setOtherResolution(e.target.value)}
                        className="min-h-20"
                      />
                    )}
                  </Label>
                </div>
              </div>
            </RadioGroup>
          </div>

          {/* Contact Preference */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-lg mb-4">Contact Information</h2>
            <div className="space-y-4">
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+94 XXX XXX XXX"
                  required
                />
              </div>
            </div>
          </div>

          {/* Urgency */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-lg mb-4">Urgency Level</h2>
            <RadioGroup value={urgency} onValueChange={setUrgency}>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <RadioGroupItem value="standard" id="standard" />
                  <Label htmlFor="standard" className="cursor-pointer">
                    <div className="font-medium">Standard</div>
                    <div className="text-sm text-gray-600">24-48 hour response</div>
                  </Label>
                </div>

                <div className="flex items-start space-x-3">
                  <RadioGroupItem value="urgent" id="urgent" />
                  <Label htmlFor="urgent" className="cursor-pointer">
                    <div className="font-medium">Urgent</div>
                    <div className="text-sm text-gray-600">Safety concern, requires immediate attention</div>
                  </Label>
                </div>
              </div>
            </RadioGroup>
          </div>

          {/* Confirmation */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="confirm"
                checked={confirmed}
                onCheckedChange={(checked) => setConfirmed(checked as boolean)}
              />
              <label htmlFor="confirm" className="text-sm cursor-pointer">
                I confirm the details provided are accurate to the best of my knowledge
              </label>
            </div>
          </div>

          {/* Submit */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <Button
              type="submit"
              className="w-full bg-[#FF385C] hover:bg-[#E31C5F]"
              disabled={selectedIssuesCount === 0 || !description || !confirmed}
            >
              Submit Dispute
            </Button>
            <p className="text-sm text-gray-500 text-center mt-4">
              Our team will review and contact you within 24-48 hours
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
