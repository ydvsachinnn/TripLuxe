module.exports = {
  users: [
    {
      id: 'usr-1',
      fullName: 'Demo Traveler',
      email: 'user@tripluxe.com',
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
      email: 'admin@tripluxe.com',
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
    },
    {
      id: 'food-4',
      name: 'South Indian Dosa & Idli Combo',
      category: 'South Indian',
      diet: 'VEG',
      priceINR: 140,
      rating: 4.78,
      prepTime: '15 mins',
      description: 'Crispy Butter Masala Dosa, 2 Steamed Idlis, Medu Vada served with Hot Sambar & Coconut Chutney.',
      image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80',
      isPopular: true
    },
    {
      id: 'food-5',
      name: 'Hyderabadi Dum Chicken Biryani',
      category: 'Biryani Special',
      diet: 'NON_VEG',
      priceINR: 240,
      rating: 4.95,
      prepTime: '25 mins',
      description: 'Aromatic Long Grain Dum Biryani packed in sealed hot handi with Mirchi Ka Salan & Mirchi Raita.',
      image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
      isPopular: true
    },
    {
      id: 'food-6',
      name: 'Punjabi Chole Bhature Combo',
      category: 'Snacks',
      diet: 'VEG',
      priceINR: 120,
      rating: 4.8,
      prepTime: '15 mins',
      description: '2 Fluffy Fried Bhaturas served with Spicy Amritsari Chole, Fried Green Chilli & Onions.',
      image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80',
      isPopular: false
    }
  ],

  // ALL 28 STATES & 8 UNION TERRITORIES OF INDIA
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
