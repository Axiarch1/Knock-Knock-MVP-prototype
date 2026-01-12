// Admin Mock Data for Knock Knock Marketplace

export interface HostApplication {
  id: string;
  name: string;
  email: string;
  phone: string;
  photo: string;
  cuisine: string[];
  experience: string;
  location: string;
  appliedDate: string;
  status: 'pending' | 'under_review' | 'approved' | 'rejected';
  documents: {
    nationalId: boolean;
    healthCertificate: boolean;
    foodHandler: boolean;
  };
  bio: string;
}

export interface AdminHost {
  id: string;
  name: string;
  email: string;
  phone: string;
  photo: string;
  cuisine: string[];
  location: string;
  joinedDate: string;
  status: 'active' | 'suspended' | 'inactive';
  rating: number;
  reviewCount: number;
  totalBookings: number;
  totalEarnings: number;
  documentsValid: boolean;
  healthCertExpiry: string;
}

export interface AdminGuest {
  id: string;
  name: string;
  email: string;
  phone: string;
  photo: string;
  joinedDate: string;
  status: 'active' | 'suspended' | 'inactive';
  totalBookings: number;
  totalSpent: number;
  reviewsGiven: number;
  disputeCount: number;
  walletBalance: number;
}

export interface AdminBooking {
  id: string;
  bookingNumber: string;
  guestName: string;
  guestPhoto: string;
  hostName: string;
  hostPhoto: string;
  menuTitle: string;
  eventDate: string;
  eventTime: string;
  guests: number;
  totalAmount: number;
  platformFee: number;
  hostEarnings: number;
  status: 'upcoming' | 'completed' | 'cancelled' | 'disputed' | 'in_progress';
  paymentStatus: 'pending' | 'paid' | 'refunded' | 'in_escrow' | 'released';
  createdDate: string;
  location: string;
}

export interface CancellationRequest {
  id: string;
  bookingNumber: string;
  guestName: string;
  guestPhoto: string;
  hostName: string;
  menuTitle: string;
  eventDate: string;
  requestedDate: string;
  reason: string;
  refundType: 'full' | 'partial' | 'store_credit' | 'none';
  refundAmount: number;
  totalAmount: number;
  status: 'pending' | 'approved' | 'rejected';
  daysUntilEvent: number;
}

export interface Dispute {
  id: string;
  disputeNumber: string;
  bookingNumber: string;
  guestName: string;
  guestPhoto: string;
  hostName: string;
  hostPhoto: string;
  menuTitle: string;
  eventDate: string;
  filedDate: string;
  issues: string[];
  description: string;
  evidenceCount: number;
  requestedResolution: string;
  requestedAmount: number;
  totalAmount: number;
  status: 'open' | 'under_review' | 'resolved' | 'escalated';
  priority: 'standard' | 'urgent';
  assignedTo: string | null;
}

export interface Transaction {
  id: string;
  transactionId: string;
  type: 'booking_payment' | 'refund' | 'payout' | 'platform_fee' | 'store_credit';
  bookingNumber: string | null;
  fromUser: string;
  toUser: string;
  amount: number;
  fee: number;
  netAmount: number;
  status: 'completed' | 'pending' | 'failed' | 'processing';
  paymentMethod: string;
  date: string;
}

export interface PayoutRequest {
  id: string;
  hostName: string;
  hostPhoto: string;
  hostEmail: string;
  bankName: string;
  accountNumber: string;
  amount: number;
  requestedDate: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  bookingsIncluded: number;
}

export interface ReviewModeration {
  id: string;
  reviewerName: string;
  reviewerPhoto: string;
  revieweeName: string;
  revieweePhoto: string;
  reviewType: 'guest_to_host' | 'host_to_guest';
  rating: number;
  text: string;
  photos: string[];
  bookingNumber: string;
  submittedDate: string;
  status: 'pending' | 'approved' | 'flagged' | 'removed';
  flagReason: string | null;
}

export interface PhotoModeration {
  id: string;
  uploadedBy: string;
  uploaderPhoto: string;
  type: 'profile' | 'menu' | 'review' | 'document';
  imageUrl: string;
  uploadedDate: string;
  status: 'pending' | 'approved' | 'rejected';
  rejectionReason: string | null;
}

