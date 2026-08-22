const express = require('express');
const router = express.Router();
const db = require('../models/db');
const aiProvider = require('../providers/ai/ai.provider');
const rescueService = require('../services/rescue.service');
const { authenticate, requireAuth, requireRole } = require('../middleware/auth.middleware');

router.use(authenticate);

// --------------------------------------------------------------------------
// 1. Auth Endpoints
// --------------------------------------------------------------------------
router.post('/auth/signup', (req, res) => {
  const { fullName, email, password, role, phone } = req.body;
  if (!email || !password || !fullName) {
    return res.status(400).json({ success: false, error: 'Missing required fields: fullName, email, password' });
  }

  const existing = db.findOne('users', u => u.email === email);
  if (existing) {
    return res.status(400).json({ success: false, error: 'Email address already registered' });
  }

  const newUser = db.insert('users', {
    fullName,
    email,
    passwordHash: password,
    phone: phone || '',
    role: role || 'USER',
    profilePhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    preferences: { diet: 'veg', travelStyle: 'comfort' }
  });

  res.json({
    success: true,
    token: newUser.id,
    user: { id: newUser.id, fullName: newUser.fullName, email: newUser.email, role: newUser.role }
  });
});

router.post('/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = db.findOne('users', u => u.email === email && u.passwordHash === password);
  if (!user) {
    return res.status(401).json({ success: false, error: 'Invalid email or password' });
  }
  res.json({
    success: true,
    token: user.id,
    user: { id: user.id, fullName: user.fullName, email: user.email, role: user.role, profilePhoto: user.profilePhoto }
  });
});

// --------------------------------------------------------------------------
// 2. On-Train Food Delivery / E-Catering Endpoints
// --------------------------------------------------------------------------
router.get('/food/menu', (req, res) => {
  const items = db.find('foodItems');
  res.json({ success: true, count: items.length, data: items });
});

router.post('/food/order', (req, res) => {
  const { pnr, trainNumber, coachSeat, deliveryStation, items, totalAmountINR, passengerName, phone } = req.body;
  if (!pnr || !deliveryStation || !items) {
    return res.status(400).json({ success: false, error: 'PNR number, delivery station, and items are required.' });
  }

  const orderId = 'ORD-RAIL-' + Math.floor(100000 + Math.random() * 900000);
  const deliveryOTP = Math.floor(1000 + Math.random() * 9000).toString();

  const foodOrderObj = {
    orderId,
    pnr,
    trainNumber: trainNumber || '12952',
    coachSeat: coachSeat || 'Coach B4 / Seat 32',
    deliveryStation,
    items,
    totalAmountINR: totalAmountINR || 350,
    passengerName: passengerName || 'Passanger',
    phone: phone || '+919876543210',
    deliveryOTP,
    status: 'CONFIRMED_PREPARING',
    estimatedDeliveryTime: 'Upon train arrival at ' + deliveryStation,
    createdAt: new Date().toISOString()
  };

  db.insert('foodOrders', foodOrderObj);

  // Record in main bookings table
  db.insert('bookings', {
    userId: req.user ? req.user.id : 'usr-1',
    category: 'FOOD_DELIVERY',
    referenceId: orderId,
    title: `On-Train Food Delivery at ${deliveryStation} (PNR: ${pnr})`,
    totalAmountINR: totalAmountINR || 350,
    status: 'CONFIRMED',
    bookingDate: new Date().toISOString(),
    foodOrderObj
  });

  res.json({
    success: true,
    message: `🍔 Food Order Placed! Delivery at ${deliveryStation} Station. Delivery OTP: ${deliveryOTP}`,
    order: foodOrderObj
  });
});

// --------------------------------------------------------------------------
// 3. Hotel Discovery & Railway Endpoints
// --------------------------------------------------------------------------
router.get('/hotels/states', (req, res) => {
  const states = db.find('states');
  res.json({ success: true, data: states });
});

router.get('/hotels', (req, res) => {
  const { state, district } = req.query;
  let hotels = db.find('hotels');

  if (state && state !== 'ALL') {
    hotels = hotels.filter(h => h.state.toLowerCase() === state.toLowerCase());
  }
  if (district && district !== 'ALL') {
    hotels = hotels.filter(h => h.district.toLowerCase() === district.toLowerCase());
  }

  res.json({ success: true, count: hotels.length, data: hotels });
});

router.get('/trains/stations', (req, res) => {
  const stations = db.find('stations');
  res.json({ success: true, data: stations });
});

router.get('/trains/search', (req, res) => {
  const { from, to } = req.query;
  let trains = db.find('trains');

  if (from) {
    trains = trains.filter(t => t.sourceCode.toLowerCase() === from.toLowerCase() || t.sourceName.toLowerCase().includes(from.toLowerCase()));
  }
  if (to) {
    trains = trains.filter(t => t.destCode.toLowerCase() === to.toLowerCase() || t.destName.toLowerCase().includes(to.toLowerCase()));
  }

  res.json({ success: true, count: trains.length, data: trains });
});

router.get('/trains/pnr-status', (req, res) => {
  const { pnr } = req.query;
  if (!pnr) {
    return res.status(400).json({ success: false, error: 'Please enter a 10-digit PNR number' });
  }

  const pnrObj = db.findOne('pnrRecords', p => p.pnr === pnr) || {
    pnr: pnr,
    trainNumber: '12952',
    trainName: 'Mumbai Rajdhani Express',
    doj: new Date().toISOString().split('T')[0],
    from: 'NDLS (New Delhi Railway Station)',
    to: 'MMCT (Mumbai Central Railway Station)',
    class: '3A',
    bookingStatus: 'GNWL/WL-38',
    currentStatus: 'RAC-14',
    confirmProbability: '95% High Chance of Confirmation',
    passengers: [{ name: 'Traveler Passenger 1', status: 'RAC 14' }]
  };

  res.json({ success: true, data: pnrObj });
});

router.post('/trains/book', (req, res) => {
  const { trainNumber, trainName, classCode, fareINR, passengerName } = req.body;
  const generatedPNR = Math.floor(1000000000 + Math.random() * 9000000000).toString();
  const ticketObj = {
    pnr: generatedPNR,
    trainNumber,
    trainName: trainName || 'Express Train',
    classCode: classCode || '3A',
    fareINR: fareINR || 1200,
    passengerName,
    status: 'CNF / B4 / 32 / Lower Berth',
    bookingDate: new Date().toISOString()
  };

  db.insert('bookings', {
    userId: req.user ? req.user.id : 'usr-1',
    category: 'TRAIN_TICKET',
    referenceId: `PNR-${generatedPNR}`,
    title: `${trainName} (${trainNumber}) Ticket`,
    totalAmountINR: fareINR || 1200,
    status: 'CONFIRMED',
    bookingDate: new Date().toISOString(),
    ticketObj
  });

  res.json({ success: true, pnr: generatedPNR, ticket: ticketObj });
});

module.exports = router;
