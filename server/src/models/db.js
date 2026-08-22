const fs = require('fs');
const path = require('path');

const DB_FILE = path.join(__dirname, '../../data/db.json');

class DatabaseEngine {
  constructor() {
    this.data = {
      users: [],
      destinations: [],
      places: [],
      hotels: [],
      rooms: [],
      trains: [],
      buses: [],
      cabs: [],
      vehicles: [],
      restaurants: [],
      foodItems: [],
      bookings: [],
      payments: [],
      verifications: [],
      reviews: [],
      trips: [],
      notifications: []
    };
    this.init();
  }

  init() {
    const dir = path.dirname(DB_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    // Force seed with latest Indian cities dataset
    this.seedData();
  }

  save() {
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(this.data, null, 2), 'utf8');
    } catch (e) {
      console.error('Failed to persist database:', e);
    }
  }

  // Generic DB Methods
  find(collectionName, queryFn) {
    const list = this.data[collectionName] || [];
    if (!queryFn) return list;
    return list.filter(queryFn);
  }

  findOne(collectionName, queryFn) {
    const list = this.data[collectionName] || [];
    return list.find(queryFn) || null;
  }

  findById(collectionName, id) {
    return this.findOne(collectionName, item => item.id === id);
  }

  insert(collectionName, item) {
    if (!this.data[collectionName]) {
      this.data[collectionName] = [];
    }
    const newItem = {
      id: `${collectionName.slice(0, 3)}-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...item
    };
    this.data[collectionName].push(newItem);
    this.save();
    return newItem;
  }

  update(collectionName, id, updateObj) {
    const list = this.data[collectionName] || [];
    const index = list.findIndex(item => item.id === id);
    if (index === -1) return null;
    list[index] = {
      ...list[index],
      ...updateObj,
      updatedAt: new Date().toISOString()
    };
    this.save();
    return list[index];
  }

  delete(collectionName, id) {
    const list = this.data[collectionName] || [];
    const index = list.findIndex(item => item.id === id);
    if (index === -1) return false;
    list.splice(index, 1);
    this.save();
    return true;
  }

  seedData() {
    const seed = require('../seeds/seedData');
    this.data = seed;
    this.save();
  }
}

const db = new DatabaseEngine();
module.exports = db;
