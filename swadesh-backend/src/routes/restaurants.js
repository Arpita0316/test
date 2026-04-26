const express = require('express');
const router = express.Router();
const Restaurant = require('../models/Restaurant');
const Dish = require('../models/Dish');
const { protect, adminOnly } = require('../middleware/auth');

// ── GET /api/restaurants ──────────────────────────────────────────────────────
// Query params: city, cuisine, q (search), sort (rating|time)
router.get('/', async (req, res) => {
  try {
    const { city, cuisine, q, sort } = req.query;
    const filter = {};

    if (city) filter.city = city;
    if (cuisine) filter.cuisine = { $regex: cuisine, $options: 'i' };
    if (q) {
      filter.$or = [
        { name: { $regex: q, $options: 'i' } },
        { cuisine: { $regex: q, $options: 'i' } },
      ];
    }

    let query = Restaurant.find(filter);

    if (sort === 'rating') query = query.sort({ rating: -1 });
    else if (sort === 'time') query = query.sort({ time: 1 });
    else query = query.sort({ createdAt: -1 });

    const restaurants = await query;
    res.json({ success: true, count: restaurants.length, data: restaurants });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── GET /api/restaurants/:id ──────────────────────────────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const restaurant = await Restaurant.findOne({ id: req.params.id });
    if (!restaurant)
      return res.status(404).json({ success: false, message: 'Restaurant not found.' });

    res.json({ success: true, data: restaurant });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── GET /api/restaurants/:id/menu ─────────────────────────────────────────────
// Returns dishes grouped by category (same shape as frontend MENUS object)
router.get('/:id/menu', async (req, res) => {
  try {
    const dishes = await Dish.find({ restaurantId: req.params.id, available: true });
    if (!dishes.length)
      return res.status(404).json({ success: false, message: 'Menu not found for this restaurant.' });

    // Group by category
    const menu = dishes.reduce((acc, dish) => {
      if (!acc[dish.category]) acc[dish.category] = [];
      acc[dish.category].push(dish);
      return acc;
    }, {});

    res.json({ success: true, data: menu });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── POST /api/restaurants ─────────────────────────────────────────────── ADMIN
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const restaurant = await Restaurant.create(req.body);
    res.status(201).json({ success: true, data: restaurant });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// ── PUT /api/restaurants/:id ──────────────────────────────────────────── ADMIN
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const restaurant = await Restaurant.findOneAndUpdate({ id: req.params.id }, req.body, {
      new: true,
      runValidators: true,
    });
    if (!restaurant)
      return res.status(404).json({ success: false, message: 'Restaurant not found.' });
    res.json({ success: true, data: restaurant });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// ── DELETE /api/restaurants/:id ───────────────────────────────────────── ADMIN
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const restaurant = await Restaurant.findOneAndDelete({ id: req.params.id });
    if (!restaurant)
      return res.status(404).json({ success: false, message: 'Restaurant not found.' });
    res.json({ success: true, message: 'Restaurant deleted.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
