// ═══════════════════════════════════════════════════════════════
// NAVIGATION
// ═══════════════════════════════════════════════════════════════
function navigate(page, data) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  const link = document.getElementById('link-' + page);
  if (link) link.classList.add('active');
  state.page = page;
  window.scrollTo(0, 0);
  if (page === 'home') renderHome();
  if (page === 'restaurants') renderRestaurantsPage();
  if (page === 'menu' && data) renderMenuPage(data);
  if (page === 'checkout') renderCheckout();
}

// ═══════════════════════════════════════════════════════════════
// SHARED CARD TEMPLATE
// ═══════════════════════════════════════════════════════════════
function restCard(r) {
  return `
    <div class="rest-card" onclick="navigate('menu',{id:'${r.id}'})">
      <div class="rest-img-wrap">
        <img src="${r.img}" alt="${r.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80'">
        ${r.badge ? `<div class="rest-badge ${r.badge === '20% OFF' || r.badge === '30% OFF' ? 'off' : ''}">${r.badge}</div>` : ''}
      </div>
      <div class="rest-body">
        <div class="rest-name">${r.name}</div>
        <div class="rest-meta">
          <span class="rest-rating">⭐ ${r.rating}</span>
          <span class="rest-dot">•</span>
          <span class="rest-time">🕐 ${r.time} min</span>
          <span class="rest-dot">•</span>
          <span class="rest-cuisine">${r.cuisine}</span>
        </div>
      </div>
    </div>
  `;
}

// ═══════════════════════════════════════════════════════════════
// CART
// ═══════════════════════════════════════════════════════════════
function findDish(id) {
  for (const menu of Object.values(MENUS)) {
    for (const dishes of Object.values(menu)) {
      const d = dishes.find(d => d.id === id);
      if (d) return d;
    }
  }
  return null;
}

// Persist cart to localStorage so checkout.html can read it
function saveCart() {
  try { localStorage.setItem('swadesh_cart', JSON.stringify(state.cart)); }
  catch(e) { console.warn('saveCart error:', e); }
}

function addToCart(dishId) {
  const dish = findDish(dishId);
  if (!dish) return;
  const existing = state.cart.find(c => c.id === dishId);
  if (existing) { existing.qty++; }
  else { state.cart.push({ ...dish, qty: 1 }); }
  saveCart();
  updateCartUI();
  refreshMenuItemUI(dishId);
  showToast(`${dish.name} added to cart`);
}

function decrementCart(dishId) {
  const idx = state.cart.findIndex(c => c.id === dishId);
  if (idx === -1) return;
  state.cart[idx].qty--;
  if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
  saveCart();
  updateCartUI();
  refreshMenuItemUI(dishId);
}

function refreshMenuItemUI(dishId) {
  const el = document.getElementById('mitem-' + dishId);
  if (!el) return;
  const dish = findDish(dishId);
  const cartItem = state.cart.find(c => c.id === dishId);
  const qty = cartItem ? cartItem.qty : 0;
  const footer = el.querySelector('.menu-item-footer');
  footer.innerHTML = `
    <div class="menu-item-price">₹${dish.price} <span>per serving</span></div>
    ${qty === 0
      ? `<button class="add-btn" onclick="addToCart('${dishId}')">+ Add</button>`
      : `<div class="qty-ctrl">
          <button class="qty-btn" onclick="decrementCart('${dishId}')">−</button>
          <span class="qty-val">${qty}</span>
          <button class="qty-btn" onclick="addToCart('${dishId}')">+</button>
         </div>`
    }
  `;
}