export interface PlatformStats {
  totalHosts: number;
  activeHosts: number;
  pendingApplications: number;
  totalGuests: number;
  activeGuests: number;
  totalBookings: number;
  completedBookings: number;
  cancelledBookings: number;
  disputedBookings: number;
  totalRevenue: number;
  platformFees: number;
  pendingPayouts: number;
  averageRating: number;
}

// Mock Data

export const platformStats: PlatformStats = {
  totalHosts: 156,
  activeHosts: 142,
  pendingApplications: 8,
  totalGuests: 2450,
  activeGuests: 1890,
  totalBookings: 4520,
  completedBookings: 4102,
  cancelledBookings: 312,
  disputedBookings: 28,
  totalRevenue: 45600000,
  platformFees: 6840000,
  pendingPayouts: 1250000,
  averageRating: 4.7
};

export const mockHostApplications: HostApplication[] = [
  {
    id: '1',
    name: 'Nimal Perera',
    email: 'nimal.perera@email.com',
    phone: '+94 77 123 4567',
    photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop',
    cuisine: ['Sri Lankan', 'South Indian'],
    experience: '8 years in restaurant industry',
    location: 'Colombo 6',
    appliedDate: '2025-01-10',
    status: 'pending',
    documents: {
      nationalId: true,
      healthCertificate: true,
      foodHandler: false
    },
    bio: 'Former head chef at Cinnamon Grand, specializing in traditional Sri Lankan cuisine with modern presentation.'
  },
  {
    id: '2',
    name: 'Fatima Hassan',
    email: 'fatima.h@email.com',
    phone: '+94 76 234 5678',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop',
    cuisine: ['Middle Eastern', 'Mediterranean'],
    experience: '5 years home cooking',
    location: 'Colombo 4',
    appliedDate: '2025-01-09',
    status: 'under_review',
    documents: {
      nationalId: true,
      healthCertificate: true,
      foodHandler: true
    },
    bio: 'Passionate home cook bringing authentic Lebanese and Syrian recipes passed down through generations.'
  },
  {
    id: '3',
    name: 'Raj Kumar',
    email: 'raj.kumar@email.com',
    phone: '+94 75 345 6789',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
    cuisine: ['North Indian', 'Mughlai'],
    experience: '12 years experience',
    location: 'Colombo 3',
    appliedDate: '2025-01-08',
    status: 'pending',
    documents: {
      nationalId: true,
      healthCertificate: false,
      foodHandler: false
    },
    bio: 'Trained in Delhi, specializing in tandoori and biryani preparations.'
  },
  {
    id: '4',
    name: 'Lisa Fernando',
    email: 'lisa.f@email.com',
    phone: '+94 71 456 7890',
    photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop',
    cuisine: ['Western', 'French'],
    experience: '6 years in fine dining',
    location: 'Colombo 7',
    appliedDate: '2025-01-07',
    status: 'pending',
    documents: {
      nationalId: true,
      healthCertificate: true,
      foodHandler: true
    },
    bio: 'Culinary arts graduate with experience at Michelin-starred restaurants in London.'
  }
];

