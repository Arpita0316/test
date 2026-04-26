// ═══════════════════════════════════════════════════════════════
// DATA
// ═══════════════════════════════════════════════════════════════
const CITIES = ['Delhi','Mumbai','Bangalore','Hyderabad','Pune'];

const RESTAURANTS = {
  Delhi:[
    {id:'d1',name:'Bukhara Heritage',cuisine:'North Indian',rating:4.8,time:'35-45',img:'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80',badge:'Bestseller',city:'Delhi'},
    {id:'d2',name:'Khan Market Rolls',cuisine:'Fast Food',rating:4.5,time:'20-30',img:'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80',badge:'20% OFF',city:'Delhi'},
    {id:'d3',name:'Wonton Wok',cuisine:'Chinese',rating:4.3,time:'30-40',img:'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600&q=80',city:'Delhi'},
    {id:'d4',name:'Piccolo Roma',cuisine:'Italian',rating:4.6,time:'35-45',img:'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80',badge:'New',city:'Delhi'},
    {id:'d5',name:'Gulati Sweets & Chaat',cuisine:'Desserts',rating:4.7,time:'15-25',img:'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600&q=80',city:'Delhi'},
    {id:'d6',name:'Andhra Spice Garden',cuisine:'South Indian',rating:4.4,time:'25-35',img:'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600&q=80',city:'Delhi'},
  ],
  Mumbai:[
    {id:'m1',name:'Mahesh Lunch Home',cuisine:'Seafood',rating:4.7,time:'30-40',img:'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80',badge:'Bestseller',city:'Mumbai'},
    {id:'m2',name:'SodaBottleOpenerWala',cuisine:'Parsi',rating:4.5,time:'25-35',img:'https://images.unsplash.com/photo-1574484284002-952d92456975?w=600&q=80',badge:'20% OFF',city:'Mumbai'},
    {id:'m3',name:'Bamboo Garden',cuisine:'Chinese',rating:4.2,time:'30-40',img:'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&q=80',city:'Mumbai'},
    {id:'m4',name:'La Folie Patisserie',cuisine:'Desserts',rating:4.8,time:'20-30',img:'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&q=80',badge:'New',city:'Mumbai'},
    {id:'m5',name:'Pizza Metro Pizza',cuisine:'Italian',rating:4.4,time:'35-45',img:'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80',city:'Mumbai'},
    {id:'m6',name:'Bandra Burger Shack',cuisine:'Fast Food',rating:4.3,time:'20-30',img:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80',city:'Mumbai'},
  ],
  Bangalore:[
    {id:'b1',name:'Vidyarthi Bhavan',cuisine:'South Indian',rating:4.9,time:'20-30',img:'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&q=80',badge:'Iconic',city:'Bangalore'},
    {id:'b2',name:'The Permit Room',cuisine:'Beverages',rating:4.5,time:'15-25',img:'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&q=80',badge:'20% OFF',city:'Bangalore'},
    {id:'b3',name:'Noodle Bar 86',cuisine:'Japanese',rating:4.6,time:'30-40',img:'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&q=80',badge:'New',city:'Bangalore'},
    {id:'b4',name:'Trattoria Koramangala',cuisine:'Italian',rating:4.4,time:'35-45',img:'https://images.unsplash.com/photo-1498579150354-977475b7ea0b?w=600&q=80',city:'Bangalore'},
    {id:'b5',name:'Empire Restaurant',cuisine:'North Indian',rating:4.6,time:'25-35',img:'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80',badge:'Bestseller',city:'Bangalore'},
    {id:'b6',name:'Smoke House Deli',cuisine:'Fast Food',rating:4.3,time:'25-35',img:'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=600&q=80',city:'Bangalore'},
  ],
  Hyderabad:[
    {id:'h1',name:'Paradise Biryani',cuisine:'Biryani',rating:4.9,time:'30-40',img:'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80',badge:'Legendary',city:'Hyderabad'},
    {id:'h2',name:'Chutneys Jubilee',cuisine:'South Indian',rating:4.7,time:'20-30',img:'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&q=80',city:'Hyderabad'},
    {id:'h3',name:'Bawarchi Charcoal Grill',cuisine:'North Indian',rating:4.5,time:'30-40',img:'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80',badge:'30% OFF',city:'Hyderabad'},
    {id:'h4',name:"Ohri's Jiva Imperia",cuisine:'Multi-Cuisine',rating:4.4,time:'35-45',img:'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80',city:'Hyderabad'},
    {id:'h5',name:'Cream Stone Ice Cream',cuisine:'Desserts',rating:4.8,time:'15-25',img:'https://images.unsplash.com/photo-1567206563114-c179900d9e7a?w=600&q=80',badge:'New',city:'Hyderabad'},
    {id:'h6',name:'Meridian Kitchen',cuisine:'Chinese',rating:4.2,time:'25-35',img:'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600&q=80',city:'Hyderabad'},
  ],
  Pune:[
    {id:'p1',name:'Vohuman Cafe',cuisine:'Parsi',rating:4.8,time:'20-30',img:'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=600&q=80',badge:'Iconic',city:'Pune'},
    {id:'p2',name:'Kayani Bakery',cuisine:'Desserts',rating:4.9,time:'10-20',img:'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',badge:'Famous',city:'Pune'},
    {id:'p3',name:'Cafe Goodluck',cuisine:'Fast Food',rating:4.6,time:'20-30',img:'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=600&q=80',city:'Pune'},
    {id:'p4',name:'Malaka Spice',cuisine:'Pan-Asian',rating:4.7,time:'30-40',img:'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80',badge:'20% OFF',city:'Pune'},
    {id:'p5',name:'Sujata Mastani',cuisine:'Beverages',rating:4.7,time:'10-20',img:'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&q=80',city:'Pune'},
    {id:'p6',name:'Duetto Italian Kitchen',cuisine:'Italian',rating:4.5,time:'35-45',img:'https://images.unsplash.com/photo-1498579150354-977475b7ea0b?w=600&q=80',badge:'New',city:'Pune'},
  ]
};

const MENUS = {
  d1:{
    'Breads & Starters':[
      {id:'d1-1',name:'Dal Bukhara',desc:'Slow-cooked black lentils simmered overnight with tomatoes and cream',price:420,veg:true,img:'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300&q=80'},
      {id:'d1-2',name:'Murgh Malai Tikka',desc:'Tender chicken marinated in cream cheese and saffron, grilled in tandoor',price:580,veg:false,img:'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&q=80'},
      {id:'d1-3',name:'Seekh Kebab Platter',desc:'Minced lamb mixed with spices and herbs, grilled on skewers',price:650,veg:false,img:'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=300&q=80'},
    ],
    'Main Course':[
      {id:'d1-4',name:'Bukhara Biryani',desc:'Fragrant basmati rice slow-cooked with saffron, rose water and tender lamb',price:780,veg:false,img:'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300&q=80'},
      {id:'d1-5',name:'Paneer Makhani',desc:'Fresh cottage cheese in rich tomato-butter gravy with cardamom',price:480,veg:true,img:'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=300&q=80'},
      {id:'d1-6',name:'Rogan Josh',desc:'Kashmiri-style slow-cooked lamb in aromatic whole spices',price:720,veg:false,img:'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300&q=80'},
    ],
    'Breads':[
      {id:'d1-7',name:'Tandoori Roti (3 pcs)',desc:'Freshly baked whole wheat bread from the tandoor',price:120,veg:true,img:'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=300&q=80'},
      {id:'d1-8',name:'Garlic Naan',desc:'Soft leavened bread topped with butter and garlic',price:160,veg:true,img:'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=300&q=80'},
    ],
    'Desserts':[
      {id:'d1-9',name:'Gulab Jamun',desc:'Soft milk solids balls soaked in rose-saffron syrup, served warm',price:220,veg:true,img:'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=300&q=80'},
    ]
  },
  d2:{
    'Rolls':[
      {id:'d2-1',name:'Chicken Tikka Roll',desc:'Spicy grilled chicken wrapped in flaky paratha with onions and mint chutney',price:180,veg:false,img:'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=300&q=80'},
      {id:'d2-2',name:'Paneer Kathi Roll',desc:'Tender paneer tikka wrapped in egg paratha with green chutney',price:160,veg:true,img:'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=300&q=80'},
      {id:'d2-3',name:'Mutton Seekh Roll',desc:'Juicy mutton seekh kebab with pickled onions in a rumali roti',price:220,veg:false,img:'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&q=80'},
    ],
    'Chaat':[
      {id:'d2-4',name:'Papdi Chaat',desc:'Crispy papdi with yogurt, tamarind chutney, and pomegranate',price:120,veg:true,img:'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=300&q=80'},
      {id:'d2-5',name:'Dahi Bhalla',desc:'Soft lentil dumplings in chilled yogurt with sweet chutney',price:140,veg:true,img:'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=300&q=80'},
    ],
    'Drinks':[
      {id:'d2-6',name:'Aam Panna',desc:'Chilled raw mango drink with cumin and mint, a summer classic',price:80,veg:true,img:'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=300&q=80'},
    ]
  },
  d3:{
    'Starters':[
      {id:'d3-1',name:'Dimsums (Steamed)',desc:'Delicate pork and vegetable dumplings served with chilli oil',price:280,veg:false,img:'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=300&q=80'},
      {id:'d3-2',name:'Crispy Corn',desc:'Golden sweet corn tossed with spring onions and Chinese spices',price:240,veg:true,img:'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300&q=80'},
    ],
    'Main Course':[
      {id:'d3-3',name:'Kung Pao Chicken',desc:'Spicy stir-fried chicken with peanuts, dried chilies, and vegetables',price:380,veg:false,img:'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&q=80'},
      {id:'d3-4',name:'Hakka Noodles',desc:'Stir-fried noodles with mixed vegetables and soy-chilli sauce',price:280,veg:true,img:'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=300&q=80'},
      {id:'d3-5',name:'Wonton Soup',desc:'Hand-folded pork wontons in clear ginger-scallion broth',price:320,veg:false,img:'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300&q=80'},
    ],
  },
  d4:{
    'Antipasti':[
      {id:'d4-1',name:'Burrata Caprese',desc:'Creamy burrata with heirloom tomatoes, basil oil, and sea salt flakes',price:680,veg:true,img:'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=300&q=80'},
      {id:'d4-2',name:'Bruschetta Classica',desc:'Toasted sourdough with garlic, Roma tomatoes, fresh basil, and olive oil',price:380,veg:true,img:'https://images.unsplash.com/photo-1498579150354-977475b7ea0b?w=300&q=80'},
    ],
    'Pasta':[
      {id:'d4-3',name:'Cacio e Pepe',desc:'Spaghetti with aged Pecorino Romano and freshly cracked black pepper',price:580,veg:true,img:'https://images.unsplash.com/photo-1574484284002-952d92456975?w=300&q=80'},
      {id:'d4-4',name:'Rigatoni Amatriciana',desc:'Rigatoni with guanciale, San Marzano tomatoes, and Pecorino',price:640,veg:false,img:'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&q=80'},
    ],
    'Pizza':[
      {id:'d4-5',name:'Margherita DOC',desc:'San Marzano tomato, fresh mozzarella di bufala, and fresh basil',price:560,veg:true,img:'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&q=80'},
    ],
    'Dolci':[
      {id:'d4-6',name:'Tiramisu',desc:'Classic espresso-soaked ladyfingers with mascarpone and dark cocoa',price:380,veg:true,img:'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=300&q=80'},
    ]
  },
  d5:{
    'Sweets':[
      {id:'d5-1',name:'Kaju Katli',desc:'Premium cashew fudge with silver leaf, a festive classic',price:600,veg:true,img:'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&q=80'},
      {id:'d5-2',name:'Gajar Halwa',desc:'Slow-cooked carrots with milk, sugar, and cardamom, garnished with nuts',price:180,veg:true,img:'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=300&q=80'},
      {id:'d5-3',name:'Jalebi (Hot)',desc:'Crispy spirals soaked in saffron syrup, served piping hot',price:120,veg:true,img:'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=300&q=80'},
    ],
    'Chaat':[
      {id:'d5-4',name:'Raj Kachori',desc:'Giant puri stuffed with sprouts, chutney, dahi, and sev',price:160,veg:true,img:'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=300&q=80'},
      {id:'d5-5',name:'Pani Puri (8 pcs)',desc:'Crispy hollow pooris filled with spiced potato and tangy mint water',price:100,veg:true,img:'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=300&q=80'},
    ],
  },
  d6:{
    'Breakfast':[
      {id:'d6-1',name:'Masala Dosa',desc:'Crispy rice crepe filled with spiced potato masala, served with chutneys',price:180,veg:true,img:'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=300&q=80'},
      {id:'d6-2',name:'Idli Sambar (6 pcs)',desc:'Soft steamed rice cakes served with piping hot sambar and coconut chutney',price:120,veg:true,img:'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=300&q=80'},
    ],
    'Main Course':[
      {id:'d6-3',name:'Pesarattu',desc:'Green moong dal crepe topped with ginger, onions, and served with allam chutney',price:160,veg:true,img:'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=300&q=80'},
      {id:'d6-4',name:'Hyderabadi Biryani',desc:'Dum-cooked basmati with Andhra spices and caramelized onions',price:380,veg:false,img:'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300&q=80'},
    ],
  },
  m1:{
    'Starters':[
      {id:'m1-1',name:'Bombil Fry',desc:'Crispy fried Bombay Duck — a Mumbai coastal delicacy',price:320,veg:false,img:'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&q=80'},
      {id:'m1-2',name:'Koliwada Prawns',desc:'Batter-fried prawns in Maharashtrian spice mix, a Koli community recipe',price:480,veg:false,img:'https://images.unsplash.com/photo-1574484284002-952d92456975?w=300&q=80'},
    ],
    'Main Course':[
      {id:'m1-3',name:'Surmai Curry',desc:'King fish in a tangy Malvani coconut gravy with kokum',price:560,veg:false,img:'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&q=80'},
      {id:'m1-4',name:'Crab Masala',desc:'Fresh crabs cooked in a bold, spicy Maharashtrian masala',price:880,veg:false,img:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&q=80'},
      {id:'m1-5',name:'Prawn Pulao',desc:'Fragrant rice cooked with fresh prawns, coconut milk, and coastal spices',price:480,veg:false,img:'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300&q=80'},
    ],
  },
  m2:{
    'Parsi Signatures':[
      {id:'m2-1',name:'Dhansak',desc:'Slow-cooked lamb with five lentils and traditional Parsi spices',price:480,veg:false,img:'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300&q=80'},
      {id:'m2-2',name:'Patra ni Machhi',desc:'Pomfret steamed in banana leaf with green coconut chutney',price:620,veg:false,img:'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&q=80'},
      {id:'m2-3',name:'Akuri',desc:'Scrambled eggs Parsi-style with onions, tomatoes, and cumin',price:240,veg:true,img:'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=300&q=80'},
    ],
    'Drinks':[
      {id:'m2-4',name:'Raspberry Soda',desc:'Classic Parsi-style raspberry drink with a nostalgic syrupy sweetness',price:120,veg:true,img:'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=300&q=80'},
    ]
  },
  m3:{
    'Starters':[
      {id:'m3-1',name:'Spring Rolls',desc:'Crispy fried rolls stuffed with glass noodles and fresh vegetables',price:260,veg:true,img:'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=300&q=80'},
      {id:'m3-2',name:'Salt & Pepper Squid',desc:'Tender squid rings tossed in salt, pepper, and green chillies',price:380,veg:false,img:'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&q=80'},
    ],
    'Mains':[
      {id:'m3-3',name:'Dim Sum Thali (6 pcs)',desc:'Assorted steamed dumplings with three dipping sauces',price:420,veg:false,img:'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=300&q=80'},
      {id:'m3-4',name:'Schezwan Fried Rice',desc:'Wok-tossed rice in fiery Schezwan sauce with scrambled egg and vegetables',price:320,veg:true,img:'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300&q=80'},
    ]
  },
  m4:{
    'Patisserie':[
      {id:'m4-1',name:'Opera Cake',desc:'Classic French cake with espresso, ganache, and almond sponge layers',price:480,veg:true,img:'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=300&q=80'},
      {id:'m4-2',name:'Raspberry Tart',desc:'Buttery shortcrust with fresh raspberries and vanilla pastry cream',price:380,veg:true,img:'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&q=80'},
      {id:'m4-3',name:'Croissant au Beurre',desc:'Authentic laminated butter croissant, baked fresh every morning',price:180,veg:true,img:'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=300&q=80'},
    ],
    'Beverages':[
      {id:'m4-4',name:'Siphon Coffee',desc:'Theatrically brewed single-origin coffee using the siphon method',price:280,veg:true,img:'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=300&q=80'},
    ]
  },
  m5:{
    'Pizza':[
      {id:'m5-1',name:'Pizza al Metro (Vegetariana)',desc:'Metre-long pizza with roasted veggies, mozzarella, and cherry tomatoes',price:880,veg:true,img:'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&q=80'},
      {id:'m5-2',name:'Pepperoni & Burrata',desc:'Classic pepperoni pizza topped with fresh burrata and chilli flakes',price:980,veg:false,img:'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&q=80'},
    ],
    'Pasta':[
      {id:'m5-3',name:'Aglio e Olio',desc:'Linguine with roasted garlic, extra virgin olive oil, and parsley',price:480,veg:true,img:'https://images.unsplash.com/photo-1574484284002-952d92456975?w=300&q=80'},
    ]
  },
  m6:{
    'Burgers':[
      {id:'m6-1',name:'Mumbai Masala Burger',desc:'Spiced chicken patty with green chutney, pickled onions, and cheese',price:280,veg:false,img:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&q=80'},
      {id:'m6-2',name:'Double Smash Burger',desc:'Two smashed beef patties with American cheese, pickles, and special sauce',price:380,veg:false,img:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&q=80'},
      {id:'m6-3',name:'Loaded Fries',desc:'Crispy fries topped with cheese sauce, jalapenos, and sriracha',price:220,veg:true,img:'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=300&q=80'},
    ]
  },
  b1:{
    'Breakfast Classics':[
      {id:'b1-1',name:'Masala Dosa',desc:'Iconic crispy dosa with traditional potato-onion masala and a trio of chutneys',price:80,veg:true,img:'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=300&q=80'},
      {id:'b1-2',name:'Rava Idli (4 pcs)',desc:'Semolina idlis garnished with cashews and served with sambar',price:70,veg:true,img:'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=300&q=80'},
      {id:'b1-3',name:'Poori Sagu',desc:'Fluffy deep-fried pooris with a hearty mixed vegetable curry',price:90,veg:true,img:'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=300&q=80'},
      {id:'b1-4',name:'Set Dosa (3 pcs)',desc:'Soft, spongy dosas served with potato palya and coconut chutney',price:75,veg:true,img:'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=300&q=80'},
    ],
    'Beverages':[
      {id:'b1-5',name:'Filter Coffee',desc:'Traditional South Indian filter coffee with frothy milk',price:40,veg:true,img:'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=300&q=80'},
    ]
  },
  b2:{
    'Cocktails & Mocktails':[
      {id:'b2-1',name:'Tamarind Margarita',desc:'Tangy tamarind juice with lime, salt rim, and a hint of Tajin',price:380,veg:true,img:'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=300&q=80'},
      {id:'b2-2',name:'Kaapi Martini',desc:'South Indian filter coffee espresso martini with vodka and Kahlua',price:420,veg:true,img:'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=300&q=80'},
    ],
    'Bites':[
      {id:'b2-3',name:'Chakna Platter',desc:'Assorted snacks: chivda, peanuts, boondi, and papad to pair with drinks',price:260,veg:true,img:'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=300&q=80'},
    ]
  },
  b3:{
    'Ramen':[
      {id:'b3-1',name:'Tonkotsu Ramen',desc:'Rich pork bone broth with chashu, soft egg, nori, and bamboo shoots',price:580,veg:false,img:'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300&q=80'},
      {id:'b3-2',name:'Shio Ramen',desc:'Delicate salt-based chicken broth with yuzu, chicken, and menma',price:520,veg:false,img:'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300&q=80'},
      {id:'b3-3',name:'Miso Veg Ramen',desc:'White miso broth with tofu, mushrooms, edamame, and corn',price:480,veg:true,img:'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=300&q=80'},
    ],
    'Sides':[
      {id:'b3-4',name:'Gyoza (5 pcs)',desc:'Pan-fried pork and cabbage dumplings with ponzu dipping sauce',price:320,veg:false,img:'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=300&q=80'},
    ]
  },
  b4:{
    'Starters':[
      {id:'b4-1',name:'Antipasto Board',desc:'Prosciutto, salami, marinated olives, giardiniera, and grissini',price:780,veg:false,img:'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=300&q=80'},
    ],
    'Pasta & Pizza':[
      {id:'b4-2',name:'Truffle Mushroom Tagliatelle',desc:'Fresh egg tagliatelle with black truffle paste, mixed mushrooms, and Parmesan',price:680,veg:true,img:'https://images.unsplash.com/photo-1574484284002-952d92456975?w=300&q=80'},
      {id:'b4-3',name:'Nduja Pizza',desc:'Spicy Calabrian pork spread, stracciatella, and chilli honey drizzle',price:720,veg:false,img:'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&q=80'},
    ]
  },
  b5:{
    'Kebabs':[
      {id:'b5-1',name:'Mutton Galouti',desc:'Melt-in-the-mouth minced mutton kebab on fried bread',price:480,veg:false,img:'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&q=80'},
      {id:'b5-2',name:'Paneer Achari Tikka',desc:'Cottage cheese marinated in pickling spices and grilled in tandoor',price:380,veg:true,img:'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=300&q=80'},
    ],
    'Main Course':[
      {id:'b5-3',name:'Butter Chicken',desc:'Classic murgh makhani in silky tomato-cream sauce with kasuri methi',price:380,veg:false,img:'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300&q=80'},
      {id:'b5-4',name:'Dal Tadka',desc:'Yellow lentils tempered with cumin, garlic, and dried red chillies',price:260,veg:true,img:'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=300&q=80'},
    ]
  },
  b6:{
    'Sandwiches':[
      {id:'b6-1',name:'Smoked Chicken Club',desc:'Smoked chicken, avocado, crispy bacon, and chipotle mayo on sourdough',price:420,veg:false,img:'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=300&q=80'},
      {id:'b6-2',name:'Caprese Melt',desc:'Heirloom tomatoes, fresh mozzarella, pesto, and spinach on focaccia',price:360,veg:true,img:'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=300&q=80'},
    ],
    'Salads':[
      {id:'b6-3',name:'Caesar Salad',desc:'Romaine lettuce, house-made Caesar dressing, Parmesan shavings, croutons',price:320,veg:true,img:'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=300&q=80'},
    ]
  },
  h1:{
    'Biryani':[
      {id:'h1-1',name:'Hyderabadi Dum Biryani',desc:'The legendary Hyderabadi biryani — mutton slow-cooked in dum with saffron and rose water',price:380,veg:false,img:'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300&q=80'},
      {id:'h1-2',name:'Veg Dum Biryani',desc:'Fragrant basmati with seasonal vegetables, saffron milk, and fried onions',price:280,veg:true,img:'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300&q=80'},
      {id:'h1-3',name:'Chicken Paradise Biryani',desc:"Paradise Restaurant's signature chicken biryani, unchanged for 75 years",price:320,veg:false,img:'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300&q=80'},
    ],
    'Accompaniments':[
      {id:'h1-4',name:'Mirchi ka Salan',desc:'Hyderabadi chilli curry — a classic biryani side dish',price:120,veg:true,img:'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300&q=80'},
    ]
  },
  h2:{
    'South Indian':[
      {id:'h2-1',name:'Ghee Roast Dosa',desc:'Crispy dosa with generous ghee, served with coconut chutney and tomato chutney',price:120,veg:true,img:'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=300&q=80'},
      {id:'h2-2',name:'Uttapam',desc:'Thick, savory pancake topped with onions, tomatoes, and green chillies',price:100,veg:true,img:'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=300&q=80'},
      {id:'h2-3',name:'Coconut Chutney Platter',desc:'Five varieties of house-made chutneys with fresh idlis',price:160,veg:true,img:'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=300&q=80'},
    ]
  },
  h3:{
    'Kebabs':[
      {id:'h3-1',name:'Boti Kebab',desc:'Tender goat meat marinated in raw papaya and charcoal-grilled',price:420,veg:false,img:'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&q=80'},
      {id:'h3-2',name:'Chicken Reshmi Kebab',desc:'Smooth, creamy chicken kebabs with a golden exterior from the tandoor',price:360,veg:false,img:'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&q=80'},
    ],
    'Curries':[
      {id:'h3-3',name:'Nihari',desc:'Slow-cooked lamb shank stew with garam masala — a Hyderabadi morning classic',price:480,veg:false,img:'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300&q=80'},
    ]
  },
  h4:{
    'Multi-Cuisine':[
      {id:'h4-1',name:'Grilled Salmon',desc:'Atlantic salmon fillet with herb butter, asparagus, and lemon caper sauce',price:780,veg:false,img:'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&q=80'},
      {id:'h4-2',name:'Mezze Platter',desc:'Hummus, baba ganoush, pita, falafel, and a fresh fattoush salad',price:520,veg:true,img:'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=300&q=80'},
    ]
  },
  h5:{
    'Ice Cream':[
      {id:'h5-1',name:'Gulkand Rose',desc:'Rose petal preserve ice cream with pistachios and dried rose petals',price:160,veg:true,img:'https://images.unsplash.com/photo-1567206563114-c179900d9e7a?w=300&q=80'},
      {id:'h5-2',name:'Mango Mastani',desc:'Rich mango ice cream with fresh mango chunks and rabdi',price:180,veg:true,img:'https://images.unsplash.com/photo-1567206563114-c179900d9e7a?w=300&q=80'},
      {id:'h5-3',name:'Belgian Chocolate',desc:'Dark and milk Belgian chocolate blend with brownie chunks',price:200,veg:true,img:'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=300&q=80'},
    ]
  },
  h6:{
    'Chinese':[
      {id:'h6-1',name:'Chilli Chicken Dry',desc:'Crispy chicken tossed in Indo-Chinese chilli sauce with peppers and onions',price:320,veg:false,img:'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300&q=80'},
      {id:'h6-2',name:'Manchow Soup',desc:'Thick, spicy soup with vegetables and crispy fried noodles on top',price:220,veg:true,img:'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=300&q=80'},
    ]
  },
  p1:{
    'Parsi Bawa Specials':[
      {id:'p1-1',name:'Bun Maska',desc:'Soft Irani bun with a thick layer of homemade white butter, a Pune institution',price:60,veg:true,img:'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=300&q=80'},
      {id:'p1-2',name:'Salli Boti',desc:'Slow-cooked mutton in a tangy apricot gravy, topped with crispy potato straws',price:380,veg:false,img:'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300&q=80'},
      {id:'p1-3',name:'Keema Per Eeda',desc:'Spiced minced lamb with eggs baked on top — Parsi comfort food at its finest',price:280,veg:false,img:'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=300&q=80'},
    ],
    'Chai & Coffee':[
      {id:'p1-4',name:'Irani Chai',desc:'Sweet, milky Irani-style tea brewed in the traditional style',price:40,veg:true,img:'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=300&q=80'},
    ]
  },
  p2:{
    'Bakery':[
      {id:'p2-1',name:'Shrewsbury Biscuits',desc:"Kayani's legendary buttery biscuits — a 75-year-old Pune heritage",price:240,veg:true,img:'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&q=80'},
      {id:'p2-2',name:'Mawa Cakes',desc:'Moist, fragrant cakes made with khoya — uniquely Maharashtrian',price:180,veg:true,img:'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&q=80'},
      {id:'p2-3',name:'Plum Cake',desc:'Old-fashioned fruit cake with soaked dried fruits and brandy',price:320,veg:true,img:'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=300&q=80'},
    ]
  },
  p3:{
    'Sandwiches & More':[
      {id:'p3-1',name:'Good Luck Sandwich',desc:'The legendary Pune sandwich — layered with vegetables, cheese, and chutney',price:120,veg:true,img:'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=300&q=80'},
      {id:'p3-2',name:'Keema Pav',desc:'Spicy minced lamb with green peas, served with soft pav and lemon',price:180,veg:false,img:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&q=80'},
    ],
    'Drinks':[
      {id:'p3-3',name:'Lassi (Sweet/Salted)',desc:'Thick, creamy buttermilk drink — Pune style with a hint of cardamom',price:80,veg:true,img:'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=300&q=80'},
    ]
  },
  p4:{
    'Pan-Asian':[
      {id:'p4-1',name:'Pad Thai',desc:'Classic Thai rice noodles with eggs, bean sprouts, peanuts, and lime',price:380,veg:false,img:'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300&q=80'},
      {id:'p4-2',name:'Green Curry',desc:'Aromatic Thai green curry with galangal, lemongrass, and coconut milk',price:420,veg:true,img:'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=300&q=80'},
      {id:'p4-3',name:'Balinese Satay',desc:'Grilled chicken and prawn skewers with Balinese peanut sauce',price:460,veg:false,img:'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&q=80'},
    ]
  },
  p5:{
    'Mastani':[
      {id:'p5-1',name:'Strawberry Mastani',desc:"Pune's signature thick strawberry milkshake topped with ice cream scoops",price:180,veg:true,img:'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=300&q=80'},
      {id:'p5-2',name:'Mango Mastani',desc:'Luscious Alphonso mango milkshake with vanilla ice cream',price:200,veg:true,img:'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=300&q=80'},
      {id:'p5-3',name:'Cold Coffee Mastani',desc:'Strong cold coffee blended with ice cream and chocolate syrup',price:160,veg:true,img:'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=300&q=80'},
    ]
  },
  p6:{
    'Pizza & Pasta':[
      {id:'p6-1',name:'Genovese Pesto Pasta',desc:'Penne with house-made Ligurian basil pesto, pine nuts, and burrata',price:520,veg:true,img:'https://images.unsplash.com/photo-1574484284002-952d92456975?w=300&q=80'},
      {id:'p6-2',name:'Quattro Stagioni',desc:'Four seasons pizza with artichokes, olives, mushrooms, and ham',price:620,veg:false,img:'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&q=80'},
    ],
    'Dolci':[
      {id:'p6-3',name:'Panna Cotta',desc:'Delicate vanilla panna cotta with a berry coulis',price:320,veg:true,img:'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=300&q=80'},
    ]
  }
};

const CATEGORIES = [
  {icon:'🍛',label:'Indian'},
  {icon:'🥢',label:'Chinese'},
  {icon:'🍕',label:'Italian'},
  {icon:'🍔',label:'Fast Food'},
  {icon:'🍰',label:'Desserts'},
  {icon:'☕',label:'Beverages'},
  {icon:'🦐',label:'Seafood'},
  {icon:'🍜',label:'Japanese'},
  {icon:'🌿',label:'Pan-Asian'},
];

// ═══════════════════════════════════════════════════════════════
// SHARED STATE
// ═══════════════════════════════════════════════════════════════
const state = {
  city: 'Delhi',
  page: 'home',
  cart: [],
  user: null,
  currentRest: null,
  restFilter: 'All',
};