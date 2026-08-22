/* ==========================================================================
   WanderLuxe - API Client Gateway
   ========================================================================== */

const API_BASE = '/api';

class APIClient {
  static getToken() {
    return localStorage.getItem('wanderluxe_token') || '';
  }

  static setToken(token) {
    if (token) localStorage.setItem('wanderluxe_token', token);
    else localStorage.removeItem('wanderluxe_token');
  }

  static async request(endpoint, options = {}) {
    const token = this.getToken();
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers
    };
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const res = await fetch(`${API_BASE}${endpoint}`, {
        ...options,
        headers
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Network request failed');
      }
      return data;
    } catch (err) {
      console.error(`API Error on [${endpoint}]:`, err.message);
      throw err;
    }
  }

  // Auth APIs
  static login(email, password) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
  }

  static signup(userData) {
    return this.request('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(userData)
    });
  }

  static getProfile() {
    return this.request('/auth/profile');
  }

  // Destination APIs
  static getDestinations(query = '') {
    return this.request(`/destinations${query ? '?q=' + encodeURIComponent(query) : ''}`);
  }

  static getDestinationDetail(id) {
    return this.request(`/destinations/${id}`);
  }

  // AI Planner & Rescue APIs
  static generateTripPlan(params) {
    return this.request('/trips/plan', {
      method: 'POST',
      body: JSON.stringify(params)
    });
  }

  static getSmartRescueAlternatives(params) {
    return this.request('/rescue/alternatives', {
      method: 'POST',
      body: JSON.stringify(params)
    });
  }

  static sendAIChatMessage(message) {
    return this.request('/ai/assistant', {
      method: 'POST',
      body: JSON.stringify({ message })
    });
  }

  // Transport & Hotel APIs
  static getTrains() { return this.request('/trains'); }
  static getBuses() { return this.request('/buses'); }
  static getCabs() { return this.request('/cabs'); }
  static getVehicles(type = '') { return this.request(`/vehicles${type ? '?type=' + type : ''}`); }
  static getHotels() { return this.request('/hotels'); }
  static getHotelDetail(id) { return this.request(`/hotels/${id}`); }

  // Food & Train Food PNR API
  static orderTrainFood(pnrNumber, trainNumber, station, itemId) {
    return this.request('/food/pnr-order', {
      method: 'POST',
      body: JSON.stringify({ pnrNumber, trainNumber, station, itemId })
    });
  }

  // Booking & Verification APIs
  static createBooking(bookingData) {
    return this.request('/bookings', {
      method: 'POST',
      body: JSON.stringify(bookingData)
    });
  }

  static getMyTrips() {
    return this.request('/bookings/my-trips');
  }

  static submitVerification(docData) {
    return this.request('/verification/submit', {
      method: 'POST',
      body: JSON.stringify(docData)
    });
  }

  // Admin & Partner APIs
  static getAdminStats() { return this.request('/admin/stats'); }
  static approveVerification(id, status) {
    return this.request('/admin/verification/approve', {
      method: 'POST',
      body: JSON.stringify({ verificationId: id, status })
    });
  }
  static getPartnerInventory() { return this.request('/partner/inventory'); }
}

window.APIClient = APIClient;