export const mockAdminHosts: AdminHost[] = [
  {
    id: '1',
    name: 'Marco Rossi',
    email: 'marco@email.com',
    phone: '+94 77 111 2222',
    photo: 'https://images.unsplash.com/photo-1566554273541-37a9ca77b91f?w=400&h=400&fit=crop',
    cuisine: ['Italian', 'Mediterranean'],
    location: 'Colombo 5',
    joinedDate: '2024-06-15',
    status: 'active',
    rating: 4.9,
    reviewCount: 156,
    totalBookings: 150,
    totalEarnings: 2450000,
    documentsValid: true,
    healthCertExpiry: '2025-06-30'
  },
  {
    id: '2',
    name: 'Priya Sharma',
    email: 'priya@email.com',
    phone: '+94 76 222 3333',
    photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop',
    cuisine: ['Indian', 'Fusion'],
    location: 'Colombo 3',
    joinedDate: '2024-05-20',
    status: 'active',
    rating: 4.8,
    reviewCount: 124,
    totalBookings: 120,
    totalEarnings: 1980000,
    documentsValid: true,
    healthCertExpiry: '2025-08-15'
  },
  {
    id: '3',
    name: 'Chen Wei',
    email: 'chen.wei@email.com',
    phone: '+94 75 333 4444',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    cuisine: ['Chinese', 'Japanese'],
    location: 'Colombo 7',
    joinedDate: '2024-07-10',
    status: 'suspended',
    rating: 4.7,
    reviewCount: 98,
    totalBookings: 95,
    totalEarnings: 1650000,
    documentsValid: false,
    healthCertExpiry: '2025-01-05'
  },
  {
    id: '4',
    name: 'Samantha De Silva',
    email: 'samantha@email.com',
    phone: '+94 71 444 5555',
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    cuisine: ['Sri Lankan', 'Fusion'],
    location: 'Colombo 4',
    joinedDate: '2024-04-01',
    status: 'active',
    rating: 4.9,
    reviewCount: 203,
    totalBookings: 200,
    totalEarnings: 3200000,
    documentsValid: true,
    healthCertExpiry: '2025-12-20'
  }
];

export const mockAdminGuests: AdminGuest[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    phone: '+94 77 555 6666',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    joinedDate: '2024-08-10',
    status: 'active',
    totalBookings: 12,
    totalSpent: 168000,
    reviewsGiven: 10,
    disputeCount: 0,
    walletBalance: 5000
  },
  {
    id: '2',
    name: 'David Chen',
    email: 'david.c@email.com',
    phone: '+94 76 666 7777',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    joinedDate: '2024-07-15',
    status: 'active',
    totalBookings: 8,
    totalSpent: 124000,
    reviewsGiven: 7,
    disputeCount: 1,
    walletBalance: 0
  },
  {
    id: '3',
    name: 'Emma Williams',
    email: 'emma.w@email.com',
    phone: '+94 75 777 8888',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    joinedDate: '2024-09-01',
    status: 'active',
    totalBookings: 5,
    totalSpent: 87500,
    reviewsGiven: 5,
    disputeCount: 0,
    walletBalance: 12500
  },
  {
    id: '4',
    name: 'Michael Brown',
    email: 'michael.b@email.com',
    phone: '+94 71 888 9999',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    joinedDate: '2024-06-20',
    status: 'suspended',
    totalBookings: 3,
    totalSpent: 42000,
    reviewsGiven: 1,
    disputeCount: 2,
    walletBalance: 0
  }
];

export const mockAdminBookings: AdminBooking[] = [
  {
    id: '1',
    bookingNumber: 'KK-2025-0001',
    guestName: 'Sarah Johnson',
    guestPhoto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    hostName: 'Marco Rossi',
    hostPhoto: 'https://images.unsplash.com/photo-1566554273541-37a9ca77b91f?w=100&h=100&fit=crop',
    menuTitle: 'Romantic Tuscan Dinner',
    eventDate: '2025-01-20',
    eventTime: '19:00',
    guests: 4,
    totalAmount: 16100,
    platformFee: 2415,
    hostEarnings: 13685,
    status: 'upcoming',
    paymentStatus: 'in_escrow',
    createdDate: '2025-01-10',
    location: 'Colombo 5'
  },
  {
    id: '2',
    bookingNumber: 'KK-2025-0002',
    guestName: 'David Chen',
    guestPhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    hostName: 'Priya Sharma',
    hostPhoto: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop',
    menuTitle: 'Royal Indian Thali',
    eventDate: '2025-01-15',
    eventTime: '20:00',
    guests: 6,
    totalAmount: 19320,
    platformFee: 2898,
    hostEarnings: 16422,
    status: 'completed',
    paymentStatus: 'released',
    createdDate: '2025-01-05',
    location: 'Colombo 3'
  },
  {
    id: '3',
    bookingNumber: 'KK-2025-0003',
    guestName: 'Emma Williams',
    guestPhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    hostName: 'Samantha De Silva',
    hostPhoto: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    menuTitle: 'Traditional Sri Lankan Spread',
    eventDate: '2025-01-18',
    eventTime: '18:30',
    guests: 8,
    totalAmount: 23000,
    platformFee: 3450,
    hostEarnings: 19550,
    status: 'in_progress',
    paymentStatus: 'in_escrow',
    createdDate: '2025-01-08',
    location: 'Colombo 4'
  },
  {
    id: '4',
    bookingNumber: 'KK-2025-0004',
    guestName: 'Michael Brown',
    guestPhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    hostName: 'Chen Wei',
    hostPhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    menuTitle: 'Dim Sum Experience',
    eventDate: '2025-01-12',
    eventTime: '12:00',
    guests: 4,
    totalAmount: 14000,
    platformFee: 2100,
    hostEarnings: 11900,
    status: 'disputed',
    paymentStatus: 'in_escrow',
    createdDate: '2025-01-02',
    location: 'Colombo 7'
  }
];

