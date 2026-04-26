/**
 * seed.js — Run once to populate MongoDB Atlas with Swadesh data
 * Usage: node src/seed.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Restaurant = require('./models/Restaurant');
const Dish = require('./models/Dish');

// ── Restaurant data (mirrors frontend data.js) ────────────────────────────────
const RESTAURANTS = [
  // Delhi
  { id: 'd1', name: 'Bukhara Heritage', cuisine: 'North Indian', rating: 4.8, time: '35-45', img: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80', badge: 'Bestseller', city: 'Delhi' },
  { id: 'd2', name: 'Khan Market Rolls', cuisine: 'Fast Food', rating: 4.5, time: '20-30', img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80', badge: '20% OFF', city: 'Delhi' },
  { id: 'd3', name: 'Wonton Wok', cuisine: 'Chinese', rating: 4.3, time: '30-40', img: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600&q=80', badge: '', city: 'Delhi' },
  { id: 'd4', name: 'Piccolo Roma', cuisine: 'Italian', rating: 4.6, time: '35-45', img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80', badge: 'New', city: 'Delhi' },
  { id: 'd5', name: 'Gulati Sweets & Chaat', cuisine: 'Desserts', rating: 4.7, time: '15-25', img: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600&q=80', badge: '', city: 'Delhi' },
  { id: 'd6', name: 'Andhra Spice Garden', cuisine: 'South Indian', rating: 4.4, time: '25-35', img: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600&q=80', badge: '', city: 'Delhi' },
  // Mumbai
  { id: 'm1', name: 'Mahesh Lunch Home', cuisine: 'Seafood', rating: 4.7, time: '30-40', img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80', badge: 'Bestseller', city: 'Mumbai' },
  { id: 'm2', name: 'SodaBottleOpenerWala', cuisine: 'Parsi', rating: 4.5, time: '25-35', img: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=600&q=80', badge: '20% OFF', city: 'Mumbai' },
  { id: 'm3', name: 'Bamboo Garden', cuisine: 'Chinese', rating: 4.2, time: '30-40', img: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&q=80', badge: '', city: 'Mumbai' },
  { id: 'm4', name: 'La Folie Patisserie', cuisine: 'Desserts', rating: 4.8, time: '20-30', img: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&q=80', badge: 'New', city: 'Mumbai' },
  { id: 'm5', name: 'Pizza Metro Pizza', cuisine: 'Italian', rating: 4.4, time: '35-45', img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80', badge: '', city: 'Mumbai' },
  { id: 'm6', name: 'Bandra Burger Shack', cuisine: 'Fast Food', rating: 4.3, time: '20-30', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80', badge: '', city: 'Mumbai' },
  // Bangalore
  { id: 'b1', name: 'Vidyarthi Bhavan', cuisine: 'South Indian', rating: 4.9, time: '20-30', img: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&q=80', badge: 'Iconic', city: 'Bangalore' },
  { id: 'b2', name: 'The Permit Room', cuisine: 'Beverages', rating: 4.5, time: '15-25', img: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&q=80', badge: '20% OFF', city: 'Bangalore' },
  { id: 'b3', name: 'Noodle Bar 86', cuisine: 'Japanese', rating: 4.6, time: '30-40', img: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&q=80', badge: 'New', city: 'Bangalore' },
  { id: 'b4', name: 'Trattoria Koramangala', cuisine: 'Italian', rating: 4.4, time: '35-45', img: 'https://images.unsplash.com/photo-1498579150354-977475b7ea0b?w=600&q=80', badge: '', city: 'Bangalore' },
  { id: 'b5', name: 'Empire Restaurant', cuisine: 'North Indian', rating: 4.6, time: '25-35', img: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80', badge: 'Bestseller', city: 'Bangalore' },
  { id: 'b6', name: 'Smoke House Deli', cuisine: 'Fast Food', rating: 4.3, time: '25-35', img: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=600&q=80', badge: '', city: 'Bangalore' },
  // Hyderabad
  { id: 'h1', name: 'Paradise Biryani', cuisine: 'Biryani', rating: 4.9, time: '30-40', img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', badge: 'Legendary', city: 'Hyderabad' },
  { id: 'h2', name: 'Chutneys Jubilee', cuisine: 'South Indian', rating: 4.7, time: '20-30', img: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&q=80', badge: '', city: 'Hyderabad' },
  { id: 'h3', name: 'Bawarchi Charcoal Grill', cuisine: 'North Indian', rating: 4.5, time: '30-40', img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80', badge: '30% OFF', city: 'Hyderabad' },
  { id: 'h4', name: "Ohri's Jiva Imperia", cuisine: 'Multi-Cuisine', rating: 4.4, time: '35-45', img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80', badge: '', city: 'Hyderabad' },
  { id: 'h5', name: 'Cream Stone Ice Cream', cuisine: 'Desserts', rating: 4.8, time: '15-25', img: 'https://images.unsplash.com/photo-1567206563114-c179900d9e7a?w=600&q=80', badge: 'New', city: 'Hyderabad' },
  { id: 'h6', name: 'Meridian Kitchen', cuisine: 'Chinese', rating: 4.2, time: '25-35', img: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600&q=80', badge: '', city: 'Hyderabad' },
  // Pune
  { id: 'p1', name: 'Vohuman Cafe', cuisine: 'Parsi', rating: 4.8, time: '20-30', img: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=600&q=80', badge: 'Iconic', city: 'Pune' },
  { id: 'p2', name: 'Kayani Bakery', cuisine: 'Desserts', rating: 4.9, time: '10-20', img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80', badge: 'Famous', city: 'Pune' },
  { id: 'p3', name: 'Cafe Goodluck', cuisine: 'Fast Food', rating: 4.6, time: '20-30', img: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=600&q=80', badge: '', city: 'Pune' },
  { id: 'p4', name: 'Malaka Spice', cuisine: 'Pan-Asian', rating: 4.7, time: '30-40', img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', badge: '20% OFF', city: 'Pune' },
  { id: 'p5', name: 'Sujata Mastani', cuisine: 'Beverages', rating: 4.7, time: '10-20', img: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&q=80', badge: '', city: 'Pune' },
  { id: 'p6', name: 'Duetto Italian Kitchen', cuisine: 'Italian', rating: 4.5, time: '35-45', img: 'https://images.unsplash.com/photo-1498579150354-977475b7ea0b?w=600&q=80', badge: 'New', city: 'Pune' },
];

// ── Sample dishes for d1 (Bukhara Heritage) ───────────────────────────────────
const DISHES = [
  // d1 - Bukhara Heritage
  { id: 'd1_1', restaurantId: 'd1', category: 'Starters', name: 'Seekh Kebab', desc: 'Minced lamb on skewers with aromatic spices', price: 349, img: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=300&q=80', veg: false },
  { id: 'd1_2', restaurantId: 'd1', category: 'Starters', name: 'Dal Bukhara', desc: 'Slow-cooked black lentils, tomato, ginger', price: 299, img: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300&q=80', veg: true },
  { id: 'd1_3', restaurantId: 'd1', category: 'Main Course', name: 'Dal Makhani', desc: 'Creamy black dal simmered overnight', price: 349, img: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300&q=80', veg: true },
  { id: 'd1_4', restaurantId: 'd1', category: 'Main Course', name: 'Murgh Malai Tikka', desc: 'Creamy chicken tikka marinated in yogurt', price: 449, img: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=300&q=80', veg: false },
  { id: 'd1_5', restaurantId: 'd1', category: 'Breads', name: 'Tandoori Roti', desc: 'Freshly baked in clay oven', price: 49, img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&q=80', veg: true },
  { id: 'd1_6', restaurantId: 'd1', category: 'Desserts', name: 'Gulab Jamun', desc: 'Soft dumplings in rose syrup', price: 149, img: 'https://images.unsplash.com/photo-1601303516534-bf4d42c0e0e6?w=300&q=80', veg: true },
  // d2 - Khan Market Rolls
  { id: 'd2_1', restaurantId: 'd2', category: 'Rolls', name: 'Egg Roll', desc: 'Classic egg wrap with onions and green chutney', price: 99, img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=300&q=80', veg: false },
  { id: 'd2_2', restaurantId: 'd2', category: 'Rolls', name: 'Paneer Tikka Roll', desc: 'Grilled paneer with mint chutney', price: 119, img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&q=80', veg: true },
  { id: 'd2_3', restaurantId: 'd2', category: 'Burgers', name: 'Aloo Tikki Burger', desc: 'Spiced potato patty, sauces, lettuce', price: 89, img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&q=80', veg: true },
  { id: 'd2_4', restaurantId: 'd2', category: 'Sides', name: 'Masala Fries', desc: 'Crispy fries tossed in chaat masala', price: 69, img: 'https://images.unsplash.com/photo-1585325701956-60dd9c8553bc?w=300&q=80', veg: true },
  // m1 - Mahesh Lunch Home
  { id: 'm1_1', restaurantId: 'm1', category: 'Seafood', name: 'Pomfret Fry', desc: 'Whole pomfret marinated in Goan spices', price: 549, img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&q=80', veg: false },
  { id: 'm1_2', restaurantId: 'm1', category: 'Seafood', name: 'Prawn Koliwada', desc: 'Crispy batter-fried prawns', price: 449, img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&q=80', veg: false },
  { id: 'm1_3', restaurantId: 'm1', category: 'Curries', name: 'Fish Curry Rice', desc: 'Coconut based Malvani fish curry', price: 349, img: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300&q=80', veg: false },
  // h1 - Paradise Biryani
  { id: 'h1_1', restaurantId: 'h1', category: 'Biryani', name: 'Hyderabadi Dum Biryani', desc: 'Slow-cooked aromatic rice with tender mutton', price: 349, img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300&q=80', veg: false },
  { id: 'h1_2', restaurantId: 'h1', category: 'Biryani', name: 'Veg Dum Biryani', desc: 'Fragrant basmati with fresh vegetables', price: 249, img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300&q=80', veg: true },
  { id: 'h1_3', restaurantId: 'h1', category: 'Sides', name: 'Mirchi ka Salan', desc: 'Tangy peanut and sesame green chilli curry', price: 149, img: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300&q=80', veg: true },
  { id: 'h1_4', restaurantId: 'h1', category: 'Desserts', name: 'Double Ka Meetha', desc: 'Hyderabadi bread pudding with rabri', price: 149, img: 'https://images.unsplash.com/photo-1601303516534-bf4d42c0e0e6?w=300&q=80', veg: true },
];

async function seed() {
  await connectDB();
  console.log('🌱 Seeding database...');

  await Restaurant.deleteMany({});
  await Dish.deleteMany({});

  await Restaurant.insertMany(RESTAURANTS);
  console.log(`✅ Inserted ${RESTAURANTS.length} restaurants`);

  await Dish.insertMany(DISHES);
  console.log(`✅ Inserted ${DISHES.length} dishes`);

  console.log('🎉 Seed complete!');
  mongoose.connection.close();
}

seed().catch((err) => {
  console.error(err);
  mongoose.connection.close();
});
