// ===== EMIKART - MAIN SCRIPT =====
// All products, auth, EMI calculations, and UI logic

// ===== PRODUCT DATA =====
const PRODUCTS = [
  {
    id: 1, name: "iPhone 15 Pro Max", category: "Smartphones",
    brand: "Apple", price: 159900, originalPrice: 179900,
    emoji: "📱", rating: 4.8, reviews: 2341,
    badge: "Bestseller",
    features: ["A17 Pro chip", "48MP camera", "Titanium design", "USB-C port"],
    description: "The most powerful iPhone ever with a titanium frame and the all-new A17 Pro chip."
  },
  {
    id: 2, name: "Samsung Galaxy S24 Ultra", category: "Smartphones",
    brand: "Samsung", price: 134999, originalPrice: 149999,
    emoji: "📱", rating: 4.7, reviews: 1876,
    badge: "Hot",
    features: ["Snapdragon 8 Gen 3", "200MP camera", "S Pen included", "6.8\" AMOLED"],
    description: "Samsung's flagship with an integrated S Pen and the most advanced AI features."
  },
  {
    id: 3, name: "Sony WH-1000XM5", category: "Audio",
    brand: "Sony", price: 29990, originalPrice: 34990,
    emoji: "🎧", rating: 4.9, reviews: 5621,
    badge: "Top Rated",
    features: ["Industry-best ANC", "30hr battery", "Auto NC Optimizer", "Multipoint connect"],
    description: "The industry-leading noise cancelling headphones with exceptional sound quality."
  },
  {
    id: 4, name: "MacBook Air M3", category: "Laptops",
    brand: "Apple", price: 114900, originalPrice: 124900,
    emoji: "💻", rating: 4.9, reviews: 3102,
    badge: "New",
    features: ["M3 chip", "18hr battery", "15.3\" Liquid Retina", "8GB unified memory"],
    description: "Supercharged by M3, MacBook Air is faster and more capable than ever."
  },
  {
    id: 5, name: "OnePlus 12R", category: "Smartphones",
    brand: "OnePlus", price: 39999, originalPrice: 44999,
    emoji: "📱", rating: 4.6, reviews: 987,
    badge: "Value Pick",
    features: ["Snapdragon 8 Gen 2", "50MP camera", "5500mAh battery", "100W charging"],
    description: "Flagship performance at a mid-range price with the fastest charging on the market."
  },
  {
    id: 6, name: "LG C3 OLED 55\"", category: "TVs",
    brand: "LG", price: 139999, originalPrice: 159999,
    emoji: "📺", rating: 4.8, reviews: 1450,
    badge: "Editor's Choice",
    features: ["OLED evo panel", "120Hz refresh", "Dolby Vision IQ", "4 HDMI 2.1 ports"],
    description: "The gold standard of OLED TVs with stunning picture quality and game-ready features."
  },
  {
    id: 7, name: "iPad Pro M4 11\"", category: "Tablets",
    brand: "Apple", price: 99900, originalPrice: 109900,
    emoji: "📱", rating: 4.7, reviews: 876,
    badge: "New",
    features: ["M4 chip", "Ultra Retina XDR", "5G ready", "Face ID"],
    description: "The thinnest Apple product ever, powered by the incredible M4 chip."
  },
  {
    id: 8, name: "Dyson V15 Detect", category: "Appliances",
    brand: "Dyson", price: 59900, originalPrice: 69900,
    emoji: "🔌", rating: 4.6, reviews: 2340,
    badge: "Popular",
    features: ["Laser dust detection", "60min runtime", "HEPA filtration", "LCD screen"],
    description: "Scientifically proven to find and remove more dust than any other cordless vacuum."
  },
  {
    id: 9, name: "Dell XPS 15 OLED", category: "Laptops",
    brand: "Dell", price: 189990, originalPrice: 209990,
    emoji: "💻", rating: 4.7, reviews: 654,
    badge: "Premium",
    features: ["Intel Core i9", "OLED touch display", "32GB RAM", "NVIDIA RTX 4070"],
    description: "The benchmark for premium Windows laptops with a gorgeous OLED display."
  },
  {
    id: 10, name: "Bose QuietComfort Ultra", category: "Audio",
    brand: "Bose", price: 35990, originalPrice: 39990,
    emoji: "🎧", rating: 4.8, reviews: 1234,
    badge: "Award Winner",
    features: ["Immersive audio", "24hr battery", "CustomTune tech", "EarCushion kit"],
    description: "Bose's best-ever noise cancellation with Immersive Audio for a concert-like experience."
  },
  {
    id: 11, name: "Samsung 65\" QLED 4K", category: "TVs",
    brand: "Samsung", price: 89990, originalPrice: 109990,
    emoji: "📺", rating: 4.6, reviews: 2100,
    badge: "Hot Deal",
    features: ["Quantum Dot tech", "Neo Quantum 4K", "Motion Xcelerator 120", "SmartThings hub"],
    description: "Next-gen QLED with Quantum Matrix Technology for deeper contrast and vivid color."
  },
  {
    id: 12, name: "GoPro Hero 12 Black", category: "Cameras",
    brand: "GoPro", price: 39500, originalPrice: 44500,
    emoji: "📷", rating: 4.7, reviews: 1876,
    badge: "Adventure Ready",
    features: ["5.3K video", "Waterproof 10m", "HyperSmooth 6.0", "27MP photos"],
    description: "The most capable GoPro ever with best-in-class stabilization and stunning 5.3K video."
  }
];