function updateCartUI() {
  const total = state.cart.reduce((s, c) => s + c.price * c.qty, 0);
  const count = state.cart.reduce((s, c) => s + c.qty, 0);
  const badge = document.getElementById('cart-count');
  if (count > 0) { badge.textContent = count; badge.style.display = 'flex'; }
  else badge.style.display = 'none';
  const body = document.getElementById('cart-body');
  if (!state.cart.length) {
    body.innerHTML = `<div class="cart-empty"><div class="cart-empty-icon">🛒</div><p>Your cart is empty</p><p style="font-size:13px;margin-top:8px;color:var(--text3)">Add delicious items to get started</p></div>`;
    document.getElementById('cart-footer').style.display = 'none';
    return;
  }
  body.innerHTML = state.cart.map(item => `
    <div class="cart-item">
      <img class="cart-item-img" src="${item.img}" alt="${item.name}" onerror="this.src='https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=100&q=60'">
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">₹${item.price} × ${item.qty} = ₹${item.price * item.qty}</div>
      </div>
      <div class="cart-item-qty">
        <button class="cq-btn" onclick="decrementCart('${item.id}')">−</button>
        <span class="cq-val">${item.qty}</span>
        <button class="cq-btn" onclick="addToCart('${item.id}')">+</button>
      </div>
    </div>
  `).join('');
  document.getElementById('cart-subtotal').textContent = '₹' + total;
  document.getElementById('cart-total-price').textContent = '₹' + total;
  document.getElementById('cart-footer').style.display = 'block';
}

function toggleCart() {
  document.getElementById('cart-overlay').classList.toggle('open');
  document.getElementById('cart-drawer').classList.toggle('open');
  updateCartUI();
}

function goCheckout() {
  if (!state.user) { openAuth('login'); showToast('Please login to continue'); return; }
  toggleCart();
  navigate('checkout');
}

// ═══════════════════════════════════════════════════════════════
// SEARCH
// ═══════════════════════════════════════════════════════════════
function handleNavSearch(val) {
  if (!val.trim()) return;
  doSearch(val);
}

function handleHeroSearch() {}

function doHeroSearch() {
  const val = document.getElementById('hero-search').value;
  if (val.trim()) { doSearch(val); navigate('restaurants'); }
}