export const mockCancellations: CancellationRequest[] = [
  {
    id: '1',
    bookingNumber: 'KK-2025-0010',
    guestName: 'Anna Thompson',
    guestPhoto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    hostName: 'Marco Rossi',
    menuTitle: 'Sicilian Seafood Feast',
    eventDate: '2025-01-25',
    requestedDate: '2025-01-12',
    reason: 'Family emergency',
    refundType: 'full',
    refundAmount: 24150,
    totalAmount: 24150,
    status: 'pending',
    daysUntilEvent: 13
  },
  {
    id: '2',
    bookingNumber: 'KK-2025-0011',
    guestName: 'James Wilson',
    guestPhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    hostName: 'Priya Sharma',
    menuTitle: 'Royal Indian Thali',
    eventDate: '2025-01-14',
    requestedDate: '2025-01-13',
    reason: 'Schedule conflict',
    refundType: 'partial',
    refundAmount: 11200,
    totalAmount: 22400,
    status: 'pending',
    daysUntilEvent: 1
  },
  {
    id: '3',
    bookingNumber: 'KK-2025-0012',
    guestName: 'Sophie Lee',
    guestPhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    hostName: 'Samantha De Silva',
    menuTitle: 'Traditional Sri Lankan Spread',
    eventDate: '2025-01-30',
    requestedDate: '2025-01-11',
    reason: 'Change of plans',
    refundType: 'store_credit',
    refundAmount: 17500,
    totalAmount: 17500,
    status: 'approved',
    daysUntilEvent: 19
  }
];

export const mockDisputes: Dispute[] = [
  {
    id: '1',
    disputeNumber: 'DISP-2025-001',
    bookingNumber: 'KK-2025-0004',
    guestName: 'Michael Brown',
    guestPhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    hostName: 'Chen Wei',
    hostPhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    menuTitle: 'Dim Sum Experience',
    eventDate: '2025-01-12',
    filedDate: '2025-01-12',
    issues: ['Food quality concerns', 'Chef arrived late'],
    description: 'The chef arrived 45 minutes late and some dishes were undercooked. The dim sum wrappers were tough and the filling was cold.',
    evidenceCount: 4,
    requestedResolution: 'Full refund',
    requestedAmount: 14000,
    totalAmount: 14000,
    status: 'open',
    priority: 'standard',
    assignedTo: null
  },
  {
    id: '2',
    disputeNumber: 'DISP-2025-002',
    bookingNumber: 'KK-2025-0008',
    guestName: 'Rachel Green',
    guestPhoto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    hostName: 'Marco Rossi',
    hostPhoto: 'https://images.unsplash.com/photo-1566554273541-37a9ca77b91f?w=100&h=100&fit=crop',
    menuTitle: 'Romantic Tuscan Dinner',
    eventDate: '2025-01-10',
    filedDate: '2025-01-11',
    issues: ['Kitchen left messy'],
    description: 'The chef did not clean up properly after the event. There was oil splatter on the walls and the counters were not wiped down.',
    evidenceCount: 6,
    requestedResolution: 'Partial refund',
    requestedAmount: 5000,
    totalAmount: 16100,
    status: 'under_review',
    priority: 'standard',
    assignedTo: 'Admin Sarah'
  },
  {
    id: '3',
    disputeNumber: 'DISP-2025-003',
    bookingNumber: 'KK-2025-0009',
    guestName: 'Tom Harris',
    guestPhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    hostName: 'Priya Sharma',
    hostPhoto: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop',
    menuTitle: 'Royal Indian Thali',
    eventDate: '2025-01-08',
    filedDate: '2025-01-08',
    issues: ['Food safety concerns', 'Incomplete service'],
    description: 'Two guests got food poisoning after the meal. One of the curries tasted off. Also, dessert was never served.',
    evidenceCount: 8,
    requestedResolution: 'Full refund',
    requestedAmount: 22400,
    totalAmount: 22400,
    status: 'escalated',
    priority: 'urgent',
    assignedTo: 'Admin Manager'
  }
];

