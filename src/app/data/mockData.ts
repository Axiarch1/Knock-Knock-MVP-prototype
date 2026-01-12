// Mock data for Knock Knock - Home Cook Marketplace

export interface Host {
  id: string;
  name: string;
  photo: string;
  rating: number;
  reviewCount: number;
  cuisine: string[];
  experience: string;
  location: string;
  distance: number;
  bio: string;
  languages: string[];
  responseRate: number;
  bookingCount: number;
  verified: boolean;
}

export interface Menu {
  id: string;
  hostId: string;
  title: string;
  description: string;
  pricePerPerson: number;
  courses: number;
  image: string;
  coursesDetail: {
    name: string;
    description: string;
  }[];
  dietary: string[];
  minGuests: number;
  maxGuests: number;
}

export interface Review {
  id: string;
  hostId: string;
  guestName: string;
  guestPhoto: string;
  rating: number;
  date: string;
  text: string;
  photos: string[];
}

export interface Booking {
  id: string;
  bookingNumber: string;
  menuId: string;
  hostId: string;
  guestName: string;
  guestPhoto: string;
  eventDate: string;
  eventTime: string;
  guests: number;
  totalAmount: number;
  status: 'upcoming' | 'completed' | 'cancelled' | 'disputed';
  location: string;
  specialRequests: string;
  createdDate: string;
}

export const cuisineTypes = [
  'All',
  'Italian',
  'Sri Lankan',
  'Chinese',
  'Indian',
  'Japanese',
  'Western',
  'Fusion',
  'French',
  'Mediterranean'
];

export const mockHosts: Host[] = [
  {
    id: '1',
    name: 'Marco Rossi',
    photo: 'https://images.unsplash.com/photo-1566554273541-37a9ca77b91f?w=400&h=400&fit=crop',
    rating: 4.9,
    reviewCount: 156,
    cuisine: ['Italian', 'Mediterranean'],
    experience: '5 years experience',
    location: 'Colombo 5',
    distance: 3.2,
    bio: 'Born and raised in Naples, Italy, I bring authentic Italian flavors to your table. My passion for cooking started in my grandmother\'s kitchen, where I learned the art of making fresh pasta and traditional sauces. I specialize in regional Italian cuisine with a modern twist.',
    languages: ['English', 'Italian', 'Sinhala'],
    responseRate: 98,
    bookingCount: 150,
    verified: true
  },
  {
    id: '2',
    name: 'Priya Sharma',
    photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop',
    rating: 4.8,
    reviewCount: 124,
    cuisine: ['Indian', 'Fusion'],
    experience: '7 years experience',
    location: 'Colombo 3',
    distance: 2.5,
    bio: 'I\'m a professional chef trained in Mumbai and London. My cooking combines traditional Indian spices with contemporary techniques. I love creating fusion dishes that surprise and delight my guests.',
    languages: ['English', 'Hindi', 'Sinhala'],
    responseRate: 95,
    bookingCount: 120,
    verified: true
  },
  {
    id: '3',
    name: 'Chen Wei',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    rating: 4.7,
    reviewCount: 98,
    cuisine: ['Chinese', 'Japanese'],
    experience: '6 years experience',
    location: 'Colombo 7',
    distance: 4.1,
    bio: 'Specializing in authentic Sichuan and Cantonese cuisine, I bring the bold flavors of China to your dining table. I also offer Japanese-style cooking for those who enjoy diverse Asian cuisines.',
    languages: ['English', 'Mandarin'],
    responseRate: 92,
    bookingCount: 95,
    verified: true
  },
  {
    id: '4',
    name: 'Samantha De Silva',
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    rating: 4.9,
    reviewCount: 203,
    cuisine: ['Sri Lankan', 'Fusion'],
    experience: '10 years experience',
    location: 'Colombo 4',
    distance: 1.8,
    bio: 'As a Sri Lankan native, I specialize in traditional rice and curry, hoppers, and kottu. I also love experimenting with fusion dishes that blend local flavors with international techniques.',
    languages: ['English', 'Sinhala', 'Tamil'],
    responseRate: 99,
    bookingCount: 200,
    verified: true
  }
];

