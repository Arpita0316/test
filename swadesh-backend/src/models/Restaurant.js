const mongoose = require('mongoose');

const restaurantSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true }, // e.g. 'd1', 'm2'
    name: { type: String, required: true, trim: true },
    cuisine: { type: String, required: true },
    rating: { type: Number, default: 4.0, min: 1, max: 5 },
    time: { type: String, default: '30-40' }, // delivery time range e.g. "30-40"
    img: { type: String, default: '' },
    badge: { type: String, default: '' }, // 'Bestseller', '20% OFF', 'New', etc.
    city: { type: String, required: true },
    isOpen: { type: Boolean, default: true },
  },
  { timestamps: true }
);

restaurantSchema.index({ city: 1 });
restaurantSchema.index({ cuisine: 1 });

module.exports = mongoose.model('Restaurant', restaurantSchema);
