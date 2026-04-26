/**
 * ═══════════════════════════════════════════════════════════════
 *  SEED SCRIPT — Users & Orders
 *  Run: MONGO_URI="mongodb+srv://..." node seed.js
 * ═══════════════════════════════════════════════════════════════
 */
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');

// ── Inline Models ────────────────────────────────────────────────

const orderItemSchema = new mongoose.Schema({
  dishId: String, name: String, price: Number,
  qty: { type: Number, min: 1 }, img: { type: String, default: '' },
});

const orderSchema = new mongoose.Schema(
  {
    orderId: {
      type: String, unique: true,
      default: () => 'SWD' + Math.floor(100000 + Math.random() * 900000),
    },
    user:           { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    restaurantId:   String,
    restaurantName: String,
    items:          [orderItemSchema],
    subtotal:       Number,
    deliveryFee:    { type: Number, default: 0 },
    total:          Number,
    deliveryAddress:{ line1: String, city: String, pincode: String },
    paymentMethod:  { type: String, enum: ['COD','UPI','Card','Wallet'], default: 'COD' },
    paymentStatus:  { type: String, enum: ['Pending','Paid','Failed'],   default: 'Pending' },
    status: {
      type: String,
      enum: ['Placed','Confirmed','Preparing','Out for Delivery','Delivered','Cancelled'],
      default: 'Placed',
    },
    estimatedDelivery: { type: String, default: '30-45 mins' },
    promoCode: { type: String, default: '' },
    discount:  { type: Number, default: 0 },
  },
  { timestamps: true }
);
orderSchema.index({ user: 1 });

const userSchema = new mongoose.Schema(
  {
    name:     { type: String, trim: true, maxlength: 50 },
    email:    { type: String, unique: true, lowercase: true, trim: true },
    password: { type: String, select: false },
    avatar:   { type: String, default: '' },
    phone:    { type: String, default: '' },
    addresses:[{
      label:     { type: String, default: 'Home' },
      line1: String, city: String, pincode: String,
      isDefault: { type: Boolean, default: false },
    }],
    role: { type: String, enum: ['user','admin'], default: 'user' },
  },
  { timestamps: true }
);

const User  = mongoose.model('User',  userSchema);
const Order = mongoose.model('Order', orderSchema);

// ── Seed Data ────────────────────────────────────────────────────

const USERS_RAW = [
  { name:'Aarav Sharma',    email:'aarav.sharma@gmail.com',    phone:'9876543210', city:'Delhi',     pincode:'110001', line1:'12 Connaught Place', role:'user'  },
  { name:'Priya Mehta',     email:'priya.mehta@gmail.com',     phone:'9845012345', city:'Mumbai',    pincode:'400001', line1:'7 Marine Lines',     role:'user'  },
  { name:'Rohan Nair',      email:'rohan.nair@outlook.com',    phone:'9901234567', city:'Bangalore', pincode:'560001', line1:'3 MG Road',           role:'user'  },
  { name:'Sneha Reddy',     email:'sneha.reddy@yahoo.com',     phone:'9988776655', city:'Hyderabad', pincode:'500001', line1:'22 Banjara Hills',    role:'user'  },
  { name:'Karan Joshi',     email:'karan.joshi@gmail.com',     phone:'9871234560', city:'Pune',      pincode:'411001', line1:'5 FC Road',           role:'user'  },
  { name:'Meera Patel',     email:'meera.patel@gmail.com',     phone:'9823456789', city:'Mumbai',    pincode:'400050', line1:'14 Bandra West',      role:'user'  },
  { name:'Arjun Verma',     email:'arjun.verma@hotmail.com',   phone:'9712345678', city:'Delhi',     pincode:'110016', line1:'9 Lajpat Nagar',      role:'user'  },
  { name:'Divya Iyer',      email:'divya.iyer@gmail.com',      phone:'9634512870', city:'Bangalore', pincode:'560034', line1:'18 Koramangala 4th',  role:'user'  },
  { name:'Vikram Singh',    email:'vikram.singh@gmail.com',    phone:'9551234567', city:'Hyderabad', pincode:'500082', line1:'33 Jubilee Hills',    role:'user'  },
  { name:'Ananya Kulkarni', email:'ananya.kulkarni@gmail.com', phone:'9412345678', city:'Pune',      pincode:'411004', line1:'6 Aundh Road',        role:'user'  },
  { name:'Admin User',      email:'admin@swaddelivery.com',    phone:'9000000001', city:'Delhi',     pincode:'110001', line1:'HQ, Cyber City',      role:'admin' },
];

const RESTAURANTS = {
  Delhi:    [
    { id:'d1', name:'Bukhara Heritage',       items:[{id:'d1-2',name:'Murgh Malai Tikka',price:580,img:'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&q=80'},{id:'d1-5',name:'Paneer Makhani',price:480,img:'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=300&q=80'},{id:'d1-8',name:'Garlic Naan',price:160,img:'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=300&q=80'}] },
    { id:'d2', name:'Khan Market Rolls',      items:[{id:'d2-1',name:'Chicken Tikka Roll',price:180,img:'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=300&q=80'},{id:'d2-4',name:'Papdi Chaat',price:120,img:'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=300&q=80'}] },
    { id:'d3', name:'Wonton Wok',             items:[{id:'d3-1',name:'Dimsums (Steamed)',price:280,img:'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=300&q=80'},{id:'d3-2',name:'Crispy Corn',price:240,img:'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300&q=80'}] },
  ],
  Mumbai:   [
    { id:'m1', name:'Mahesh Lunch Home',      items:[{id:'m1-1',name:'Bombil Fry',price:340,img:'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&q=80'},{id:'m1-2',name:'Prawn Koliwada',price:420,img:'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=300&q=80'}] },
    { id:'m4', name:'La Folie Patisserie',    items:[{id:'m4-1',name:'Croissant au Beurre',price:180,img:'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=300&q=80'},{id:'m4-2',name:'Opera Cake',price:320,img:'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&q=80'}] },
    { id:'m6', name:'Bandra Burger Shack',    items:[{id:'m6-1',name:'Smash Burger',price:280,img:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&q=80'},{id:'m6-2',name:'Loaded Fries',price:180,img:'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=300&q=80'}] },
  ],
  Bangalore:[
    { id:'b1', name:'Vidyarthi Bhavan',       items:[{id:'b1-1',name:'Masala Dosa',price:120,img:'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=300&q=80'},{id:'b1-2',name:'Filter Coffee',price:40,img:'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=300&q=80'}] },
    { id:'b3', name:'Noodle Bar 86',          items:[{id:'b3-1',name:'Tonkotsu Ramen',price:480,img:'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300&q=80'},{id:'b3-2',name:'Gyoza (6 pcs)',price:320,img:'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=300&q=80'}] },
    { id:'b5', name:'Empire Restaurant',      items:[{id:'b5-1',name:'Chicken Biryani',price:280,img:'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300&q=80'},{id:'b5-2',name:'Butter Naan',price:60,img:'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=300&q=80'}] },
  ],
  Hyderabad:[
    { id:'h1', name:'Paradise Biryani',       items:[{id:'h1-1',name:'Hyderabadi Dum Biryani',price:380,img:'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300&q=80'},{id:'h1-2',name:'Mirchi Ka Salan',price:180,img:'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300&q=80'}] },
    { id:'h3', name:'Bawarchi Charcoal Grill',items:[{id:'h3-1',name:'Seekh Kebab',price:340,img:'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=300&q=80'},{id:'h3-2',name:'Mutton Curry',price:420,img:'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&q=80'}] },
    { id:'h5', name:'Cream Stone Ice Cream',  items:[{id:'h5-2',name:'Mango Mastani',price:180,img:'https://images.unsplash.com/photo-1567206563114-c179900d9e7a?w=300&q=80'},{id:'h5-3',name:'Belgian Chocolate',price:200,img:'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=300&q=80'}] },
  ],
  Pune:     [
    { id:'p1', name:'Vohuman Cafe',           items:[{id:'p1-1',name:'Bun Maska',price:60,img:'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=300&q=80'},{id:'p1-4',name:'Irani Chai',price:40,img:'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=300&q=80'}] },
    { id:'p2', name:'Kayani Bakery',          items:[{id:'p2-1',name:'Shrewsbury Biscuits',price:240,img:'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&q=80'},{id:'p2-2',name:'Mawa Cakes',price:180,img:'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&q=80'}] },
    { id:'p4', name:'Malaka Spice',           items:[{id:'p4-1',name:'Pad Thai',price:380,img:'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300&q=80'},{id:'p4-3',name:'Balinese Satay',price:460,img:'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&q=80'}] },
  ],
};

const STATUSES = ['Placed','Confirmed','Preparing','Out for Delivery','Delivered','Cancelled'];
const PAYMENTS = ['COD','UPI','Card','Wallet'];
const PROMOS   = ['','SAVE10','FIRST50','WELCOME20',''];

function pick(arr)    { return arr[Math.floor(Math.random() * arr.length)]; }
function randInt(a,b) { return Math.floor(Math.random() * (b - a + 1)) + a; }

function buildOrders(userId, city, line1, pincode) {
  const rests  = RESTAURANTS[city] || RESTAURANTS['Delhi'];
  const orders = [];
  const count  = randInt(2, 5);

  for (let i = 0; i < count; i++) {
    const rest     = pick(rests);
    const numItems = randInt(1, Math.min(3, rest.items.length));
    const selected = [...rest.items].sort(() => 0.5 - Math.random()).slice(0, numItems);

    const items = selected.map(dish => ({
      dishId: dish.id, name: dish.name, price: dish.price,
      qty: randInt(1, 3), img: dish.img,
    }));

    const subtotal    = items.reduce((s, it) => s + it.price * it.qty, 0);
    const deliveryFee = subtotal > 400 ? 0 : 40;
    const promoCode   = pick(PROMOS);
    const discount    = promoCode ? Math.floor(subtotal * 0.1) : 0;
    const total       = subtotal + deliveryFee - discount;
    const status      = pick(STATUSES);
    const payMethod   = pick(PAYMENTS);
    const payStat     = payMethod === 'COD'
      ? (status === 'Delivered' ? 'Paid' : 'Pending')
      : (status === 'Cancelled' ? 'Failed' : 'Paid');

    orders.push({
      user: userId, restaurantId: rest.id, restaurantName: rest.name,
      items, subtotal, deliveryFee, total, discount, promoCode,
      deliveryAddress: { line1, city, pincode },
      paymentMethod: payMethod, paymentStatus: payStat, status,
      estimatedDelivery: randInt(20, 55) + ' mins',
    });
  }
  return orders;
}

// ── Main ──────────────────────────────────────────────────────────

async function seed() {
  const MONGO_URI = process.env.MONGO_URI;
  if (!MONGO_URI) {
    console.error('❌  Set MONGO_URI env variable.\n   MONGO_URI="mongodb+srv://user:pass@cluster.mongodb.net/swad" node seed.js');
    process.exit(1);
  }

  await mongoose.connect(MONGO_URI);
  console.log('✅  Connected to MongoDB Atlas');

  await User.deleteMany({});
  await Order.deleteMany({});
  console.log('🗑   Cleared existing users & orders');

  const PLAIN_PASSWORD = 'Test@1234';
  const hashedPassword = await bcrypt.hash(PLAIN_PASSWORD, 12);

  const userDocs = USERS_RAW.map(u => ({
    name: u.name, email: u.email, phone: u.phone, role: u.role,
    password: hashedPassword, avatar: '',
    addresses: [{ label:'Home', line1:u.line1, city:u.city, pincode:u.pincode, isDefault:true }],
  }));

  const insertedUsers = await User.insertMany(userDocs);
  console.log(`👤  Inserted ${insertedUsers.length} users`);

  const allOrders = [];
  for (const dbUser of insertedUsers) {
    if (dbUser.role === 'admin') continue;
    const raw = USERS_RAW.find(u => u.email === dbUser.email);
    allOrders.push(...buildOrders(dbUser._id, raw.city, raw.line1, raw.pincode));
  }

  const insertedOrders = await Order.insertMany(allOrders);
  console.log(`📦  Inserted ${insertedOrders.length} orders`);

  console.log('\n─────────────────────────────────────────');
  console.log('SEED COMPLETE');
  console.log('─────────────────────────────────────────');
  console.log(`Users  : ${insertedUsers.length}  (all passwords → ${PLAIN_PASSWORD})`);
  console.log(`Orders : ${insertedOrders.length}`);
  console.log('Admin  : admin@swaddelivery.com / Test@1234');
  console.log('─────────────────────────────────────────\n');

  await mongoose.disconnect();
}

seed().catch(err => { console.error('Seed error:', err); process.exit(1); });