export const mockMenus: Menu[] = [
  {
    id: '1',
    hostId: '1',
    title: 'Romantic Tuscan Dinner',
    description: 'A journey through authentic Italian flavors with handmade pasta and traditional desserts',
    pricePerPerson: 3500,
    courses: 4,
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&h=600&fit=crop',
    coursesDetail: [
      {
        name: 'Antipasto',
        description: 'Bruschetta with Tomato & Basil'
      },
      {
        name: 'Primi',
        description: 'Handmade Pappardelle with Ragu'
      },
      {
        name: 'Secondi',
        description: 'Bistecca alla Fiorentina'
      },
      {
        name: 'Dolce',
        description: 'Tiramisu with Espresso'
      }
    ],
    dietary: ['Vegetarian option', 'Gluten-free available'],
    minGuests: 2,
    maxGuests: 8
  },
  {
    id: '2',
    hostId: '1',
    title: 'Sicilian Seafood Feast',
    description: 'Fresh seafood prepared with Mediterranean herbs and citrus',
    pricePerPerson: 4200,
    courses: 4,
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&h=600&fit=crop',
    coursesDetail: [
      {
        name: 'Antipasto',
        description: 'Marinated Octopus with Lemon'
      },
      {
        name: 'Primi',
        description: 'Spaghetti alle Vongole'
      },
      {
        name: 'Secondi',
        description: 'Grilled Sea Bass with Capers'
      },
      {
        name: 'Dolce',
        description: 'Cannoli Siciliani'
      }
    ],
    dietary: ['Pescatarian'],
    minGuests: 2,
    maxGuests: 6
  },
  {
    id: '3',
    hostId: '2',
    title: 'Royal Indian Thali',
    description: 'An elaborate feast showcasing the diversity of Indian cuisine',
    pricePerPerson: 2800,
    courses: 5,
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&h=600&fit=crop',
    coursesDetail: [
      {
        name: 'Starters',
        description: 'Samosas & Pakoras'
      },
      {
        name: 'Main Course 1',
        description: 'Butter Chicken with Naan'
      },
      {
        name: 'Main Course 2',
        description: 'Paneer Tikka Masala'
      },
      {
        name: 'Main Course 3',
        description: 'Biryani with Raita'
      },
      {
        name: 'Dessert',
        description: 'Gulab Jamun'
      }
    ],
    dietary: ['Vegetarian option', 'Halal', 'Vegan option'],
    minGuests: 4,
    maxGuests: 12
  },
  {
    id: '4',
    hostId: '4',
    title: 'Traditional Sri Lankan Spread',
    description: 'Authentic rice and curry with sambols and papadams',
    pricePerPerson: 2500,
    courses: 4,
    image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800&h=600&fit=crop',
    coursesDetail: [
      {
        name: 'Rice',
        description: 'Steamed Basmati Rice'
      },
      {
        name: 'Curries',
        description: 'Fish Curry, Dhal, & Potato Curry'
      },
      {
        name: 'Sides',
        description: 'Pol Sambol, Papadams, & Pickles'
      },
      {
        name: 'Dessert',
        description: 'Wattalappam (Coconut Custard)'
      }
    ],
    dietary: ['Halal option', 'Vegetarian option'],
    minGuests: 2,
    maxGuests: 10
  }
];

export const mockReviews: Review[] = [
  {
    id: '1',
    hostId: '1',
    guestName: 'Sarah Johnson',
    guestPhoto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    rating: 5,
    date: '2025-01-05',
    text: 'Marco is an incredible chef! The pasta was handmade right in front of us and the flavors were absolutely authentic. Best Italian meal I\'ve had outside of Italy. Highly recommend!',
    photos: []
  },
  {
    id: '2',
    hostId: '1',
    guestName: 'David Chen',
    guestPhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    rating: 5,
    date: '2024-12-28',
    text: 'Amazing experience for our anniversary. Marco was professional, friendly, and the food was outstanding. The tiramisu was the best I\'ve ever tasted!',
    photos: []
  },
  {
    id: '3',
    hostId: '2',
    guestName: 'Emma Williams',
    guestPhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    rating: 4.5,
    date: '2025-01-03',
    text: 'Priya\'s fusion dishes were creative and delicious. The blend of Indian spices with modern techniques was impressive. Would definitely book again!',
    photos: []
  }
];

export const mockBookings: Booking[] = [
  {
    id: '1',
    bookingNumber: 'BK001',
    menuId: '1',
    hostId: '1',
    guestName: 'Sarah Johnson',
    guestPhoto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    eventDate: '2025-02-15',
    eventTime: '19:00',
    guests: 4,
    totalAmount: 14000,
    status: 'upcoming',
    location: 'Colombo 5',
    specialRequests: 'Vegetarian option for one guest',
    createdDate: '2025-01-05'
  },
  {
    id: '2',
    bookingNumber: 'BK002',
    menuId: '2',
    hostId: '1',
    guestName: 'David Chen',
    guestPhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    eventDate: '2025-01-20',
    eventTime: '20:00',
    guests: 6,
    totalAmount: 25200,
    status: 'completed',
    location: 'Colombo 5',
    specialRequests: 'None',
    createdDate: '2024-12-28'
  },
  {
    id: '3',
    bookingNumber: 'BK003',
    menuId: '3',
    hostId: '2',
    guestName: 'Emma Williams',
    guestPhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    eventDate: '2025-01-10',
    eventTime: '18:30',
    guests: 8,
    totalAmount: 22400,
    status: 'upcoming',
    location: 'Colombo 3',
    specialRequests: 'Vegan option for two guests',
    createdDate: '2025-01-03'
  }
];