// ===== EMI INTEREST RATES BY BANK =====
const DEFAULT_RATE = 14; // Annual interest rate %

// ===== UTILITY FUNCTIONS =====

// Format currency in INR
function formatINR(amount) {
  return '₹' + amount.toLocaleString('en-IN');
}

// Calculate EMI using standard formula: EMI = P × r × (1+r)^n / ((1+r)^n - 1)
function calculateEMI(principal, annualRate, months) {
  if (annualRate === 0) return principal / months;
  const r = annualRate / 100 / 12; // Monthly interest rate
  const emi = principal * r * Math.pow(1 + r, months) / (Math.pow(1 + r, months) - 1);
  return emi;
}

// Get star rating HTML
function getStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  let stars = '★'.repeat(full);
  if (half) stars += '½';
  return stars;
}

// Get discount percentage
function getDiscount(original, current) {
  return Math.round((1 - current / original) * 100);
}

// Show toast notification
function showToast(message, type = 'info') {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = '';
  const icon = type === 'success' ? '✓' : type === 'error' ? '✗' : 'ℹ';
  toast.innerHTML = `<span>${icon}</span> ${message}`;
  toast.className = `toast toast-${type} show`;
  setTimeout(() => toast.classList.remove('show'), 3200);
}

// ===== AUTH FUNCTIONS =====

// Get all registered users
function getUsers() {
  return JSON.parse(localStorage.getItem('emikart_users') || '[]');
}

// Save users
function saveUsers(users) {
  localStorage.setItem('emikart_users', JSON.stringify(users));
}

// Get current logged-in user
function getCurrentUser() {
  return JSON.parse(localStorage.getItem('emikart_current_user') || 'null');
}

// Login user
function loginUser(user) {
  localStorage.setItem('emikart_current_user', JSON.stringify(user));
}

// Logout user
function logoutUser() {
  localStorage.removeItem('emikart_current_user');
}

// Validate email format
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Validate password (min 6 chars)
function isValidPassword(password) {
  return password.length >= 6;
}

// ===== UPDATE NAV FOR AUTH STATE =====
function updateNav() {
  const user = getCurrentUser();
  const loginLink = document.getElementById('nav-login-link');
  const userArea = document.getElementById('nav-user-area');

  if (!loginLink && !userArea) return;

  if (user) {
    // Show user avatar and name
    if (loginLink) loginLink.style.display = 'none';
    if (userArea) {
      userArea.style.display = 'flex';
      const initials = user.name ? user.name.slice(0, 2).toUpperCase() : user.email.slice(0, 2).toUpperCase();
      document.getElementById('nav-avatar').textContent = initials;
      document.getElementById('nav-user-name').textContent = user.name || user.email.split('@')[0];
    }
  } else {
    if (loginLink) loginLink.style.display = '';
    if (userArea) userArea.style.display = 'none';
  }
}