export const mockTransactions: Transaction[] = [
  {
    id: '1',
    transactionId: 'TXN-2025-00001',
    type: 'booking_payment',
    bookingNumber: 'KK-2025-0001',
    fromUser: 'Sarah Johnson',
    toUser: 'Platform (Escrow)',
    amount: 16100,
    fee: 0,
    netAmount: 16100,
    status: 'completed',
    paymentMethod: 'Visa ****4242',
    date: '2025-01-10'
  },
  {
    id: '2',
    transactionId: 'TXN-2025-00002',
    type: 'payout',
    bookingNumber: 'KK-2025-0002',
    fromUser: 'Platform',
    toUser: 'Priya Sharma',
    amount: 16422,
    fee: 0,
    netAmount: 16422,
    status: 'completed',
    paymentMethod: 'Bank Transfer',
    date: '2025-01-16'
  },
  {
    id: '3',
    transactionId: 'TXN-2025-00003',
    type: 'platform_fee',
    bookingNumber: 'KK-2025-0002',
    fromUser: 'Booking KK-2025-0002',
    toUser: 'Platform Revenue',
    amount: 2898,
    fee: 0,
    netAmount: 2898,
    status: 'completed',
    paymentMethod: 'Internal',
    date: '2025-01-16'
  },
  {
    id: '4',
    transactionId: 'TXN-2025-00004',
    type: 'refund',
    bookingNumber: 'KK-2025-0012',
    fromUser: 'Platform (Escrow)',
    toUser: 'Sophie Lee (Wallet)',
    amount: 17500,
    fee: 0,
    netAmount: 17500,
    status: 'completed',
    paymentMethod: 'Store Credit',
    date: '2025-01-11'
  },
  {
    id: '5',
    transactionId: 'TXN-2025-00005',
    type: 'booking_payment',
    bookingNumber: 'KK-2025-0003',
    fromUser: 'Emma Williams',
    toUser: 'Platform (Escrow)',
    amount: 23000,
    fee: 0,
    netAmount: 23000,
    status: 'completed',
    paymentMethod: 'PayHere',
    date: '2025-01-08'
  }
];

export const mockPayoutRequests: PayoutRequest[] = [
  {
    id: '1',
    hostName: 'Marco Rossi',
    hostPhoto: 'https://images.unsplash.com/photo-1566554273541-37a9ca77b91f?w=100&h=100&fit=crop',
    hostEmail: 'marco@email.com',
    bankName: 'Commercial Bank',
    accountNumber: '****1234',
    amount: 158250,
    requestedDate: '2025-01-12',
    status: 'pending',
    bookingsIncluded: 8
  },
  {
    id: '2',
    hostName: 'Samantha De Silva',
    hostPhoto: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    hostEmail: 'samantha@email.com',
    bankName: 'Sampath Bank',
    accountNumber: '****5678',
    amount: 245000,
    requestedDate: '2025-01-11',
    status: 'processing',
    bookingsIncluded: 12
  },
  {
    id: '3',
    hostName: 'Priya Sharma',
    hostPhoto: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop',
    hostEmail: 'priya@email.com',
    bankName: 'HNB',
    accountNumber: '****9012',
    amount: 98500,
    requestedDate: '2025-01-10',
    status: 'completed',
    bookingsIncluded: 5
  }
];

