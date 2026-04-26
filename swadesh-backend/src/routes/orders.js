const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const { protect, adminOnly } = require('../middleware/auth');

// ── POST /api/orders ──────────────────────────────────────────────────────────
// Place a new order (requires login)
router.post('/', protect, async (req, res) => {
  try {
    const {
      restaurantId,
      restaurantName,
      items,
      deliveryAddress,
      paymentMethod,
      promoCode,
      discount,
    } = req.body;

    if (!items || !items.length)
      return res.status(400).json({ success: false, message: 'Cart is empty.' });

    if (!deliveryAddress || !deliveryAddress.line1 || !deliveryAddress.city)
      return res.status(400).json({ success: false, message: 'Delivery address is required.' });

    const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const deliveryFee = subtotal >= 299 ? 0 : 40; // free delivery above ₹299
    const total = subtotal + deliveryFee - (discount || 0);

    const order = await Order.create({
      user: req.user._id,
      restaurantId,
      restaurantName,
      items,
      subtotal,
      deliveryFee,
      total,
      deliveryAddress,
      paymentMethod: paymentMethod || 'COD',
      promoCode: promoCode || '',
      discount: discount || 0,
    });

    res.status(201).json({ success: true, data: order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── GET /api/orders/my ────────────────────────────────────────────────────────
// Get logged-in user's orders
router.get('/my', protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, count: orders.length, data: orders });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── GET /api/orders/:orderId ──────────────────────────────────────────────────
// Get single order by orderId string (e.g. SWD123456)
router.get('/:orderId', protect, async (req, res) => {
  try {
    const order = await Order.findOne({ orderId: req.params.orderId });
    if (!order)
      return res.status(404).json({ success: false, message: 'Order not found.' });

    // Users can only see their own orders; admins can see all
    if (order.user.toString() !== req.user._id.toString() && req.user.role !== 'admin')
      return res.status(403).json({ success: false, message: 'Not authorised.' });

    res.json({ success: true, data: order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── PUT /api/orders/:orderId/cancel ───────────────────────────────────────────
// User can cancel their own order if still 'Placed'
router.put('/:orderId/cancel', protect, async (req, res) => {
  try {
    const order = await Order.findOne({ orderId: req.params.orderId });
    if (!order)
      return res.status(404).json({ success: false, message: 'Order not found.' });

    if (order.user.toString() !== req.user._id.toString())
      return res.status(403).json({ success: false, message: 'Not authorised.' });

    if (!['Placed', 'Confirmed'].includes(order.status))
      return res.status(400).json({ success: false, message: `Cannot cancel an order that is '${order.status}'.` });

    order.status = 'Cancelled';
    await order.save();
    res.json({ success: true, data: order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── GET /api/orders ───────────────────────────────────────────────────── ADMIN
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 });
    res.json({ success: true, count: orders.length, data: orders });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── PUT /api/orders/:orderId/status ───────────────────────────────────── ADMIN
router.put('/:orderId/status', protect, adminOnly, async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['Placed', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'];
    if (!validStatuses.includes(status))
      return res.status(400).json({ success: false, message: 'Invalid status value.' });

    const order = await Order.findOneAndUpdate(
      { orderId: req.params.orderId },
      { status },
      { new: true }
    );
    if (!order)
      return res.status(404).json({ success: false, message: 'Order not found.' });

    res.json({ success: true, data: order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