// ===== PRODUCT CARD RENDERER =====
function renderProductCard(product) {
  const emi3 = calculateEMI(product.price, DEFAULT_RATE, 3);
  const discount = getDiscount(product.originalPrice, product.price);

  return `
    <div class="product-card animate-in" onclick="openProduct(${product.id})">
      ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
      <div class="product-img">${product.emoji}</div>
      <div class="product-body">
        <div class="product-category">${product.category}</div>
        <div class="product-name">${product.name}</div>
        <div class="product-rating">
          ${getStars(product.rating)} <span>${product.rating} (${product.reviews.toLocaleString()})</span>
        </div>
        <div class="product-price">
          <span class="price-current">${formatINR(product.price)}</span>
          <span class="price-original">${formatINR(product.originalPrice)}</span>
          <span class="price-off">-${discount}%</span>
        </div>
        <div class="product-emi">EMI from <strong>${formatINR(Math.round(emi3))}/mo</strong></div>
        <div class="product-actions">
          <button class="btn btn-primary" onclick="event.stopPropagation(); openEMIModal(${product.id})">
            💳 EMI
          </button>
          <button class="btn btn-success" onclick="event.stopPropagation(); buyNow(${product.id})">
            Buy
          </button>
        </div>
      </div>
    </div>
  `;
}

// ===== EMI MODAL =====
let currentEMIProduct = null;

function openEMIModal(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  // Check if user is logged in
  const user = getCurrentUser();
  if (!user) {
    showToast('Please login to view EMI options', 'error');
    setTimeout(() => window.location.href = 'login.html', 1200);
    return;
  }

  currentEMIProduct = product;

  // Fill modal header
  document.getElementById('emi-product-emoji').textContent = product.emoji;
  document.getElementById('emi-product-name').textContent = product.name;
  document.getElementById('emi-product-price').textContent = formatINR(product.price);

  // Set default values
  document.getElementById('emi-price').value = product.price;
  document.getElementById('emi-rate').value = DEFAULT_RATE;
  document.getElementById('emi-months').value = 12;

  // Select 12 months plan by default
  document.querySelectorAll('.emi-plan-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelector('[data-months="12"]')?.classList.add('active');

  // Calculate and show
  updateEMIResult();

  // Show modal
  document.getElementById('emi-modal').classList.add('active');
}

function closeEMIModal() {
  document.getElementById('emi-modal').classList.remove('active');
}

function selectEMIPlan(months) {
  document.getElementById('emi-months').value = months;
  document.querySelectorAll('.emi-plan-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelector(`[data-months="${months}"]`)?.classList.add('active');
  updateEMIResult();
}

function updateEMIResult() {
  const price = parseFloat(document.getElementById('emi-price').value) || 0;
  const rate = parseFloat(document.getElementById('emi-rate').value) || 0;
  const months = parseInt(document.getElementById('emi-months').value) || 12;

  const emi = calculateEMI(price, rate, months);
  const totalAmount = emi * months;
  const totalInterest = totalAmount - price;

  document.getElementById('emi-monthly-result').textContent = formatINR(Math.round(emi));
  document.getElementById('emi-total-amount').textContent = formatINR(Math.round(totalAmount));
  document.getElementById('emi-total-interest').textContent = formatINR(Math.round(totalInterest));
  document.getElementById('emi-months-result').textContent = months + ' months';
}

// ===== BUY NOW (DUMMY) =====
function buyNow(productId) {
  const user = getCurrentUser();
  if (!user) {
    showToast('Please login to buy', 'error');
    setTimeout(() => window.location.href = 'login.html', 1200);
    return;
  }
  const product = PRODUCTS.find(p => p.id === productId);
  showToast(`🎉 ${product.name} added to your order!`, 'success');
}

// ===== NAVIGATE TO PRODUCT PAGE =====
function openProduct(productId) {
  window.location.href = `product.html?id=${productId}`;
}

// ===== SEARCH / FILTER =====
let activeCategory = 'All';
let searchQuery = '';

function filterProducts() {
  return PRODUCTS.filter(p => {
    const matchCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });
}

function renderProducts() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  const filtered = filterProducts();
  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1">
        <div class="icon">🔍</div>
        <h3>No products found</h3>
        <p>Try searching for something else or clear the filter.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(renderProductCard).join('');
}

// ===== INITIALIZE INDEX PAGE =====
function initIndexPage() {
  updateNav();

  // Search input in hero
  const heroSearch = document.getElementById('hero-search');
  if (heroSearch) {
    heroSearch.addEventListener('input', e => {
      searchQuery = e.target.value;
      // Sync with nav search
      const navSearch = document.getElementById('nav-search-input');
      if (navSearch) navSearch.value = searchQuery;
      renderProducts();
    });
  }

  // Nav search
  const navSearch = document.getElementById('nav-search-input');
  if (navSearch) {
    navSearch.addEventListener('input', e => {
      searchQuery = e.target.value;
      if (heroSearch) heroSearch.value = searchQuery;
      renderProducts();
    });
  }

  // Category filter chips
  document.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      activeCategory = chip.dataset.category;
      renderProducts();
    });
  });

  // EMI modal inputs
  ['emi-price', 'emi-rate', 'emi-months'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', updateEMIResult);
  });

  // Close modal on overlay click
  const modal = document.getElementById('emi-modal');
  if (modal) {
    modal.addEventListener('click', e => {
      if (e.target === modal) closeEMIModal();
    });
  }

  // Logout button
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      logoutUser();
      showToast('Logged out successfully', 'info');
      setTimeout(() => location.reload(), 800);
    });
  }

  renderProducts();
}