function doSearch(query) {
  query = query.toLowerCase();
  let rests = RESTAURANTS[state.city].filter(r =>
    r.name.toLowerCase().includes(query) || r.cuisine.toLowerCase().includes(query)
  );
  if (state.page === 'restaurants') {
    const el = document.getElementById('rest-page-grid');
    if (!rests.length) {
      el.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><div class="empty-icon">🔍</div><div class="empty-title">No results found</div><div class="empty-sub">Try searching for a different restaurant or dish</div></div>`;
    } else {
      el.innerHTML = rests.map(r => restCard(r)).join('');
    }
  }
  if (state.page === 'home') {
    const el = document.getElementById('featured-grid');
    if (el) el.innerHTML = rests.map(r => restCard(r)).join('');
  }
}

function filterCuisine(cuisine) {
  navigate('restaurants');
  setTimeout(() => { filterRestaurants(cuisine, document.querySelector(`.filter-chip[onclick*="${cuisine}"]`)); }, 100);
}

// ═══════════════════════════════════════════════════════════════
// CITY
// ═══════════════════════════════════════════════════════════════
function toggleCityModal() {
  const modal = document.getElementById('city-modal');
  const backdrop = document.getElementById('city-backdrop');
  const btn = document.querySelector('.city-sel');
  const isOpen = modal.classList.toggle('open');
  backdrop.style.display = isOpen ? 'block' : 'none';
  if (isOpen) {
    const rect = btn.getBoundingClientRect();
    modal.style.top = (rect.bottom + 8) + 'px';
    modal.style.left = rect.left + 'px';
    modal.style.transform = 'none';
    modal.innerHTML = `<div class="city-modal-title">Choose City</div>` + CITIES.map(c => `
      <div class="city-opt ${c === state.city ? 'active' : ''}" onclick="selectCity('${c}')">
        ${c === state.city ? '✓ ' : ''} ${c}
      </div>
    `).join('');
  }
}

function closeCityModal() {
  document.getElementById('city-modal').classList.remove('open');
  document.getElementById('city-backdrop').style.display = 'none';
}

function selectCity(city) {
  state.city = city;
  state.restFilter = 'All';
  document.querySelectorAll('#city-label, #featured-city, #rest-page-city').forEach(el => {
    el.textContent = city;
  });
  closeCityModal();
  document.querySelectorAll('#rest-filters .filter-chip').forEach(c => c.classList.remove('active'));
  const allChip = document.querySelector('#rest-filters .filter-chip');
  if (allChip) allChip.classList.add('active');
  if (state.page === 'home') renderHome();
  if (state.page === 'restaurants') renderRestaurantsPage();
  showToast('📍 Location set to ' + city);
}

// ═══════════════════════════════════════════════════════════════
// AUTH
// ═══════════════════════════════════════════════════════════════
let authMode = 'login';

function openAuth(mode) {
  authMode = mode;
  const modal = document.getElementById('auth-modal');
  modal.classList.add('open');
  renderAuthForm();
}

function closeAuth() {
  document.getElementById('auth-modal').classList.remove('open');
}

function renderAuthForm() {
  const isLogin = authMode === 'login';
  document.getElementById('auth-title').textContent = isLogin ? 'Welcome back!' : 'Join Swadesh!';
  document.getElementById('auth-sub').textContent = isLogin ? 'Login to continue ordering' : 'Create your account';
  document.getElementById('auth-body').innerHTML = `
    ${!isLogin ? `<div class="form-group"><label class="form-label">Full Name</label><input class="form-input" type="text" id="auth-name" placeholder="Your name"></div>` : ''}
    <div class="form-group"><label class="form-label">Email</label><input class="form-input" type="email" id="auth-email" placeholder="you@example.com"></div>
    <div class="form-group"><label class="form-label">Password</label><input class="form-input" type="password" id="auth-pass" placeholder="••••••••"></div>
    <button class="form-btn" onclick="${isLogin ? 'doLogin()' : 'doSignup()'}">
      ${isLogin ? 'Login →' : 'Create Account →'}
    </button>
    <div class="modal-switch">
      ${isLogin ? `Don't have an account? <a onclick="openAuth('signup')">Sign Up</a>` : `Already have an account? <a onclick="openAuth('login')">Login</a>`}
    </div>
  `;
}

// 🔐 LOGIN
function doLogin() {
  const email = document.getElementById('auth-email').value;
  const pass = document.getElementById('auth-pass').value;

  if (!email || !pass) {
    showToast('Please fill all fields');
    return;
  }

  fetch('http://192.168.29.251:5000/api/auth/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({ email: email, password: pass })
})
.then(res => res.json())
.then(data => {
  if (data.success) {
    localStorage.setItem('token', data.token);
    loginUser(data.user.name, data.user.email);
    closeAuth();
    showToast('Welcome back, ' + data.user.name + '! 👋');
  } else {
    showToast(data.message || 'Invalid email or password');
  }
})
.catch(err => { showToast('Cannot connect to server'); console.error('Error:', err); });
} // ← closes doLogin


// 🆕 SIGNUP
function doSignup() {
  const name = document.getElementById('auth-name').value;
  const email = document.getElementById('auth-email').value;
  const pass = document.getElementById('auth-pass').value;

  if (!name || !email || !pass) {
    showToast('Please fill all fields');
    return;
  }

  fetch('http://192.168.29.251:5000/api/auth/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ name: name, email: email, password: pass })
  })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        loginUser(name, email);
        closeAuth();
        showToast('Welcome to Swadesh, ' + name + ' 🎉');
      } else {
        showToast(data.message || 'Signup failed');
      }
    })
    .catch(err => {
      console.error(err);
      showToast('Server error');
    });
}

function loginUser(name, email) {
  state.user = { name, email };
  document.getElementById('auth-btns').style.display = 'none';
  document.getElementById('profile-area').style.display = 'flex';
  document.getElementById('profile-name').textContent = name.split(' ')[0];
  document.getElementById('profile-avatar').textContent = name[0].toUpperCase();
}

function logout() {
  state.user = null;
  state.cart = [];
  saveCart();
  updateCartUI();
  document.getElementById('auth-btns').style.display = 'flex';
  document.getElementById('profile-area').style.display = 'none';
  document.getElementById('profile-dropdown').classList.remove('open');
  showToast('Logged out successfully');
}

function toggleProfileMenu() {
  document.getElementById('profile-dropdown').classList.toggle('open');
}

// ═══════════════════════════════════════════════════════════════
// TOAST
// ═══════════════════════════════════════════════════════════════
let toastTimer;
function showToast(msg) {
  clearTimeout(toastTimer);
  const toast = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  toast.classList.add('show');
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}