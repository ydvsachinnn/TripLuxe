module.exports = {
  users: [
    {
      id: 'usr-1',
      fullName: 'Demo Traveler',
      email: 'user@railease.com',
      passwordHash: 'password123',
      phone: '+919876543210',
      role: 'USER',
      profilePhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      preferences: { diet: 'veg', travelStyle: 'comfort' },
      createdAt: new Date().toISOString()
    },
    {
      id: 'usr-admin',
      fullName: 'System Administrator',
      email: 'admin@railease.com',
      passwordHash: 'admin123',
      phone: '+919999999999',
      role: 'ADMIN',
      profilePhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      createdAt: new Date().toISOString()
    }
  ],

  // IRCTC On-Train E-Catering Food Items
  foodItems: [
    {
      id: 'food-1',
      name: 'Deluxe Royal Veg Thali',
      category: 'North Indian',
      diet: 'VEG',
      priceINR: 180,
      rating: 4.9,
      prepTime: '20 mins',
      description: 'Paneer Butter Masala, Dal Tadka, Jeera Rice, 3 Butter Phulkas, Pickle, Salad & Gulab Jamun.',
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80',
      isPopular: true
    },
    {
      id: 'food-2',
      name: 'Special Non-Veg Chicken Thali',
      category: 'North Indian',
      diet: 'NON_VEG',
      priceINR: 220,
      rating: 4.85,
      prepTime: '25 mins',
      description: 'Homestyle Chicken Curry, Dal Makhani, Steamed Basmati Rice, 3 Tandoori Roti & Sweet Dish.',
      image: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=600&q=80',
      isPopular: true
    },
    {
      id: 'food-3',
      name: 'Jain Shuddh Satvik Thali',
      category: 'Jain Special',
      diet: 'JAIN',
      priceINR: 190,
      rating: 4.92,
      prepTime: '20 mins',
      description: 'No Onion No Garlic Shuddh Satvik Paneer Curry, Yellow Dal, Phulkas, Rice & Curd.',
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80',
      isPopular: false
    }
  ],

  states: [
    {
      name: 'Uttar Pradesh',
      districts: ['Agra', 'Varanasi', 'Lucknow', 'Kanpur Nagar', 'Prayagraj (Allahabad)', 'Ayodhya', 'Mathura', 'Gorakhpur']
    }
  ],

  hotels: [],
  stations: [
    { code: 'NDLS', name: 'New Delhi Railway Station', city: 'Delhi', state: 'Delhi' },
    { code: 'MMCT', name: 'Mumbai Central Railway Station', city: 'Mumbai', state: 'Maharashtra' }
  ],
  trains: [],
  pnrRecords: [],
  destinations: [],
  buses: [],
  cabs: [],
  vehicles: [],
  bookings: [],
  foodOrders: [],
  payments: [],
  verifications: [],
  reviews: []
};