// ===== INITIALIZE LOGIN PAGE =====
function initLoginPage() {
  const loginForm = document.getElementById('login-form');
  const signupForm = document.getElementById('signup-form');

  // Tab switching
  document.querySelectorAll('.auth-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const target = tab.dataset.tab;
      document.querySelectorAll('.auth-panel').forEach(p => p.classList.remove('active'));
      document.getElementById(`${target}-panel`).classList.add('active');
    });
  });

  // Login submit
  if (loginForm) {
    loginForm.addEventListener('submit', e => {
      e.preventDefault();
      const email = document.getElementById('login-email').value.trim();
      const password = document.getElementById('login-password').value;
      const errorEl = document.getElementById('login-error');

      // Validation
      if (!email || !password) {
        showAuthError(errorEl, 'Please fill in all fields.');
        return;
      }

      if (!isValidEmail(email)) {
        showAuthError(errorEl, 'Please enter a valid email address.');
        return;
      }

      // Check credentials
      const users = getUsers();
      const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);

      if (!user) {
        showAuthError(errorEl, 'Incorrect email or password. Please try again.');
        return;
      }

      // Success
      errorEl.classList.remove('show');
      loginUser(user);
      showAuthSuccess(document.getElementById('login-success'), `Welcome back, ${user.name || email.split('@')[0]}!`);
      setTimeout(() => window.location.href = 'index.html', 1000);
    });
  }

  // Signup submit
  if (signupForm) {
    signupForm.addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('signup-name').value.trim();
      const email = document.getElementById('signup-email').value.trim();
      const password = document.getElementById('signup-password').value;
      const confirm = document.getElementById('signup-confirm').value;
      const errorEl = document.getElementById('signup-error');

      // Validations
      if (!name || !email || !password || !confirm) {
        showAuthError(errorEl, 'Please fill in all fields.');
        return;
      }

      if (!isValidEmail(email)) {
        showAuthError(errorEl, 'Please enter a valid email address.');
        return;
      }

      if (!isValidPassword(password)) {
        showAuthError(errorEl, 'Password must be at least 6 characters long.');
        return;
      }

      if (password !== confirm) {
        showAuthError(errorEl, 'Passwords do not match.');
        return;
      }

      // Check if email already exists
      const users = getUsers();
      if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
        showAuthError(errorEl, 'An account with this email already exists.');
        return;
      }

      // Save new user
      const newUser = { name, email, password, createdAt: new Date().toISOString() };
      users.push(newUser);
      saveUsers(users);
      loginUser(newUser);

      errorEl.classList.remove('show');
      showAuthSuccess(document.getElementById('signup-success'), `Account created! Welcome, ${name}!`);
      setTimeout(() => window.location.href = 'index.html', 1000);
    });
  }
}

function showAuthError(el, msg) {
  el.textContent = msg;
  el.classList.add('show');
}

function showAuthSuccess(el, msg) {
  el.textContent = msg;
  el.classList.add('show');
}

