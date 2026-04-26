const mongoose = require('mongoose');

const dishSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true }, // e.g. 'd1_1'
    restaurantId: {
      type: String,
      required: true,
      ref: 'Restaurant',
    },
    category: { type: String, required: true }, // e.g. 'Starters', 'Main Course'
    name: { type: String, required: true, trim: true },
    desc: { type: String, default: '' },
    price: { type: Number, required: true, min: 0 },
    img: { type: String, default: '' },
    veg: { type: Boolean, default: true },
    available: { type: Boolean, default: true },
  },
  { timestamps: true }
);

dishSchema.index({ restaurantId: 1 });
dishSchema.index({ category: 1 });

module.exports = mongoose.model('Dish', dishSchema);