export const mockReviewModeration: ReviewModeration[] = [
  {
    id: '1',
    reviewerName: 'Sarah Johnson',
    reviewerPhoto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    revieweeName: 'Marco Rossi',
    revieweePhoto: 'https://images.unsplash.com/photo-1566554273541-37a9ca77b91f?w=100&h=100&fit=crop',
    reviewType: 'guest_to_host',
    rating: 5,
    text: 'Absolutely amazing experience! Marco is a true artist in the kitchen.',
    photos: ['https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&h=200&fit=crop'],
    bookingNumber: 'KK-2025-0001',
    submittedDate: '2025-01-11',
    status: 'approved',
    flagReason: null
  },
  {
    id: '2',
    reviewerName: 'Michael Brown',
    reviewerPhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    revieweeName: 'Chen Wei',
    revieweePhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    reviewType: 'guest_to_host',
    rating: 1,
    text: 'Terrible experience. Food was awful and the chef was rude. Complete waste of money. DO NOT BOOK!',
    photos: [],
    bookingNumber: 'KK-2025-0004',
    submittedDate: '2025-01-12',
    status: 'flagged',
    flagReason: 'Potentially defamatory content'
  },
  {
    id: '3',
    reviewerName: 'Chen Wei',
    reviewerPhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    revieweeName: 'Michael Brown',
    revieweePhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    reviewType: 'host_to_guest',
    rating: 2,
    text: 'Guest was disrespectful and complained about everything. Would not host again.',
    photos: [],
    bookingNumber: 'KK-2025-0004',
    submittedDate: '2025-01-12',
    status: 'pending',
    flagReason: null
  }
];

export const mockPhotoModeration: PhotoModeration[] = [
  {
    id: '1',
    uploadedBy: 'Marco Rossi',
    uploaderPhoto: 'https://images.unsplash.com/photo-1566554273541-37a9ca77b91f?w=100&h=100&fit=crop',
    type: 'menu',
    imageUrl: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop',
    uploadedDate: '2025-01-10',
    status: 'approved',
    rejectionReason: null
  },
  {
    id: '2',
    uploadedBy: 'New Applicant',
    uploaderPhoto: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    type: 'profile',
    imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
    uploadedDate: '2025-01-12',
    status: 'pending',
    rejectionReason: null
  },
  {
    id: '3',
    uploadedBy: 'Sarah Johnson',
    uploaderPhoto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    type: 'review',
    imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop',
    uploadedDate: '2025-01-11',
    status: 'approved',
    rejectionReason: null
  },
  {
    id: '4',
    uploadedBy: 'Unknown User',
    uploaderPhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    type: 'menu',
    imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop',
    uploadedDate: '2025-01-12',
    status: 'rejected',
    rejectionReason: 'Stock photo detected - must use original images'
  }
];

export const revenueData = {
  monthly: [
    { month: 'Jul', revenue: 3200000, bookings: 280, fees: 480000 },
    { month: 'Aug', revenue: 3800000, bookings: 320, fees: 570000 },
    { month: 'Sep', revenue: 4100000, bookings: 350, fees: 615000 },
    { month: 'Oct', revenue: 4500000, bookings: 385, fees: 675000 },
    { month: 'Nov', revenue: 4200000, bookings: 360, fees: 630000 },
    { month: 'Dec', revenue: 5200000, bookings: 445, fees: 780000 },
    { month: 'Jan', revenue: 4800000, bookings: 410, fees: 720000 }
  ],
  topHosts: [
    { name: 'Samantha De Silva', earnings: 3200000, bookings: 200 },
    { name: 'Marco Rossi', earnings: 2450000, bookings: 150 },
    { name: 'Priya Sharma', earnings: 1980000, bookings: 120 },
    { name: 'Chen Wei', earnings: 1650000, bookings: 95 }
  ],
  topCuisines: [
    { cuisine: 'Sri Lankan', bookings: 1250, percentage: 28 },
    { cuisine: 'Italian', bookings: 890, percentage: 20 },
    { cuisine: 'Indian', bookings: 780, percentage: 17 },
    { cuisine: 'Chinese', bookings: 560, percentage: 12 },
    { cuisine: 'Other', bookings: 1040, percentage: 23 }
  ]
};