// ===== INITIALIZE PRODUCT DETAIL PAGE =====
function initProductPage() {
  updateNav();

  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'));
  const product = PRODUCTS.find(p => p.id === id);

  if (!product) {
    document.getElementById('product-content').innerHTML = `
      <div class="empty-state" style="padding:6rem 2rem">
        <div class="icon">😕</div>
        <h3>Product not found</h3>
        <p><a href="index.html" style="color:var(--accent)">← Back to products</a></p>
      </div>
    `;
    return;
  }

  // Set page title
  document.title = `${product.name} — EMIKart`;

  const discount = getDiscount(product.originalPrice, product.price);

  // Build EMI table rows for 3, 6, 9, 12 months
  const emiRows = [3, 6, 9, 12].map(months => {
    const emi = calculateEMI(product.price, DEFAULT_RATE, months);
    const total = emi * months;
    const interest = total - product.price;
    return `
      <tr>
        <td>${months} months</td>
        <td class="highlight">${formatINR(Math.round(emi))}/mo</td>
        <td>${formatINR(Math.round(interest))}</td>
        <td>${formatINR(Math.round(total))}</td>
        <td><button class="btn btn-primary" style="font-size:0.78rem;padding:0.4rem 0.9rem" onclick="choosePlan(${months})">Choose</button></td>
      </tr>
    `;
  }).join('');

  document.getElementById('product-content').innerHTML = `
    <div class="product-detail">
      <a href="index.html" class="back-link">← Back to Products</a>

      <div class="product-detail-grid">
        <div class="detail-img-box">${product.emoji}</div>

        <div class="detail-info">
          <div class="detail-brand">${product.brand} · ${product.category}</div>
          <h1 class="detail-name">${product.name}</h1>
          <div class="detail-rating">
            ${getStars(product.rating)} <span>${product.rating} · ${product.reviews.toLocaleString()} reviews</span>
          </div>
          <p style="color:var(--text-muted);font-size:0.95rem">${product.description}</p>

          <div class="detail-price-box">
            <div class="detail-price-row" style="margin-bottom:0.5rem">
              <span class="detail-current-price">${formatINR(product.price)}</span>
              <span class="detail-original">${formatINR(product.originalPrice)}</span>
              <span class="detail-off">-${discount}% OFF</span>
            </div>
            <div style="font-size:0.82rem;color:var(--text-muted)">
              EMI from <strong style="color:var(--accent)">${formatINR(Math.round(calculateEMI(product.price, DEFAULT_RATE, 12)))}/month</strong> · No-cost EMI available on select cards
            </div>
          </div>

          <ul class="detail-features">
            ${product.features.map(f => `<li>${f}</li>`).join('')}
          </ul>

          <div class="detail-actions">
            <button class="btn btn-primary" onclick="openEMIModalDetail(${product.id})">💳 Buy with EMI</button>
            <button class="btn btn-success" onclick="buyNow(${product.id})">⚡ Buy Now</button>
          </div>
        </div>
      </div>

      <!-- EMI Plans Table -->
      <div class="emi-table-section">
        <div class="emi-table-header">
          <h3>📊 EMI Plans @ ${DEFAULT_RATE}% Annual Interest</h3>
          <p style="font-size:0.85rem;color:var(--text-muted);margin-top:0.3rem">Choose the plan that fits your budget</p>
        </div>
        <table class="emi-table">
          <thead>
            <tr>
              <th>Tenure</th>
              <th>Monthly EMI</th>
              <th>Total Interest</th>
              <th>Total Payment</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>${emiRows}</tbody>
        </table>
      </div>
    </div>
  `;

  // Logout
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      logoutUser();
      window.location.href = 'login.html';
    });
  }
}

function openEMIModalDetail(id) {
  // Redirect to main page with EMI modal
  window.location.href = `index.html?emi=${id}`;
}

function choosePlan(months) {
  const user = getCurrentUser();
  if (!user) {
    showToast('Please login first', 'error');
    setTimeout(() => window.location.href = 'login.html', 1000);
    return;
  }
  showToast(`✅ ${months}-month EMI plan selected!`, 'success');
}

// ===== AUTO-DETECT PAGE & INIT =====
document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;

  if (page === 'index') initIndexPage();
  else if (page === 'login') initLoginPage();
  else if (page === 'product') initProductPage();

  // Check if we should auto-open EMI modal (from product page redirect)
  if (page === 'index') {
    const params = new URLSearchParams(window.location.search);
    const emiId = params.get('emi');
    if (emiId) {
      setTimeout(() => openEMIModal(parseInt(emiId)), 500);
    }
  }
});
