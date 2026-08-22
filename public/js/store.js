/* ==========================================================================
   RailEase - Reactive Client Store & State Manager
   ========================================================================== */

class AppStore {
  constructor() {
    this.user = JSON.parse(localStorage.getItem('railease_user')) || null;
    this.token = localStorage.getItem('railease_token') || '';
    this.cart = JSON.parse(localStorage.getItem('railease_cart')) || [];
    this.currency = 'INR';
    this.currencyRates = { INR: 1, USD: 0.012, EUR: 0.011, GBP: 0.0095 };
    this.currencySymbols = { INR: '₹', USD: '$', EUR: '€', GBP: '£' };
  }

  setUser(user, token) {
    this.user = user;
    this.token = token;
    if (user) localStorage.setItem('railease_user', JSON.stringify(user));
    else localStorage.removeItem('railease_user');
    APIClient.setToken(token);
  }

  logout() {
    this.setUser(null, '');
    this.cart = [];
    localStorage.removeItem('railease_cart');
    window.location.reload();
  }

  addToCart(item) {
    this.cart.push({
      ...item,
      cartId: 'cart-' + Date.now() + '-' + Math.floor(Math.random()*100)
    });
    localStorage.setItem('railease_cart', JSON.stringify(this.cart));
  }

  removeFromCart(cartId) {
    this.cart = this.cart.filter(i => i.cartId !== cartId);
    localStorage.setItem('railease_cart', JSON.stringify(this.cart));
  }

  clearCart() {
    this.cart = [];
    localStorage.removeItem('railease_cart');
  }

  formatPrice(priceINR) {
    const rate = this.currencyRates[this.currency] || 1;
    const symbol = this.currencySymbols[this.currency] || '₹';
    const val = Math.round(priceINR * rate);
    return `${symbol}${val.toLocaleString()}`;
  }
}

window.store = new AppStore();
