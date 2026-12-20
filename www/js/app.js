// ===== Konfigurasi Supabase =====
const SUPABASE_URL = 'https://ssgvzctbmdvcnsnxzknm.supabase.co';
const SUPABASE_KEY = 'sb_publishable_XKjGCRZ7dKzjPaPKsK9SkA_tjoPLO9X';
const sb = (window.supabase && typeof window.supabase.createClient === 'function')
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY)
  : null;

(function migrateLegacyStorage() {
  const map = [
    ['taniyog_v3_products', 'tanilur_v3_products'],
    ['taniyog_v3_orders', 'tanilur_v3_orders'],
    ['taniyog_v3_cart', 'tanilur_v3_cart'],
    ['taniyog_v3_users', 'tanilur_v3_users'],
    ['taniyog_theme', 'tanilur_theme']
  ];
  map.forEach(([oldKey, newKey]) => {
    try {
      if (localStorage.getItem(newKey) === null && localStorage.getItem(oldKey) !== null) {
        localStorage.setItem(newKey, localStorage.getItem(oldKey));
      }
    } catch (e) {}
  });
})();

const STORAGE = {
  session: 'tanilur_v4_session',
  users: 'tanilur_v4_users',
  products: 'tanilur_v4_products',
  orders: 'tanilur_v4_orders',
  cart: 'tanilur_v4_cart',
  aiChat: 'tanilur_v4_ai_chat',
  theme: 'tanilur_theme'
};

const SEED_PRODUCTS = [
  { id: 'p1', name: 'Cabai Merah Keriting', category: 'sayur', categories: ['sayur', 'bumbu'], producer: 'Pak Ahmad', area: 'Klaten', price: 34500, stock: 42, unit: 'kg', organic: true, status: 'approved', owner_id: 'seed', desc: 'Cabai segar panen harian, pedas alami.' },
  { id: 'p2', name: 'Tomat Ceri Organik', category: 'sayur', categories: ['sayur', 'buah'], producer: 'Bu Sari', area: 'Magelang', price: 28000, stock: 18, unit: 'kg', organic: true, status: 'approved', owner_id: 'seed', desc: 'Tomat ceri manis, tanpa pestisida.' },
  { id: 'p3', name: 'Kentang Dieng', category: 'sayur', categories: ['sayur'], producer: 'Pak Budi', area: 'Wonosobo', price: 15000, stock: 80, unit: 'kg', organic: false, status: 'approved', owner_id: 'seed', desc: 'Kentang dataran tinggi, tekstur renyah.' },
  { id: 'p4', name: 'Bawang Merah Brebes', category: 'bumbu', categories: ['bumbu'], producer: 'Pak Joko', area: 'Brebes', price: 22000, stock: 55, unit: 'kg', organic: false, status: 'approved', owner_id: 'seed', desc: 'Bawang merah premium dari Brebes.' },
  { id: 'p5', name: 'Bayam Hijau', category: 'sayur', categories: ['sayur'], producer: 'Bu Rina', area: 'Sleman', price: 7000, stock: 30, unit: 'ikat', organic: true, status: 'approved', owner_id: 'seed', desc: 'Bayam segar organik.' },
  { id: 'p6', name: 'Jagung Manis', category: 'sayur', categories: ['sayur', 'biji'], producer: 'Pak Dedi', area: 'Boyolali', price: 8000, stock: 100, unit: 'kg', organic: false, status: 'approved', owner_id: 'seed', desc: 'Jagung manis siap rebus.' },
  { id: 'p7', name: 'Padi IR64', category: 'biji', categories: ['biji'], producer: 'Bu Wati', area: 'Karawang', price: 6500, stock: 200, unit: 'kg', organic: false, status: 'approved', owner_id: 'seed', desc: 'Beras IR64 kualitas baik.' },
  { id: 'p8', name: 'Kacang Tanah', category: 'biji', categories: ['biji'], producer: 'Pak Hadi', area: 'Grobogan', price: 16000, stock: 40, unit: 'kg', organic: false, status: 'approved', owner_id: 'seed', desc: 'Kacang tanah kupas / kulit.' },
  { id: 'p9', name: 'Pisang Cavendish', category: 'buah', categories: ['buah'], producer: 'Pak Rudi', area: 'Lumajang', price: 12000, stock: 60, unit: 'kg', organic: false, status: 'approved', owner_id: 'seed', desc: 'Pisang matang pohon.' },
  { id: 'p10', name: 'Jeruk Siam', category: 'buah', categories: ['buah'], producer: 'Bu Lina', area: 'Garut', price: 18000, stock: 45, unit: 'kg', organic: true, status: 'approved', owner_id: 'seed', desc: 'Jeruk siam manis segar.' },
  { id: 'p11', name: 'Wortel Berastagi', category: 'sayur', categories: ['sayur'], producer: 'Pak Yanto', area: 'Karo', price: 12000, stock: 65, unit: 'kg', organic: false, status: 'approved', owner_id: 'seed', desc: 'Wortel segar berwarna cerah dan kaya nutrisi.' },
  { id: 'p12', name: 'Brokoli Segar', category: 'sayur', categories: ['sayur'], producer: 'Bu Ningsih', area: 'Bandung', price: 19000, stock: 28, unit: 'kg', organic: true, status: 'approved', owner_id: 'seed', desc: 'Brokoli segar pilihan dari kebun petani.' },
  { id: 'p13', name: 'Timun Lokal', category: 'sayur', categories: ['sayur', 'buah'], producer: 'Pak Arif', area: 'Sleman', price: 6500, stock: 50, unit: 'kg', organic: false, status: 'approved', owner_id: 'seed', desc: 'Timun segar untuk lalapan dan acar.' },
  { id: 'p14', name: 'Terong Ungu', category: 'sayur', categories: ['sayur', 'buah'], producer: 'Bu Rukmini', area: 'Bantul', price: 9000, stock: 35, unit: 'kg', organic: false, status: 'approved', owner_id: 'seed', desc: 'Terong ungu segar hasil panen lokal.' },
  { id: 'p15', name: 'Apel Malang', category: 'buah', categories: ['buah'], producer: 'Pak Hendra', area: 'Malang', price: 24000, stock: 40, unit: 'kg', organic: false, status: 'approved', owner_id: 'seed', desc: 'Apel Malang renyah dengan rasa manis segar.' },
  { id: 'p16', name: 'Mangga Harum Manis', category: 'buah', categories: ['buah'], producer: 'Bu Tuti', area: 'Indramayu', price: 26000, stock: 32, unit: 'kg', organic: false, status: 'approved', owner_id: 'seed', desc: 'Mangga harum manis matang pohon.' },
  { id: 'p17', name: 'Stroberi Ciwidey', category: 'buah', categories: ['buah'], producer: 'Pak Dadan', area: 'Ciwidey', price: 38000, stock: 20, unit: 'pack', organic: true, status: 'approved', owner_id: 'seed', desc: 'Stroberi merah segar dari dataran tinggi.' },
  { id: 'p18', name: 'Bawang Putih', category: 'bumbu', categories: ['bumbu'], producer: 'Pak Slamet', area: 'Tegal', price: 32000, stock: 48, unit: 'kg', organic: false, status: 'approved', owner_id: 'seed', desc: 'Bawang putih pilihan untuk kebutuhan dapur.' },
  { id: 'p19', name: 'Kacang Panjang', category: 'sayur', categories: ['sayur'], producer: 'Bu Wulan', area: 'Kulon Progo', price: 11000, stock: 30, unit: 'kg', organic: false, status: 'approved', owner_id: 'seed', desc: 'Kacang panjang muda dan segar.' },
  { id: 'p20', name: 'Jahe Emprit', category: 'bumbu', categories: ['bumbu'], producer: 'Pak Karto', area: 'Temanggung', price: 21000, stock: 26, unit: 'kg', organic: true, status: 'approved', owner_id: 'seed', desc: 'Jahe emprit aromatik hasil kebun lokal.' }
];

const PRODUCT_IMAGES = {
  p1: './images/products/cabai keriting.jpg',
  p2: './images/products/tomat ceri organik.jpg',
  p3: './images/products/kentang dieng.jpg',
  p4: './images/products/bawang merah brebes.jpg',
  p5: './images/products/bayam hijau.jpg',
  p6: './images/products/jagung manis.jpg',
  p7: './images/products/padi ir64.jpg',
  p8: './images/products/kacang tanah.jpg',
  p9: './images/products/pisang cavendish.jpg',
  p10: './images/products/jeruk siam.jpg',
  p11: './images/products/wortel berastagi.jpg',
  p12: './images/products/brokoli segar.jpg',
  p13: './images/products/timun lokal.jpg',
  p14: './images/products/terong ungu.jpg',
  p15: './images/products/apel malang.jpg',
  p16: './images/products/mangga harum manis.jpg',
  p17: './images/products/stroberi ciwidey.jpg',
  p18: './images/products/bawang putih.jpg',
  p19: './images/products/kacang panjang.jpg',
  p20: './images/products/jahe emprit.jpg'
};

const CATEGORIES = [
  { id: 'all', label: 'Semua' },
  { id: 'sayur', label: 'Sayur' },
  { id: 'buah', label: 'Buah' },
  { id: 'bumbu', label: 'Bumbu' },
  { id: 'biji', label: 'Biji-bijian' }
];

let deferredInstallPrompt = null;

let state = {
  userId: null,
  username: '',
  role: 'guest',
  users: [],
  products: [],
  orders: [],
  cart: [],
  aiMessages: [],
  filterCat: 'all',
  searchQ: '',
  authMode: 'login',
  loginPreferred: 'konsumen',
  pendingAction: null,
  currentPaymentOrderId: null,
  adminTab: 'transaksi',
  activeScreen: 'beranda',
  tempProductImage: ''
};

// ===== Helpers =====

const $ = id => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);
const rp = n => 'Rp ' + Math.round(Number(n || 0)).toLocaleString('id-ID');
const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));
const uid = (prefix = 'id') => `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

function getProductCategories(p) {
  if (!p) return ['sayur'];
  if (Array.isArray(p.categories) && p.categories.length) {
    return [...new Set(p.categories.map(c => String(c).toLowerCase().trim()).filter(Boolean))];
  }
  return p.category ? [String(p.category).toLowerCase().trim()] : ['sayur'];
}

function getCategoryLabel(catId) {
  const found = CATEGORIES.find(c => c.id === catId);
  return found ? found.label : catId;
}

function formatCategories(p) {
  return getProductCategories(p).map(getCategoryLabel).join(', ');
}

function toast(msg, ms = 2500) {
  const t = $('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(window.__tanilurToast);
  window.__tanilurToast = setTimeout(() => t.classList.remove('show'), ms);
}

function save(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (e) {
    console.error('Gagal menyimpan:', key, e);
    return false;
  }
}

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function compressImageFile(file, maxSize, quality, onSuccess, onError) {
  if (!file || !file.type.startsWith('image/')) {
    if (onError) onError('File harus berupa gambar (JPG/PNG/WebP).');
    return;
  }
  const reader = new FileReader();
  reader.onload = e => {
    const img = new Image();
    img.onload = () => {
      let { width, height } = img;
      if (width > height) {
        if (width > maxSize) {
          height = Math.round((height * maxSize) / width);
          width = maxSize;
        }
      } else {
        if (height > maxSize) {
          width = Math.round((width * maxSize) / height);
          height = maxSize;
        }
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      canvas.getContext('2d').drawImage(img, 0, 0, width, height);
      const dataUrl = canvas.toDataURL('image/jpeg', quality);
      if (onSuccess) onSuccess(dataUrl);
    };
    img.onerror = () => { if (onError) onError('Gagal membaca gambar.'); };
    img.src = e.target.result;
  };
  reader.onerror = () => { if (onError) onError('Gagal membuka file.'); };
  reader.readAsDataURL(file);
}

function getCurrentUser() {
  if (!state.userId) return null;
  return state.users.find(u => u.user_id === state.userId) || null;
}

const isLoggedIn = () => ['konsumen', 'petani', 'admin'].includes(state.role) && !!getCurrentUser();
const isPetani = () => isLoggedIn() && state.role === 'petani';
const isKonsumen = () => isLoggedIn() && state.role === 'konsumen';
const isAdmin = () => isLoggedIn() && state.role === 'admin';
const canBuy = () => isKonsumen() || isPetani();

// Validasi kepemilikan data berdasarkan owner_id === user_id
function canManageProduct(p) {
  if (!p) return false;
  if (isAdmin()) return true;
  return isPetani() && p.owner_id === state.userId;
}

function productArtwork(p) {
  const custom = p && typeof p.image === 'string' ? p.image.trim() : '';
  const src = custom || (p && PRODUCT_IMAGES[p.id]) || '';
  const alt = esc((p && p.name) || 'Produk tani');
  if (!src) return `<span aria-label="${alt}"></span>`;
  const finalSrc = src.startsWith('data:image/') ? src : encodeURI(src);
  return `<img src="${esc(finalSrc)}" alt="${alt}" loading="lazy" onerror="this.style.display='none';">`;
}

// ===== Supabase Sync Helpers =====
function normalizeUserRow(u) {
  return {
    user_id: u.user_id,
    username: u.username,
    password: u.password,
    fullName: u.fullName || u.username,
    address: u.address || '',
    photoUrl: u.photoUrl || '',
    role: ['admin', 'petani', 'konsumen'].includes(u.role) ? u.role : 'konsumen',
    active: u.active !== false,
    createdAt: u.createdAt || new Date().toISOString()
  };
}

function normalizeProductRow(p) {
  const cats = getProductCategories(p);
  return {
    id: p.id,
    name: p.name,
    category: cats[0],
    categories: cats,
    producer: p.producer || '',
    area: p.area || 'Lokal',
    price: Number(p.price || 0),
    stock: Number(p.stock || 0),
    unit: p.unit || 'kg',
    organic: !!p.organic,
    status: p.status || 'approved',
    owner_id: p.owner_id || 'seed',
    desc: p.desc || '',
    image: p.image || '',
    createdAt: p.createdAt || null
  };
}

function normalizeOrderRow(o) {
  return {
    id: o.id,
    buyer_user_id: o.buyer_user_id || '',
    buyerName: o.buyerName || '',
    buyerUsername: o.buyerUsername || '',
    buyerAddress: o.buyerAddress || '-',
    items: o.items || '',
    itemsDetail: Array.isArray(o.itemsDetail) ? o.itemsDetail : [],
    total: Number(o.total || 0),
    status: o.status || 'pending',
    statusText: o.statusText || 'Menunggu Konfirmasi Admin',
    createdAt: o.createdAt || new Date().toISOString(),
    paidAt: o.paidAt || null,
    approvedBy: o.approvedBy || null
  };
}

async function syncUpsertUser(user) {
  if (!sb || !user) return;
  const { error } = await sb.from('tanilur_users').upsert(normalizeUserRow(user), { onConflict: 'user_id' });
  if (error) console.error('Supabase upsert user gagal:', error.message);
}

async function syncDeleteUser(userId) {
  if (!sb || !userId) return;
  const { error } = await sb.from('tanilur_users').delete().eq('user_id', userId);
  if (error) console.error('Supabase delete user gagal:', error.message);
}

async function syncUpsertProduct(product) {
  if (!sb || !product) return;
  const { error } = await sb.from('tanilur_products').upsert(normalizeProductRow(product), { onConflict: 'id' });
  if (error) console.error('Supabase upsert product gagal:', error.message);
}

async function syncDeleteProduct(productId) {
  if (!sb || !productId) return;
  const { error } = await sb.from('tanilur_products').delete().eq('id', productId);
  if (error) console.error('Supabase delete product gagal:', error.message);
}

async function syncUpsertOrder(order) {
  if (!sb || !order) return;
  const { error } = await sb.from('tanilur_orders').upsert(normalizeOrderRow(order), { onConflict: 'id' });
  if (error) console.error('Supabase upsert order gagal:', error.message);
}

async function syncFromSupabase() {
  if (!sb) return;
  try {
    const [uRes, pRes, oRes] = await Promise.all([
      sb.from('tanilur_users').select('*'),
      sb.from('tanilur_products').select('*'),
      sb.from('tanilur_orders').select('*')
    ]);

    let changed = false;

    if (!uRes.error && Array.isArray(uRes.data)) {
      if (uRes.data.length === 0) {
        const admin = state.users.find(u => u.user_id === 'usr_admin');
        if (admin) await syncUpsertUser(admin);
      } else {
        state.users = uRes.data.map(normalizeUserRow);
        if (!state.users.some(u => u.username.toLowerCase() === 'admin')) {
          const admin = {
            user_id: 'usr_admin', username: 'admin', password: 'admin',
            fullName: 'Administrator Tanilur', address: 'Kantor Pusat Tanilur',
            photoUrl: '', role: 'admin', active: true, createdAt: new Date().toISOString()
          };
          state.users.push(admin);
          syncUpsertUser(admin);
        }
        save(STORAGE.users, state.users);
        changed = true;
      }
    }

    if (!pRes.error && Array.isArray(pRes.data)) {
      if (pRes.data.length === 0) {
        const seeds = SEED_PRODUCTS.map(normalizeProductRow);
        const { error: seedErr } = await sb.from('tanilur_products').upsert(seeds, { onConflict: 'id' });
        if (seedErr) console.error('Seed produk ke Supabase gagal:', seedErr.message);
      } else {
        state.products = pRes.data.map(normalizeProductRow);
        save(STORAGE.products, state.products);
        changed = true;
      }
    }

    if (!oRes.error && Array.isArray(oRes.data)) {
      state.orders = oRes.data
        .map(normalizeOrderRow)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      save(STORAGE.orders, state.orders);
      changed = true;
    }

    if (state.userId) {
      const stillExists = state.users.find(u => u.user_id === state.userId && u.active !== false);
      if (stillExists) {
        state.username = stillExists.username;
        state.role = stillExists.role;
      }
    }

    if (changed) {
      rebuildNav();
      updateHeader();
      const tab = state.activeScreen;
      if (tab === 'beranda') renderBeranda();
      if (tab === 'keranjang') renderKeranjang();
      if (tab === 'pembayaran') renderPembayaran();
      if (tab === 'pesanan') renderPesanan();
      if (tab === 'toko') renderToko();
      if (tab === 'keuangan') renderKeuangan();
      if (tab === 'admin') renderAdmin();
      if (tab === 'akun') renderAkun();
    }
    console.log('Supabase sinkronisasi selesai');
  } catch (e) {
    console.warn('Tidak dapat sinkron ke Supabase (mode offline):', e);
  }
}

// ===== Persistence & Migrasi V3 -> V4 =====
function loadAllData() {
  // 1. Users
  let users = load(STORAGE.users, null);
  if (!Array.isArray(users)) {
    const legacyUsers = load('tanilur_v3_users', []);
    users = Array.isArray(legacyUsers) ? legacyUsers.map(u => ({
      user_id: u.user_id || (u.username && u.username.toLowerCase() === 'admin' ? 'usr_admin' : 'usr_' + String(u.username || '').toLowerCase().replace(/[^a-z0-9]/g, '')),
      username: u.username,
      password: u.password,
      fullName: u.fullName || u.username,
      address: u.address || '',
      photoUrl: u.photoUrl || '',
      role: ['admin', 'petani', 'konsumen'].includes(u.role) ? u.role : 'konsumen',
      active: u.active !== false,
      createdAt: u.createdAt || new Date().toISOString()
    })) : [];
  }
  const admin = users.find(u => u.username.toLowerCase() === 'admin');
  if (!admin) {
    users.push({
      user_id: 'usr_admin', username: 'admin', password: 'admin',
      fullName: 'Administrator Tanilur', address: 'Kantor Pusat Tanilur',
      photoUrl: '', role: 'admin', active: true, createdAt: new Date().toISOString()
    });
  } else {
    admin.user_id = admin.user_id || 'usr_admin';
    admin.role = 'admin';
    admin.active = true;
  }
  state.users = users;
  save(STORAGE.users, state.users);

  // 2. Products (migrasi ownerId -> owner_id & category -> categories[])
  let products = load(STORAGE.products, null);
  if (!Array.isArray(products)) {
    const legacyProducts = load('tanilur_v3_products', null);
    products = Array.isArray(legacyProducts) ? legacyProducts.map(p => {
      const legacyOwner = p.owner_id || p.ownerId || 'seed';
      const mappedOwner = legacyOwner === 'seed'
        ? 'seed'
        : (state.users.find(u => u.username === legacyOwner)?.user_id || legacyOwner);
      const cats = getProductCategories(p);
      return { ...p, owner_id: mappedOwner, categories: cats, category: cats[0] };
    }) : JSON.parse(JSON.stringify(SEED_PRODUCTS));
  }
  products = products.map(p => {
    const cats = Array.isArray(p.categories) && p.categories.length
      ? getProductCategories(p)
      : (SEED_PRODUCTS.find(sp => sp.id === p.id)?.categories || getProductCategories(p));
    return { ...p, categories: cats, category: cats[0] };
  });
  const known = new Set(products.map(p => p.id));
  SEED_PRODUCTS.forEach(sp => {
    if (!known.has(sp.id)) {
      const copy = JSON.parse(JSON.stringify(sp));
      const cats = getProductCategories(copy);
      copy.categories = cats;
      copy.category = cats[0];
      products.push(copy);
    }
  });
  state.products = products;
  save(STORAGE.products, state.products);

  // 3. Orders
  let orders = load(STORAGE.orders, null);
  if (!Array.isArray(orders)) {
    const legacyOrders = load('tanilur_v3_orders', []);
    orders = Array.isArray(legacyOrders) ? legacyOrders.map(o => ({
      ...o,
      buyer_user_id: o.buyer_user_id || state.users.find(u => u.username === o.buyerPhone)?.user_id || 'legacy',
      itemsDetail: (o.itemsDetail || []).map(it => {
        const prod = state.products.find(p => p.id === it.id);
        return { ...it, owner_id: it.owner_id || (prod ? prod.owner_id : 'seed') };
      })
    })) : [];
  }
  state.orders = orders;
  save(STORAGE.orders, state.orders);

  // 4. Cart & AI Chat
  state.cart = load(STORAGE.cart, load('tanilur_v3_cart', [])) || [];
  state.aiMessages = load(STORAGE.aiChat, [
    { role: 'bot', text: 'Halo! Saya Asisten AI TANILUR.\nKamu bisa tanya:\n• Cara belanja & pembayaran\n• Rekomendasi sayur/buah/bumbu\n• Tips pertanian & perawatan tanaman\n• Cek status pesanan terakhirmu' }
  ]);

  // 5. Session
  const s = load(STORAGE.session, null);
  if (s && s.userId) {
    const found = state.users.find(u => u.user_id === s.userId && u.active !== false);
    if (found) {
      state.userId = found.user_id;
      state.username = found.username;
      state.role = found.role;
    }
  }
}

const saveUsers = () => save(STORAGE.users, state.users);
const saveProducts = () => save(STORAGE.products, state.products);
const saveOrders = () => save(STORAGE.orders, state.orders);
const saveCart = () => save(STORAGE.cart, state.cart);
const saveSession = () => save(STORAGE.session, { userId: state.userId, username: state.username, role: state.role });

// ===== Navigation & Header =====
function show(tab) {
  closeLoginModal();
  closeProductModal();
  state.activeScreen = tab;

  $$('section.screen').forEach(s => s.classList.toggle('on', s.id === 's-' + tab));
  $$('#nav-inner button').forEach(b => b.classList.toggle('on', b.dataset.t === tab));
  window.scrollTo({ top: 0, behavior: 'smooth' });

  const fab = $('ai-fab');
  if (fab) fab.classList.toggle('hidden', tab === 'ai');

  if (tab === 'beranda') renderBeranda();
  if (tab === 'keranjang') renderKeranjang();
  if (tab === 'pembayaran') renderPembayaran();
  if (tab === 'pesanan') renderPesanan();
  if (tab === 'toko') renderToko();
  if (tab === 'keuangan') renderKeuangan();
  if (tab === 'admin') renderAdmin();
  if (tab === 'ai') renderAI();
  if (tab === 'akun') renderAkun();
}

function navIcon(src, alt) {
  return `<img src="${src}" alt="${alt}" class="nav-icon">`;
}

function rebuildNav() {
  const nav = $('nav-inner');
  if (!nav) return;
  const cartCount = state.cart.reduce((s, i) => s + Number(i.qty || 1), 0);

  let html = `<button data-t="beranda"><span>${navIcon('./images/icons/lapak.png', 'Lapak')}</span>Lapak</button>`;
  if (!isAdmin()) {
    html += `<button data-t="keranjang"><span>${navIcon('./images/icons/keranjang.png', 'Keranjang')}</span>Keranjang${cartCount ? `<i class="nav-badge">${cartCount}</i>` : ''}</button>`;
    html += `<button data-t="pesanan"><span>${navIcon('./images/icons/pesanan.png', 'Pesanan')}</span>Pesanan</button>`;
  }
  if (isPetani()) {
    html += `<button data-t="toko"><span>${navIcon('./images/icons/toko.png', 'Toko Saya')}</span>Toko Saya</button>`;
    html += `<button data-t="keuangan"><span>${navIcon('./images/icons/keuangan.png', 'Keuangan')}</span>Keuangan</button>`;
  }
  if (isAdmin()) {
    html += `<button data-t="admin"><span>${navIcon('./images/icons/admin.png', 'Admin')}</span>Admin</button>`;
    html += `<button data-t="keuangan"><span>${navIcon('./images/icons/keuangan.png', 'Keuangan')}</span>Keuangan</button>`;
  }
  html += `<button data-t="akun"><span>${navIcon('./images/icons/akun.png', 'Akun')}</span>${isLoggedIn() ? 'Akun' : 'Masuk'}</button>`;

  nav.innerHTML = html;
  nav.querySelectorAll('button').forEach(b => {
    b.onclick = () => show(b.dataset.t);
    b.classList.toggle('on', b.dataset.t === state.activeScreen);
  });
}

function updateHeader() {
  const loginBtn = $('btn-header-login');
  const avatar = $('avatar-btn');
  const heroBtn = $('hero-seller-btn');
  const user = getCurrentUser();

  if (isLoggedIn() && user) {
    loginBtn?.classList.add('hidden');
    if (avatar) {
      avatar.classList.remove('hidden');
      avatar.innerHTML = user.photoUrl
        ? `<img src="${esc(user.photoUrl)}" alt="${esc(user.fullName)}">`
        : esc((user.fullName || user.username || 'U')[0].toUpperCase());
    }
  } else {
    loginBtn?.classList.remove('hidden');
    avatar?.classList.add('hidden');
  }

  if (heroBtn) {
    heroBtn.textContent = isAdmin() ? 'Panel Admin' : isPetani() ? 'Kelola Toko Saya' : 'Mulai Jual';
  }
}

function handleSellerCta() {
  if (isAdmin()) return show('admin');
  if (isPetani()) return show('toko');
  openLoginModal('petani');
}

// ===== Beranda / Lapak E-Commerce =====
function renderBeranda() {
  const chips = $('cat-chips');
  if (chips) {
    chips.innerHTML = CATEGORIES.map(c =>
      `<button class="chip ${state.filterCat === c.id ? 'on' : ''}" data-cat="${c.id}">${c.label}</button>`
    ).join('');
    chips.querySelectorAll('.chip').forEach(b => {
      b.onclick = () => { state.filterCat = b.dataset.cat; renderBeranda(); };
    });
  }

  const q = state.searchQ.trim().toLowerCase();
  const list = state.products.filter(p => {
    if (p.status !== 'approved') return false;
    const cats = getProductCategories(p);
    const matchCat = state.filterCat === 'all' || cats.includes(state.filterCat);
    const matchQ = !q ||
      p.name.toLowerCase().includes(q) ||
      (p.producer || '').toLowerCase().includes(q) ||
      (p.area || '').toLowerCase().includes(q) ||
      cats.some(c => getCategoryLabel(c).toLowerCase().includes(q));
    return matchCat && matchQ;
  });

  const count = $('katalog-count');
  if (count) count.textContent = `${list.length} produk tersedia`;

  // Tombol + Unggah Produk di Lapak khusus Petani & Admin
  let uploadBtn = $('lapak-upload-btn');
  const sectionBar = count ? count.closest('.section-bar') : null;
  if (sectionBar) {
    if (isPetani() || isAdmin()) {
      if (!uploadBtn) {
        uploadBtn = document.createElement('button');
        uploadBtn.id = 'lapak-upload-btn';
        uploadBtn.className = 'btn fill btn-sm';
        uploadBtn.textContent = '+ Unggah Produk';
        uploadBtn.onclick = () => openProductFormModal();

        const rightWrap = document.createElement('div');
        rightWrap.style.cssText = 'display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:flex-end;';
        count.parentNode.insertBefore(rightWrap, count);
        rightWrap.appendChild(count);
        rightWrap.appendChild(uploadBtn);
      }
      uploadBtn.classList.remove('hidden');
    } else if (uploadBtn) {
      uploadBtn.classList.add('hidden');
    }
  }

  const grid = $('katalog-grid');
  if (!grid) return;

  if (!list.length) {
    grid.innerHTML = `<div class="card empty" style="grid-column:1/-1">Tidak ada produk yang cocok.</div>`;
    return;
  }

  grid.innerHTML = list.map(p => {
    const isMine = isPetani() && p.owner_id === state.userId;
    const canEdit = canManageProduct(p);
    const out = Number(p.stock) <= 0;
    const catsText = formatCategories(p);

    return `
      <article class="product-card" onclick="openProduct('${esc(p.id)}')">
        <div class="product-img">
          ${productArtwork(p)}
          ${p.organic ? '<span class="tag">Organik</span>' : ''}
          <span class="stock-pill ${out ? 'out' : ''}">${out ? 'Habis' : `Stok ${p.stock}`}</span>
        </div>
        <div class="product-body">
          <h4>${esc(p.name)}</h4>
          <div class="producer">${esc(p.producer)} · ${esc(p.area || 'Lokal')}</div>
          <div class="meta" style="margin-top:2px">${esc(catsText)}</div>
          ${isMine ? '<div class="owner-tag">Produk milikmu</div>' : ''}
          <div class="price">${rp(p.price)}<small> / ${esc(p.unit)}</small></div>
          ${canEdit ? `
            <div class="product-card-actions">
              <button class="btn btn-sm" onclick="event.stopPropagation(); openProductFormModal('${esc(p.id)}')">Edit</button>
              <button class="btn btn-sm danger" onclick="event.stopPropagation(); deleteProduct('${esc(p.id)}')">Hapus</button>
            </div>
          ` : `
            <button class="btn fill btn-sm btn-cart" ${out ? 'disabled' : ''} onclick="event.stopPropagation(); addToCart('${esc(p.id)}')">
              ${out ? 'Stok Habis' : '+ Keranjang'}
            </button>
          `}
        </div>
      </article>
    `;
  }).join('');
}

function openProduct(id) {
  const p = state.products.find(x => x.id === id);
  if (!p) return;
  const canEdit = canManageProduct(p);
  const out = Number(p.stock) <= 0;
  const catsBadges = getProductCategories(p)
    .map(c => `<span class="badge">${esc(getCategoryLabel(c))}</span>`)
    .join(' ');

  $('modal-product-body').innerHTML = `
    <div class="product-detail-img">${productArtwork(p)}</div>
    <h2 style="margin-top:0">${esc(p.name)}</h2>
    <div style="display:flex;gap:6px;flex-wrap:wrap;margin:4px 0 6px">${catsBadges}</div>
    <div style="font-size:21px;font-weight:800;color:var(--pri);margin:6px 0">${rp(p.price)} <small style="font-size:13px;color:var(--mut);font-weight:500">/ ${esc(p.unit)}</small></div>
    <div class="meta">${esc(p.producer)} · ${esc(p.area || 'Lokal')} ${p.organic ? '· Organik' : ''}</div>
    <div class="meta" style="margin-top:4px">Stok real-time: <strong>${p.stock} ${esc(p.unit)}</strong></div>
    <p style="margin:12px 0;font-size:14px;color:var(--mut)">${esc(p.desc || 'Hasil panen segar langsung dari petani.')}</p>
    ${canEdit ? `
      <div class="btns">
        <button class="btn" onclick="closeProductModal(); openProductFormModal('${esc(p.id)}')">Edit Produk</button>
        <button class="btn danger" onclick="closeProductModal(); deleteProduct('${esc(p.id)}')">Hapus</button>
      </div>
    ` : `
      <div class="btns">
        <button class="btn" ${out ? 'disabled' : ''} onclick="addToCart('${esc(p.id)}'); closeProductModal()">+ Keranjang</button>
        <button class="btn fill" ${out ? 'disabled' : ''} onclick="buyNow('${esc(p.id)}')">Beli Sekarang</button>
      </div>
    `}
  `;
  $('modal-product').classList.add('open');
}

function closeProductModal() { $('modal-product')?.classList.remove('open'); }

// ===== Keranjang & Checkout =====
function addToCart(id) {
  if (!canBuy()) {
    if (isAdmin()) return toast('Akun Admin tidak melakukan pembelian.');
    state.pendingAction = { type: 'cart', productId: id };
    return openLoginModal('konsumen');
  }
  const p = state.products.find(x => x.id === id);
  if (!p || p.stock <= 0) return toast('Stok produk habis.');
  if (isPetani() && p.owner_id === state.userId) return toast('Kamu tidak bisa membeli produk milik sendiri.');

  const exist = state.cart.find(c => c.id === id);
  if (exist) {
    if (exist.qty >= p.stock) return toast('Jumlah mencapai batas stok.');
    exist.qty += 1;
  } else {
    state.cart.push({
      id: p.id, name: p.name, price: p.price, unit: p.unit,
      qty: 1, owner_id: p.owner_id, producer: p.producer
    });
  }
  saveCart();
  rebuildNav();
  toast('Produk ditambahkan ke keranjang');
}

function buyNow(id) {
  if (!canBuy()) {
    state.pendingAction = { type: 'buy', productId: id };
    return openLoginModal('konsumen');
  }
  addToCart(id);
  closeProductModal();
  show('keranjang');
}

function changeQty(id, delta) {
  const item = state.cart.find(c => c.id === id);
  const prod = state.products.find(p => p.id === id);
  if (!item) return;
  const maxStock = prod ? Number(prod.stock) : 99;
  const next = item.qty + delta;
  if (next < 1) return;
  if (next > maxStock) return toast(`Stok maksimal ${maxStock} ${item.unit}`);
  item.qty = next;
  saveCart();
  rebuildNav();
  renderKeranjang();
}

function removeFromCart(id) {
  state.cart = state.cart.filter(c => c.id !== id);
  saveCart();
  rebuildNav();
  renderKeranjang();
}

function renderKeranjang() {
  const el = $('keranjang-content');
  if (!el) return;
  if (!canBuy()) {
    el.innerHTML = `<div class="card empty"><p>Masuk sebagai Konsumen atau Petani untuk mulai berbelanja.</p><button class="btn fill mt-12" onclick="openLoginModal('konsumen')">Masuk / Daftar</button></div>`;
    return;
  }
  if (!state.cart.length) {
    el.innerHTML = `<div class="card empty">Keranjang masih kosong.<br><button class="btn mt-12" onclick="show('beranda')">Jelajahi Lapak</button></div>`;
    return;
  }
  const total = state.cart.reduce((s, i) => s + Number(i.price) * Number(i.qty), 0);
  el.innerHTML = state.cart.map(i => `
    <div class="card cart-item">
      <div class="cart-left">
        <div class="em-sm">${productArtwork(i)}</div>
        <div>
          <div class="fw-700">${esc(i.name)}</div>
          <div class="meta">${rp(i.price)} / ${esc(i.unit)} · ${esc(i.producer || 'Petani')}</div>
        </div>
      </div>
      <div class="cart-right">
        <div class="qty-ctrl">
          <button onclick="changeQty('${esc(i.id)}',-1)">−</button>
          <span>${i.qty}</span>
          <button onclick="changeQty('${esc(i.id)}',1)">+</button>
        </div>
        <div class="fw-700" style="margin-top:4px">${rp(i.price * i.qty)}</div>
        <button class="link-btn" onclick="removeFromCart('${esc(i.id)}')">Hapus</button>
      </div>
    </div>
  `).join('') + `
    <div class="big"><small>Total Pembayaran</small><div>${rp(total)}</div></div>
    <button class="btn fill btn-lg" style="width:100%" onclick="checkout()">Ajukan Checkout &amp; Pembayaran</button>
  `;
}

function checkout() {
  if (!canBuy() || !state.cart.length) return;
  const user = getCurrentUser();
  const total = state.cart.reduce((s, i) => s + Number(i.price) * Number(i.qty), 0);
  const orderId = 'TNL' + Date.now().toString().slice(-6);

  // Validasi stok terbaru sebelum checkout
  for (const item of state.cart) {
    const prod = state.products.find(p => p.id === item.id);
    if (!prod || prod.stock < item.qty) {
      return toast(`Stok ${item.name} tidak mencukupi.`);
    }
  }

  state.cart.forEach(item => {
    const prod = state.products.find(p => p.id === item.id);
    if (prod) {
      prod.stock = Math.max(0, prod.stock - item.qty);
      syncUpsertProduct(prod);
    }
  });

  const order = {
    id: orderId,
    buyer_user_id: user.user_id,
    buyerName: user.fullName || user.username,
    buyerUsername: user.username,
    buyerAddress: user.address || '-',
    items: state.cart.map(i => `${i.name} (${i.qty} ${i.unit})`).join(', '),
    itemsDetail: JSON.parse(JSON.stringify(state.cart)),
    total,
    status: 'pending',
    statusText: 'Menunggu Konfirmasi Admin',
    createdAt: new Date().toISOString()
  };

  state.orders.unshift(order);
  state.cart = [];
  saveProducts();
  saveOrders();
  saveCart();
  syncUpsertOrder(order);

  state.currentPaymentOrderId = orderId;
  rebuildNav();
  toast('Pesanan berhasil dibuat. Silakan selesaikan pembayaran.');
  show('pembayaran');
}

function renderPembayaran() {
  const el = $('pembayaran-content');
  if (!el) return;
  const order = state.orders.find(o => o.id === state.currentPaymentOrderId);
  if (!order) {
    el.innerHTML = `<div class="card empty">Tagihan tidak ditemukan.<br><button class="btn mt-12" onclick="show('pesanan')">Lihat Pesanan</button></div>`;
    return;
  }
  el.innerHTML = `
    <div class="card payment-card">
      <h2 style="margin-top:0">Pembayaran Pesanan</h2>
      <div class="meta">ID Transaksi: <strong>${esc(order.id)}</strong></div>
      <div class="big"><small>Total yang harus dibayar</small><div>${rp(order.total)}</div></div>
      <img class="qris-image" src="./images/qris-tanilur.webp" alt="QRIS TANILUR" onerror="this.alt='Gambar QRIS belum tersedia'">
      <div class="payment-note">
        <strong>Langkah Pembayaran:</strong>
        <ol>
          <li>Scan QRIS di atas melalui mobile banking atau e-wallet.</li>
          <li>Bayar tepat sebesar <strong>${rp(order.total)}</strong>.</li>
          <li>Setelah bayar, status pesanan akan menunggu verifikasi dan konfirmasi dari <strong>Admin</strong>.</li>
        </ol>
      </div>
      <span class="status ${order.status}">${esc(order.statusText)}</span>
      <button class="btn fill mt-12" style="width:100%" onclick="show('pesanan')">Pantau Status Pesanan</button>
    </div>
  `;
}

// ===== Pesanan =====
function renderPesanan() {
  const el = $('pesanan-content');
  if (!el) return;
  if (!isLoggedIn()) {
    el.innerHTML = `<div class="card empty"><p>Masuk untuk melihat riwayat pesananmu.</p><button class="btn fill mt-12" onclick="openLoginModal('konsumen')">Masuk / Daftar</button></div>`;
    return;
  }
  const list = state.orders.filter(o => o.buyer_user_id === state.userId);
  if (!list.length) {
    el.innerHTML = `<div class="card empty">Belum ada riwayat pesanan.</div>`;
    return;
  }
  el.innerHTML = list.map(o => `
    <div class="card order-row">
      <div>
        <div class="fw-700">${esc(o.id)}</div>
        <div class="meta">${esc(o.items)}</div>
        <div class="meta">${formatDate(o.createdAt)}</div>
      </div>
      <div class="order-right">
        <strong>${rp(o.total)}</strong>
        <span class="status ${o.status}">${esc(o.statusText)}</span>
        ${o.status === 'pending' ? `<button class="btn btn-sm" onclick="state.currentPaymentOrderId='${esc(o.id)}'; show('pembayaran')">Bayar</button>` : ''}
      </div>
    </div>
  `).join('');
}

// ===== Toko Saya (Khusus Petani - Isolasi owner_id) =====
function renderToko() {
  if (!isPetani()) return show('akun');
  const el = $('toko-content');
  const user = getCurrentUser();
  const mine = state.products.filter(p => p.owner_id === state.userId);
  const myIncome = calculatePetaniFinance(state.userId);

  el.innerHTML = `
    <div class="hero">
      <div class="hero-kicker">DASHBOARD PETANI</div>
      <h2>Toko ${esc(user.fullName || user.username)}</h2>
      <p>${mine.length} produk milikmu · Isolasi kepemilikan data aktif (owner_id: ${esc(state.userId)})</p>
    </div>
    <div class="stats-grid">
      <div class="stat-box"><span>Produk Saya</span><strong>${mine.length}</strong></div>
      <div class="stat-box"><span>Pemasukan Lunas</span><strong>${rp(myIncome.confirmedTotal)}</strong></div>
      <div class="stat-box"><span>Menunggu Admin</span><strong>${rp(myIncome.pendingTotal)}</strong></div>
      <div class="stat-box"><span>Transaksi Terkait</span><strong>${myIncome.orders.length}</strong></div>
    </div>
    <div class="quick-grid">
      <div class="quick-item" onclick="openProductFormModal()"><small>Unggah Produk</small></div>
      <div class="quick-item" onclick="show('keuangan')"><small>Keuangan</small></div>
      <div class="quick-item" onclick="show('beranda')"><small>Lihat Lapak</small></div>
      <div class="quick-item" onclick="show('ai')"><small>Tanya AI</small></div>
    </div>
    <div class="section-bar"><h3>Produk Saya</h3><span class="meta">Hanya produk milikmu</span></div>
    ${mine.length ? mine.map(p => `
      <div class="card">
        <div class="crop">
          <div class="em">${productArtwork(p)}</div>
          <div style="flex:1;min-width:0">
            <div class="fw-700">${esc(p.name)} ${p.organic ? '<span class="badge good">Organik</span>' : ''}</div>
            <div class="meta">${rp(p.price)} / ${esc(p.unit)} · Stok: <strong>${p.stock}</strong></div>
            <div class="meta">Kategori: ${esc(formatCategories(p))} · Asal: ${esc(p.area || '-')}</div>
          </div>
        </div>
        <div class="btns">
          <button class="btn btn-sm" onclick="openProductFormModal('${esc(p.id)}')">Edit</button>
          <button class="btn btn-sm danger" onclick="deleteProduct('${esc(p.id)}')">Hapus</button>
        </div>
      </div>
    `).join('') : `<div class="card empty">Belum ada produk yang kamu unggah.<br><button class="btn fill mt-12" onclick="openProductFormModal()">+ Unggah Produk Pertama</button></div>`}
  `;
}

// Inject kontrol multi-kategori checkbox chip ke modal produk (tanpa ubah index.html)
function ensureProductMultiCategoryUI() {
  if ($('pf-cats-wrap')) return;
  const catSelect = $('pf-cat');
  if (!catSelect || !catSelect.parentNode) return;

  catSelect.style.display = 'none';

  const wrap = document.createElement('div');
  wrap.id = 'pf-cats-wrap';
  wrap.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;margin-top:4px;';
  wrap.innerHTML = CATEGORIES.filter(c => c.id !== 'all').map(c => `
    <label class="chip" style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;padding:6px 12px;font-size:12px;">
      <input type="checkbox" class="pf-cat-check" value="${esc(c.id)}" style="width:auto;margin:0;">
      <span>${esc(c.label)}</span>
    </label>
  `).join('');

  catSelect.insertAdjacentElement('afterend', wrap);

  wrap.querySelectorAll('.pf-cat-check').forEach(cb => {
    cb.addEventListener('change', () => {
      cb.closest('label')?.classList.toggle('on', cb.checked);
    });
  });
}

function setSelectedProductCategories(cats) {
  const list = Array.isArray(cats) && cats.length ? cats : ['sayur'];
  $$('#pf-cats-wrap .pf-cat-check').forEach(cb => {
    cb.checked = list.includes(cb.value);
    cb.closest('label')?.classList.toggle('on', cb.checked);
  });
  if ($('pf-cat')) $('pf-cat').value = list[0];
}

function getSelectedProductCategories() {
  return [...$$('#pf-cats-wrap .pf-cat-check:checked')].map(cb => cb.value);
}

// Inject kontrol upload foto dari komputer ke modal produk (tanpa ubah index.html)
function ensureProductPhotoUploadUI() {
  if ($('pf-image-upload-wrap')) return;
  const imgInput = $('pf-image');
  if (!imgInput || !imgInput.parentNode) return;

  const wrap = document.createElement('div');
  wrap.id = 'pf-image-upload-wrap';
  wrap.style.marginTop = '8px';
  wrap.innerHTML = `
    <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
      <input type="file" id="pf-image-file" accept="image/*" style="display:none" onchange="handleProductPhotoFile(this)">
      <button type="button" class="btn btn-sm" onclick="document.getElementById('pf-image-file').click()">Pilih Foto dari Komputer</button>
      <button type="button" class="btn btn-sm danger hidden" id="pf-image-remove" onclick="removeProductPhoto()">Hapus Foto</button>
      <span class="meta" id="pf-image-status">JPG/PNG/WebP</span>
    </div>
    <div id="pf-image-preview" class="hidden" style="margin-top:8px">
      <img id="pf-image-preview-img" src="" alt="Preview produk" style="width:100%;max-height:160px;object-fit:cover;border-radius:12px;border:1px solid var(--bd)">
    </div>
  `;
  imgInput.insertAdjacentElement('afterend', wrap);

  imgInput.addEventListener('input', () => {
    const val = imgInput.value.trim();
    if (val) {
      state.tempProductImage = '';
      updateProductImagePreview(val, 'Menggunakan URL gambar');
    } else if (!state.tempProductImage) {
      updateProductImagePreview('', 'JPG/PNG/WebP');
    }
  });
}

function updateProductImagePreview(src, statusText = '') {
  const prevWrap = $('pf-image-preview');
  const prevImg = $('pf-image-preview-img');
  const removeBtn = $('pf-image-remove');
  const statusEl = $('pf-image-status');

  if (statusEl && statusText) statusEl.textContent = statusText;
  if (!prevWrap || !prevImg) return;

  if (src) {
    prevImg.src = src;
    prevWrap.classList.remove('hidden');
    removeBtn?.classList.remove('hidden');
  } else {
    prevImg.src = '';
    prevWrap.classList.add('hidden');
    removeBtn?.classList.add('hidden');
  }
}

function handleProductPhotoFile(input) {
  const file = input.files && input.files[0];
  if (!file) return;
  const statusEl = $('pf-image-status');
  if (statusEl) statusEl.textContent = 'Memproses gambar...';

  compressImageFile(
    file,
    600,
    0.78,
    dataUrl => {
      state.tempProductImage = dataUrl;
      const imgInput = $('pf-image');
      if (imgInput) imgInput.value = '';
      updateProductImagePreview(dataUrl, `Foto dipilih (${file.name})`);
    },
    errMsg => {
      if (statusEl) statusEl.textContent = 'JPG/PNG/WebP';
      toast(errMsg);
    }
  );
}

function removeProductPhoto() {
  state.tempProductImage = '';
  const imgInput = $('pf-image');
  if (imgInput) imgInput.value = '';
  const fileInput = $('pf-image-file');
  if (fileInput) fileInput.value = '';
  updateProductImagePreview('', 'Foto dihapus');
}

function openProductFormModal(editId = '') {
  if (!isPetani() && !isAdmin()) return toast('Hanya Petani atau Admin yang dapat mengelola produk.');

  ensureProductPhotoUploadUI();
  ensureProductMultiCategoryUI();
  state.tempProductImage = '';
  const fileInput = $('pf-image-file');
  if (fileInput) fileInput.value = '';

  const ownerInfo = $('pf-owner-info');

  if (editId) {
    const p = state.products.find(x => x.id === editId);
    if (!p || !canManageProduct(p)) return toast('Akses ditolak: bukan produk milikmu.');

    $('pf-title').textContent = 'Edit Produk';
    $('pf-id').value = p.id;
    $('pf-name').value = p.name;
    setSelectedProductCategories(getProductCategories(p));
    $('pf-price').value = p.price;
    $('pf-unit').value = p.unit;
    $('pf-stock').value = p.stock;
    $('pf-area').value = p.area || '';
    $('pf-desc').value = p.desc || '';
    $('pf-organic').checked = !!p.organic;

    const currentImg = typeof p.image === 'string' ? p.image.trim() : '';
    if (currentImg.startsWith('data:image/')) {
      state.tempProductImage = currentImg;
      $('pf-image').value = '';
      updateProductImagePreview(currentImg, 'Foto dari komputer tersimpan');
    } else {
      $('pf-image').value = currentImg;
      const fallbackSrc = currentImg || PRODUCT_IMAGES[p.id] || '';
      updateProductImagePreview(fallbackSrc, currentImg ? 'Menggunakan URL gambar' : 'JPG/PNG/WebP');
    }

    if (ownerInfo) {
      let label = '';
      if (p.owner_id === 'seed') {
        label = `Produk Katalog Bawaan (Demo) · Penjual: <b>${esc(p.producer)}</b>`;
      } else {
        const ownerUser = state.users.find(u => u.user_id === p.owner_id);
        if (ownerUser) {
          label = `Pemilik: <b>${esc(ownerUser.fullName || ownerUser.username)}</b> (@${esc(ownerUser.username)})<br><span class="meta">ID: ${esc(p.owner_id)}</span>`;
        } else {
          label = `Pemilik: <b>${esc(p.producer)}</b> <span class="badge bad">Akun tidak ditemukan / sudah dihapus</span><br><span class="meta">owner_id: ${esc(p.owner_id)}</span>`;
        }
      }
      ownerInfo.innerHTML = label;
      ownerInfo.classList.remove('hidden');
    }
  } else {
    $('pf-title').textContent = 'Unggah Produk Baru';
    $('pf-id').value = '';
    $('pf-name').value = '';
    setSelectedProductCategories(['sayur']);
    $('pf-price').value = '15000';
    $('pf-unit').value = 'kg';
    $('pf-stock').value = '20';
    $('pf-area').value = getCurrentUser()?.address || 'Klaten';
    $('pf-image').value = '';
    $('pf-desc').value = '';
    $('pf-organic').checked = false;
    updateProductImagePreview('', 'JPG/PNG/WebP');

    if (ownerInfo) {
      ownerInfo.innerHTML = '';
      ownerInfo.classList.add('hidden');
    }
  }
  $('modal-product-form').classList.add('open');
}

function closeProductFormModal() { $('modal-product-form')?.classList.remove('open'); }

function saveProductForm() {
  const editId = $('pf-id').value;
  const name = $('pf-name').value.trim();
  const price = Math.max(0, Number($('pf-price').value) || 0);
  const stock = Math.max(0, Number($('pf-stock').value) || 0);

  if (!name) return toast('Nama produk wajib diisi.');

  const selectedCats = getSelectedProductCategories();
  if (!selectedCats.length) return toast('Pilih minimal 1 kategori produk.');

  const urlImage = $('pf-image').value.trim();
  const finalImage = state.tempProductImage || urlImage;

  const payload = {
    name,
    category: selectedCats[0],
    categories: selectedCats,
    price,
    unit: $('pf-unit').value,
    stock,
    area: $('pf-area').value.trim() || 'Lokal',
    image: finalImage,
    desc: $('pf-desc').value.trim(),
    organic: $('pf-organic').checked
  };

  let targetProduct = null;
  if (editId) {
    const p = state.products.find(x => x.id === editId);
    if (!p || !canManageProduct(p)) return toast('Akses ditolak: bukan produk milikmu.');
    Object.assign(p, payload);
    targetProduct = p;
  } else {
    const user = getCurrentUser();
    targetProduct = {
      id: uid('p'),
      ...payload,
      producer: user.fullName || user.username,
      status: 'approved',
      owner_id: user.user_id,
      createdAt: new Date().toISOString()
    };
    state.products.unshift(targetProduct);
  }

  if (!saveProducts()) {
    return toast('Penyimpanan penuh. Gunakan foto dengan ukuran lebih kecil atau URL.');
  }
  syncUpsertProduct(targetProduct);

  state.tempProductImage = '';
  toast(editId ? 'Produk berhasil diperbarui.' : 'Produk baru berhasil diunggah.');
  closeProductFormModal();
  if (state.activeScreen === 'toko') renderToko();
  else if (state.activeScreen === 'admin') renderAdmin();
  else renderBeranda();
}

function deleteProduct(id) {
  const p = state.products.find(x => x.id === id);
  if (!p || !canManageProduct(p)) return toast('Akses ditolak: tidak dapat menghapus produk petani lain.');
  if (!confirm(`Hapus produk "${p.name}"?`)) return;
  state.products = state.products.filter(x => x.id !== id);
  state.cart = state.cart.filter(c => c.id !== id);
  saveProducts();
  saveCart();
  syncDeleteProduct(id);
  rebuildNav();
  toast('Produk dihapus.');
  if (state.activeScreen === 'toko') renderToko();
  else if (state.activeScreen === 'admin') renderAdmin();
  else renderBeranda();
}

// ===== Keuangan & Laporan Keuangan =====
function calculatePetaniFinance(ownerId) {
  const related = [];
  let confirmedTotal = 0;
  let pendingTotal = 0;

  state.orders.forEach(o => {
    const mineItems = (o.itemsDetail || []).filter(it => {
      const prod = state.products.find(p => p.id === it.id);
      return (it.owner_id || (prod && prod.owner_id)) === ownerId;
    });
    if (!mineItems.length) return;
    const subtotal = mineItems.reduce((s, it) => s + Number(it.price) * Number(it.qty), 0);
    if (o.status === 'paid') confirmedTotal += subtotal;
    else pendingTotal += subtotal;
    related.push({ ...o, subtotal, mineItemsText: mineItems.map(i => `${i.name} x${i.qty}`).join(', ') });
  });

  return { orders: related, confirmedTotal, pendingTotal };
}

function renderKeuangan() {
  const el = $('keuangan-content');
  if (!isPetani() && !isAdmin()) {
    el.innerHTML = `<div class="card empty">Halaman laporan keuangan hanya untuk Petani dan Admin.</div>`;
    return;
  }

  if (isAdmin()) {
    const paid = state.orders.filter(o => o.status === 'paid');
    const pending = state.orders.filter(o => o.status !== 'paid');
    const omzet = paid.reduce((s, o) => s + Number(o.total || 0), 0);
    const pendingAmt = pending.reduce((s, o) => s + Number(o.total || 0), 0);

    el.innerHTML = `
      <div class="hero">
        <div class="hero-kicker">LAPORAN KEUANGAN PLATFORM</div>
        <h2>Ringkasan Keuangan Admin</h2>
        <p>Pantau seluruh arus transaksi dari semua petani dan konsumen.</p>
      </div>
      <div class="stats-grid">
        <div class="stat-box"><span>Total Pemasukan</span><strong>${rp(omzet)}</strong></div>
        <div class="stat-box"><span>Pending Verifikasi</span><strong>${rp(pendingAmt)}</strong></div>
        <div class="stat-box"><span>Transaksi Lunas</span><strong>${paid.length}</strong></div>
        <div class="stat-box"><span>Total Transaksi</span><strong>${state.orders.length}</strong></div>
      </div>
      <div class="section-bar"><h3>Rekap Seluruh Transaksi</h3></div>
      <div class="card">
        ${state.orders.length ? state.orders.map(o => `
          <div class="order-row">
            <div>
              <div class="fw-700">${esc(o.id)} · ${esc(o.buyerName)}</div>
              <div class="meta">${esc(o.items)}</div>
              <div class="meta">${formatDate(o.createdAt)}</div>
            </div>
            <div class="order-right">
              <strong>${rp(o.total)}</strong>
              <span class="status ${o.status}">${esc(o.statusText)}</span>
              ${o.status !== 'paid' ? `<button class="btn fill btn-sm" onclick="adminConfirmPayment('${esc(o.id)}')">Konfirmasi Lunas</button>` : ''}
            </div>
          </div>
        `).join('') : '<p class="meta">Belum ada transaksi.</p>'}
      </div>
    `;
    return;
  }

  const fin = calculatePetaniFinance(state.userId);
  el.innerHTML = `
    <div class="hero">
      <div class="hero-kicker">LAPORAN KEUANGAN PETANI</div>
      <h2>Penjualan Saya</h2>
      <p>Menampilkan pemasukan khusus dari produk yang kamu jual.</p>
    </div>
    <div class="stats-grid">
      <div class="stat-box"><span>Pemasukan Lunas</span><strong>${rp(fin.confirmedTotal)}</strong></div>
      <div class="stat-box"><span>Pending Admin</span><strong>${rp(fin.pendingTotal)}</strong></div>
      <div class="stat-box"><span>Pesanan Masuk</span><strong>${fin.orders.length}</strong></div>
      <div class="stat-box"><span>Lunas</span><strong>${fin.orders.filter(x => x.status === 'paid').length}</strong></div>
    </div>
    <div class="section-bar"><h3>Daftar Transaksi Produkmu</h3></div>
    <div class="card">
      ${fin.orders.length ? fin.orders.map(o => `
        <div class="order-row">
          <div>
            <div class="fw-700">${esc(o.id)}</div>
            <div class="meta">${esc(o.mineItemsText)}</div>
            <div class="meta">Pembeli: ${esc(o.buyerName)} · ${formatDate(o.createdAt)}</div>
          </div>
          <div class="order-right">
            <strong>${rp(o.subtotal)}</strong>
            <span class="status ${o.status}">${esc(o.statusText)}</span>
          </div>
        </div>
      `).join('') : '<p class="meta">Belum ada transaksi untuk produkmu.</p>'}
    </div>
  `;
}

// ===== Super Admin Dashboard =====
function renderAdmin() {
  if (!isAdmin()) return show('akun');
  const el = $('admin-content');
  const nonAdminUsers = state.users.filter(u => u.role !== 'admin');
  const paidCount = state.orders.filter(o => o.status === 'paid').length;
  const pendingCount = state.orders.filter(o => o.status !== 'paid').length;

  let tabBody = '';
  if (state.adminTab === 'transaksi') {
    tabBody = `<div class="card">${state.orders.length ? state.orders.map(o => `
      <div class="order-row">
        <div>
          <div class="fw-700">${esc(o.id)} · ${esc(o.buyerName)}</div>
          <div class="meta">${esc(o.items)}</div>
          <div class="meta">${formatDate(o.createdAt)}</div>
        </div>
        <div class="order-right">
          <strong>${rp(o.total)}</strong>
          <span class="status ${o.status}">${esc(o.statusText)}</span>
          ${o.status !== 'paid' ? `<button class="btn fill btn-sm" onclick="adminConfirmPayment('${esc(o.id)}')">Konfirmasi Bayar</button>` : '<span class="meta">Terverifikasi</span>'}
        </div>
      </div>`).join('') : '<p class="meta">Belum ada transaksi.</p>'}</div>`;
  } else if (state.adminTab === 'produk') {
    tabBody = `
      <div class="btns" style="margin-top:0">
        <button class="btn fill btn-sm" onclick="openProductFormModal()">+ Tambah Produk</button>
      </div>
      ${state.products.map(p => `
        <div class="card">
          <div class="crop">
            <div class="em-sm">${productArtwork(p)}</div>
            <div style="flex:1;min-width:0">
              <div class="fw-700">${esc(p.name)}</div>
              <div class="meta">${esc(p.producer)} (owner_id: ${esc(p.owner_id)}) · ${rp(p.price)}/${esc(p.unit)}</div>
              <div class="meta">Kategori: ${esc(formatCategories(p))}</div>
            </div>
          </div>
          <div class="btns" style="align-items:center;justify-content:space-between">
            <div class="stock-inline">
              <span class="meta">Stok:</span>
              <input type="number" min="0" id="adm-stock-${esc(p.id)}" value="${p.stock}">
              <button class="btn btn-sm fill" onclick="adminUpdateStock('${esc(p.id)}')">Simpan Stok</button>
            </div>
            <div style="display:flex;gap:6px">
              <button class="btn btn-sm" onclick="openProductFormModal('${esc(p.id)}')">Edit</button>
              <button class="btn btn-sm danger" onclick="deleteProduct('${esc(p.id)}')">Hapus</button>
            </div>
          </div>
        </div>
      `).join('')}
    `;
  } else {
    tabBody = `
      <div class="btns" style="margin-top:0">
        <button class="btn fill btn-sm" onclick="openUserFormModal()">+ Tambah Pengguna</button>
      </div>
      ${nonAdminUsers.length ? nonAdminUsers.map(u => `
        <div class="card admin-user-row">
          <div>
            <div class="fw-700">${esc(u.fullName || u.username)} <span class="badge">${esc(u.role)}</span></div>
            <div class="meta">@${esc(u.username)} · user_id: ${esc(u.user_id)}</div>
            <div class="meta">Password: <strong>${esc(u.password || '-')}</strong></div>
          </div>
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
            <select onchange="adminChangeRole('${esc(u.user_id)}', this.value)">
              <option value="konsumen" ${u.role === 'konsumen' ? 'selected' : ''}>Konsumen</option>
              <option value="petani" ${u.role === 'petani' ? 'selected' : ''}>Petani</option>
            </select>
            <button class="btn btn-sm" onclick="openUserFormModal('${esc(u.user_id)}')">Edit</button>
            <button class="btn btn-sm danger" onclick="adminDeleteUser('${esc(u.user_id)}')">Hapus</button>
          </div>
        </div>
      `).join('') : '<div class="card"><p class="meta">Belum ada pengguna terdaftar.</p></div>'}
    `;
  }
  el.innerHTML = `
    <div class="hero">
      <div class="hero-kicker">SUPER ADMIN CONTROL</div>
      <h2>Dashboard Admin</h2>
      <p>Kelola pengguna, stok seluruh petani, dan verifikasi pembayaran.</p>
    </div>
    <div class="stats-grid">
      <div class="stat-box"><span>Pending Bayar</span><strong>${pendingCount}</strong></div>
      <div class="stat-box"><span>Sudah Lunas</span><strong>${paidCount}</strong></div>
      <div class="stat-box"><span>Total Produk</span><strong>${state.products.length}</strong></div>
      <div class="stat-box"><span>Pengguna</span><strong>${nonAdminUsers.length}</strong></div>
    </div>
    <div class="sub-tabs">
      <button class="sub-tab ${state.adminTab === 'transaksi' ? 'on' : ''}" onclick="state.adminTab='transaksi'; renderAdmin()">Verifikasi Pembayaran (${pendingCount})</button>
      <button class="sub-tab ${state.adminTab === 'produk' ? 'on' : ''}" onclick="state.adminTab='produk'; renderAdmin()">Kelola Stok &amp; Produk</button>
      <button class="sub-tab ${state.adminTab === 'users' ? 'on' : ''}" onclick="state.adminTab='users'; renderAdmin()">Kelola Pengguna</button>
    </div>
    ${tabBody}
  `;
}

function openUserFormModal(editId = '') {
  if (!isAdmin()) return toast('Hanya Admin yang dapat mengelola pengguna.');

  const titleEl = $('uf-title');
  const submitEl = $('uf-submit');
  const idEl = $('uf-id');

  if (editId) {
    const u = state.users.find(x => x.user_id === editId && x.role !== 'admin');
    if (!u) return toast('Pengguna tidak ditemukan.');

    if (titleEl) titleEl.textContent = 'Edit Pengguna';
    if (submitEl) submitEl.textContent = 'Simpan Perubahan';
    if (idEl) idEl.value = u.user_id;

    $('uf-fullname').value = u.fullName || '';
    $('uf-username').value = u.username || '';
    $('uf-password').value = u.password || '';
    $('uf-role').value = u.role === 'petani' ? 'petani' : 'konsumen';
    $('uf-address').value = u.address || '';
  } else {
    if (titleEl) titleEl.textContent = 'Tambah Pengguna Baru';
    if (submitEl) submitEl.textContent = 'Simpan Pengguna';
    if (idEl) idEl.value = '';

    $('uf-fullname').value = '';
    $('uf-username').value = '';
    $('uf-password').value = '';
    $('uf-role').value = 'konsumen';
    $('uf-address').value = '';
  }

  $('modal-user-form')?.classList.add('open');
}

function closeUserFormModal() {
  $('modal-user-form')?.classList.remove('open');
}

function adminSaveUser() {
  if (!isAdmin()) return toast('Hanya Admin yang dapat mengelola pengguna.');

  const editId = $('uf-id') ? $('uf-id').value.trim() : '';
  const fullName = $('uf-fullname').value.trim();
  const username = $('uf-username').value.trim();
  const password = $('uf-password').value;
  const role = $('uf-role').value === 'petani' ? 'petani' : 'konsumen';
  const address = $('uf-address').value.trim();

  if (!/^[a-zA-Z0-9_.-]{3,24}$/.test(username)) {
    return toast('Username 3–24 karakter (huruf/angka/_.-)');
  }
  if (password.length < 6) {
    return toast('Kata sandi minimal 6 karakter.');
  }

  const duplicate = state.users.some(u =>
    u.username.toLowerCase() === username.toLowerCase() && u.user_id !== editId
  );
  if (duplicate) {
    return toast('Username sudah digunakan.');
  }

  if (editId) {
    const u = state.users.find(x => x.user_id === editId && x.role !== 'admin');
    if (!u) return toast('Pengguna tidak ditemukan.');

    u.fullName = fullName || username;
    u.username = username;
    u.password = password;
    u.role = role;
    u.address = address;

    // Sinkronkan nama penjual di produk milik user ini
    state.products.forEach(p => {
      if (p.owner_id === u.user_id) {
        p.producer = u.fullName;
        syncUpsertProduct(p);
      }
    });
    saveProducts();
    saveUsers();
    syncUpsertUser(u);
    closeUserFormModal();
    toast(`Data pengguna @${username} berhasil diperbarui.`);
  } else {
    const newUser = {
      user_id: uid('usr'),
      username,
      password,
      fullName: fullName || username,
      address,
      photoUrl: '',
      role,
      active: true,
      createdAt: new Date().toISOString()
    };
    state.users.push(newUser);
    saveUsers();
    syncUpsertUser(newUser);
    closeUserFormModal();
    toast(`Pengguna @${username} (${role}) berhasil ditambahkan.`);
  }

  renderAdmin();
}

function adminCreateUser() {
  adminSaveUser();
}

function adminConfirmPayment(orderId) {
  if (!isAdmin()) return toast('Hanya Admin yang berhak mengonfirmasi pembayaran.');
  const o = state.orders.find(x => x.id === orderId);
  if (!o || o.status === 'paid') return;
  if (!confirm(`Konfirmasi pembayaran ${rp(o.total)} untuk pesanan ${o.id} sebagai LUNAS?`)) return;
  o.status = 'paid';
  o.statusText = 'Lunas (Dikonfirmasi Admin)';
  o.paidAt = new Date().toISOString();
  o.approvedBy = state.username;
  saveOrders();
  syncUpsertOrder(o);
  toast(`Pesanan ${o.id} berhasil dikonfirmasi Lunas.`);
  if (state.activeScreen === 'keuangan') renderKeuangan();
  else renderAdmin();
}

function adminUpdateStock(productId) {
  if (!isAdmin()) return;
  const input = $(`adm-stock-${productId}`);
  const p = state.products.find(x => x.id === productId);
  if (!p || !input) return;
  p.stock = Math.max(0, Number(input.value) || 0);
  saveProducts();
  syncUpsertProduct(p);
  toast(`Stok ${p.name} diperbarui menjadi ${p.stock}.`);
  renderAdmin();
}

function adminChangeRole(userId, newRole) {
  if (!isAdmin() || !['konsumen', 'petani'].includes(newRole)) return;
  const u = state.users.find(x => x.user_id === userId && x.role !== 'admin');
  if (!u) return;
  u.role = newRole;
  saveUsers();
  syncUpsertUser(u);
  toast(`Role ${u.username} diubah menjadi ${newRole}.`);
  renderAdmin();
}

function adminDeleteUser(userId) {
  if (!isAdmin()) return;
  const u = state.users.find(x => x.user_id === userId && x.role !== 'admin');
  if (!u) return;

  const ownedProducts = state.products.filter(p => p.owner_id === userId);
  const msg = ownedProducts.length
    ? `Hapus akun @${u.username}? (${ownedProducts.length} produk miliknya juga akan ikut dihapus dari Lapak)`
    : `Hapus akun @${u.username}?`;

  if (!confirm(msg)) return;

  const removedIds = new Set(ownedProducts.map(p => p.id));
  state.users = state.users.filter(x => x.user_id !== userId);
  state.products = state.products.filter(p => p.owner_id !== userId);
  state.cart = state.cart.filter(c => !removedIds.has(c.id));

  saveUsers();
  saveProducts();
  saveCart();
  syncDeleteUser(userId);
  removedIds.forEach(pid => syncDeleteProduct(pid));
  rebuildNav();
  toast(`Akun @${u.username} beserta produknya dihapus.`);
  renderAdmin();
}

// ===== Profil / Akun =====
function renderAkun() {
  const el = $('akun-content');
  if (!isLoggedIn()) {
    el.innerHTML = `
      <div class="login-card text-center">
        <img class="account-logo" src="assets/logo-tanilur.png" alt="Logo TANILUR" onerror="this.style.display='none'">
        <h2>Selamat Datang di TANILUR</h2>
        <p class="subtitle">Pilih akses untuk belanja hasil tani segar atau mulai menjual hasil panenmu.</p>
        <button class="btn fill btn-lg" style="width:100%;margin-top:12px" onclick="openLoginModal('konsumen')">Masuk / Daftar Konsumen</button>
        <button class="btn btn-lg" style="width:100%;margin-top:8px" onclick="openLoginModal('petani')">Daftar / Masuk Petani</button>
      </div>
    `;
    return;
  }

  const user = getCurrentUser();
  const roleLabel = user.role === 'admin' ? 'Super Admin' : user.role === 'petani' ? 'Petani (Penjual)' : 'Konsumen';
  const isDataUrl = user.photoUrl && user.photoUrl.startsWith('data:image/');

  el.innerHTML = `
    <div class="card text-center" style="padding:20px">
      <div class="profile-avatar" id="prof-preview-avatar">
        ${user.photoUrl ? `<img src="${esc(user.photoUrl)}" alt="${esc(user.fullName)}">` : esc((user.fullName || user.username)[0].toUpperCase())}
      </div>
      <div class="fw-700" style="font-size:18px">${esc(user.fullName || user.username)}</div>
      <div class="meta">@${esc(user.username)} · ID: ${esc(user.user_id)}</div>
      <div style="margin-top:8px"><span class="badge good">${roleLabel}</span></div>
    </div>

    <div class="card">
      <h3 style="margin-bottom:8px">Edit Profil</h3>
      <div class="lbl">Nama Lengkap</div>
      <input type="text" id="prof-name" value="${esc(user.fullName || '')}">

      <div class="lbl">Alamat</div>
      <input type="text" id="prof-address" value="${esc(user.address || '')}" placeholder="Alamat pengiriman / lokasi kebun">

      <div class="lbl">Upload Foto Profil dari Perangkat</div>
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
        <input type="file" id="prof-photo-file" accept="image/*" style="display:none" onchange="handleProfilePhotoFile(this)">
        <button type="button" class="btn btn-sm" onclick="document.getElementById('prof-photo-file').click()">Pilih Foto</button>
        ${user.photoUrl ? `<button type="button" class="btn btn-sm danger" onclick="removeProfilePhoto()">Hapus Foto</button>` : ''}
        <span class="meta" id="prof-photo-status">${isDataUrl ? 'Foto dari perangkat tersimpan' : 'Format JPG/PNG/WebP'}</span>
      </div>

      <div class="lbl">Atau URL Foto Profil (opsional)</div>
      <input type="url" id="prof-photo" value="${isDataUrl ? '' : esc(user.photoUrl || '')}" placeholder="https://...">

      <button class="btn fill mt-12" style="width:100%" onclick="saveProfile()">Simpan Perubahan Profil</button>
    </div>

    <div class="card">
      <h3 style="margin-bottom:8px">Ganti Kata Sandi</h3>
      <div class="lbl">Kata Sandi Lama</div>
      <input type="password" id="prof-old-pass" placeholder="Masukkan kata sandi saat ini">

      <div class="lbl">Kata Sandi Baru</div>
      <input type="password" id="prof-new-pass" placeholder="Minimal 6 karakter">

      <div class="lbl">Konfirmasi Kata Sandi Baru</div>
      <input type="password" id="prof-confirm-pass" placeholder="Ulangi kata sandi baru">

      <button class="btn fill mt-12" style="width:100%" onclick="changePassword()">Simpan Kata Sandi</button>
    </div>

    <div class="card">
      ${isAdmin() ? `<button class="btn fill" style="width:100%" onclick="show('admin')">Buka Dashboard Admin</button>` : ''}
      ${isPetani() ? `<button class="btn fill" style="width:100%" onclick="show('toko')">Kelola Toko Saya</button>` : ''}
      ${isKonsumen() ? `<button class="btn fill" style="width:100%" onclick="activatePetaniMode()">Aktifkan Toko / Jadi Petani</button>` : ''}
      ${(isPetani() || isAdmin()) ? `<button class="btn mt-8" style="width:100%" onclick="show('keuangan')">Laporan Keuangan</button>` : ''}
      <button class="btn danger mt-8" style="width:100%" onclick="logout()">Keluar dari Akun</button>
    </div>
  `;
}

function handleProfilePhotoFile(input) {
  const file = input.files && input.files[0];
  if (!file) return;
  const status = $('prof-photo-status');
  if (status) status.textContent = 'Memproses gambar...';

  compressImageFile(
    file,
    256,
    0.8,
    compressedDataUrl => {
      const user = getCurrentUser();
      if (!user) return;
      user.photoUrl = compressedDataUrl;
      if (saveUsers()) {
        syncUpsertUser(user);
        updateHeader();
        toast('Foto profil berhasil diperbarui.');
        renderAkun();
      } else {
        toast('Penyimpanan penuh, gunakan foto yang lebih kecil.');
      }
    },
    errMsg => {
      if (status) status.textContent = 'Format JPG/PNG/WebP';
      toast(errMsg);
    }
  );
}

function removeProfilePhoto() {
  const user = getCurrentUser();
  if (!user) return;
  user.photoUrl = '';
  saveUsers();
  syncUpsertUser(user);
  updateHeader();
  toast('Foto profil dihapus.');
  renderAkun();
}

function saveProfile() {
  const user = getCurrentUser();
  if (!user) return;

  user.fullName = $('prof-name').value.trim() || user.username;
  user.address = $('prof-address').value.trim();

  const urlInput = $('prof-photo').value.trim();
  if (urlInput) {
    user.photoUrl = urlInput;
  }

  // Sinkronkan nama penjual di produk milik user ini
  state.products.forEach(p => {
    if (p.owner_id === user.user_id) {
      p.producer = user.fullName;
      syncUpsertProduct(p);
    }
  });

  saveProducts();
  saveUsers();
  syncUpsertUser(user);
  updateHeader();
  toast('Profil berhasil diperbarui.');
  renderAkun();
}

function changePassword() {
  const user = getCurrentUser();
  if (!user) return;

  const oldPass = $('prof-old-pass').value;
  const newPass = $('prof-new-pass').value;
  const confirmPass = $('prof-confirm-pass').value;

  if (!oldPass || !newPass || !confirmPass) {
    return toast('Semua kolom kata sandi wajib diisi.');
  }
  if (oldPass !== user.password) {
    return toast('Kata sandi lama tidak sesuai.');
  }
  if (newPass.length < 6) {
    return toast('Kata sandi baru minimal 6 karakter.');
  }
  if (newPass !== confirmPass) {
    return toast('Konfirmasi kata sandi baru tidak cocok.');
  }

  user.password = newPass;
  saveUsers();
  syncUpsertUser(user);

  $('prof-old-pass').value = '';
  $('prof-new-pass').value = '';
  $('prof-confirm-pass').value = '';
  toast('Kata sandi berhasil diperbarui.');
}

function activatePetaniMode() {
  const user = getCurrentUser();
  if (!user || isAdmin()) return;
  if (!confirm('Aktifkan fitur Toko Saya di akun ini? Kamu tetap bisa belanja sekaligus mulai menjual hasil tani.')) return;

  user.role = 'petani';
  state.role = 'petani';
  saveUsers();
  saveSession();
  syncUpsertUser(user);
  rebuildNav();
  updateHeader();
  toast('Akun berhasil diupgrade menjadi Petani. Sekarang kamu bisa jual & beli!');
  show('toko');
}

// ===== Auth =====
function openLoginModal(preferredRole = 'konsumen') {
  state.loginPreferred = preferredRole;
  setAuthMode('login');
  $('auth-username').value = '';
  $('auth-password').value = '';
  $('modal-login').classList.add('open');
}

function closeLoginModal() { $('modal-login')?.classList.remove('open'); }

function setAuthMode(mode) {
  state.authMode = mode === 'register' ? 'register' : 'login';
  const reg = state.authMode === 'register';
  $('auth-title').textContent = reg ? 'Buat Akun TANILUR' : 'Masuk ke TANILUR';
  $('auth-subtitle').textContent = reg ? 'Pilih role sebagai Konsumen atau Petani' : 'Masuk dengan username dan kata sandi';
  $('auth-submit').textContent = reg ? 'Daftar Sekarang' : 'Masuk';
  $('auth-submit').onclick = reg ? registerAccount : loginAccount;
  $('register-name-wrap').classList.toggle('hidden', !reg);
  $('register-role-wrap').classList.toggle('hidden', !reg);
  $('auth-switch-text').textContent = reg ? 'Sudah punya akun?' : 'Belum punya akun?';
  $('auth-switch-btn').textContent = reg ? 'Masuk' : 'Daftar sekarang';
  $('auth-switch-btn').onclick = () => setAuthMode(reg ? 'login' : 'register');
  selectLoginRole(state.loginPreferred);
}

function selectLoginRole(role) {
  state.loginPreferred = role === 'petani' ? 'petani' : 'konsumen';
  $$('#modal-login .role-chip').forEach(c => c.classList.toggle('active', c.dataset.role === state.loginPreferred));
}

function registerAccount() {
  const fullName = $('auth-fullname').value.trim();
  const username = $('auth-username').value.trim();
  const password = $('auth-password').value;

  if (!/^[a-zA-Z0-9_.-]{3,24}$/.test(username)) return toast('Username 3–24 karakter (huruf/angka/_.-)');
  if (password.length < 6) return toast('Kata sandi minimal 6 karakter.');
  if (state.users.some(u => u.username.toLowerCase() === username.toLowerCase())) return toast('Username sudah digunakan.');

  const user = {
    user_id: uid('usr'),
    username,
    password,
    fullName: fullName || username,
    address: '',
    photoUrl: '',
    role: state.loginPreferred,
    active: true,
    createdAt: new Date().toISOString()
  };

  state.users.push(user);
  saveUsers();
  syncUpsertUser(user);
  establishSession(user);
  toast(`Akun ${user.role} berhasil dibuat.`);
}

function loginAccount() {
  const username = $('auth-username').value.trim();
  const password = $('auth-password').value;
  const user = state.users.find(u => u.username.toLowerCase() === username.toLowerCase() && u.password === password && u.active !== false);
  if (!user) return toast('Username atau kata sandi salah.');
  establishSession(user);
  toast(`Selamat datang, ${user.fullName || user.username}!`);
}

function establishSession(user) {
  state.userId = user.user_id;
  state.username = user.username;
  state.role = user.role;
  saveSession();
  closeLoginModal();
  rebuildNav();
  updateHeader();

  if (state.pendingAction) {
    const act = state.pendingAction;
    state.pendingAction = null;
    if (act.type === 'cart') return addToCart(act.productId);
    if (act.type === 'buy') return buyNow(act.productId);
  }
  if (user.role === 'admin') show('admin');
  else if (user.role === 'petani') show('toko');
  else show('beranda');
}

function logout() {
  state.userId = null;
  state.username = '';
  state.role = 'guest';
  state.cart = [];
  saveSession();
  saveCart();
  rebuildNav();
  updateHeader();
  toast('Berhasil keluar.');
  show('beranda');
}

// ===== Asisten AI Interaktif =====
function renderAI() {
  const el = $('ai-content');
  el.innerHTML = `
    <div class="ai-box">
      <h2 style="margin-top:4px">Asisten AI Tanilur</h2>
      <div class="ai-messages" id="ai-messages">
        ${state.aiMessages.map(m => `<div class="ai-msg ${m.role}">${esc(m.text)}</div>`).join('')}
      </div>
      <div class="ai-suggestions">
        <button class="chip" onclick="sendAI('Rekomendasi sayur segar')">Rekomendasi sayur</button>
        <button class="chip" onclick="sendAI('Cara pembayaran')">Cara bayar</button>
        <button class="chip" onclick="sendAI('Tips menanam cabai')">Tips tanam cabai</button>
        <button class="chip" onclick="sendAI('Status pesanan saya')">Cek pesanan</button>
      </div>
      <div class="ai-input-row">
        <input type="text" id="ai-input" placeholder="Tulis pertanyaanmu di sini..." onkeydown="if(event.key==='Enter') sendAI()">
        <button class="btn fill" onclick="sendAI()">Kirim</button>
      </div>
    </div>
  `;
  const box = $('ai-messages');
  if (box) box.scrollTop = box.scrollHeight;
}

function generateAIReply(q) {
  const text = q.toLowerCase();
  if (text.includes('bayar') || text.includes('checkout') || text.includes('qris')) {
    return 'Alur pembayaran di TANILUR:\n1. Tambahkan produk ke Keranjang lalu klik Checkout.\n2. Scan QRIS yang muncul dan bayar sesuai nominal.\n3. Admin akan memverifikasi dan mengubah status pesanan menjadi Lunas.';
  }
  if (text.includes('pesanan') || text.includes('status') || text.includes('transaksi')) {
    if (!isLoggedIn()) return 'Silakan masuk terlebih dahulu agar saya bisa mengecek status pesananmu.';
    const myOrders = isAdmin() ? state.orders : state.orders.filter(o => o.buyer_user_id === state.userId);
    if (!myOrders.length) return 'Belum ada transaksi yang tercatat di akunmu saat ini.';
    const latest = myOrders[0];
    return `Transaksi terakhirmu (${latest.id}):\n• Total: ${rp(latest.total)}\n• Status: ${latest.statusText}\n• Item: ${latest.items}`;
  }
  if (text.includes('sayur') || text.includes('buah') || text.includes('rekomendasi') || text.includes('produk')) {
    const cat = text.includes('buah') ? 'buah' : text.includes('bumbu') ? 'bumbu' : 'sayur';
    const picks = state.products.filter(p => getProductCategories(p).includes(cat) && p.stock > 0).slice(0, 3);
    if (!picks.length) return 'Saat ini stok pada kategori tersebut sedang kosong.';
    return `Rekomendasi ${cat} segar tersedia:\n` + picks.map(p => `• ${p.name} — ${rp(p.price)}/${p.unit} (stok ${p.stock})`).join('\n');
  }
  if (text.includes('cabai') || text.includes('tanam') || text.includes('tips') || text.includes('hama')) {
    return 'Tips budidaya singkat:\n• Pastikan tanah gembur, pH netral (6–7), dan drainase baik.\n• Siram pagi/sore secukupnya agar akar tidak busuk.\n• Gunakan pupuk organik/kompos secara berkala dan pantau hama di balik daun.';
  }
  if (text.includes('jual') || text.includes('petani') || text.includes('toko')) {
    return 'Untuk berjualan, daftar/masuk sebagai Petani lalu buka menu "Toko Saya". Kamu bisa mengunggah produk dan hanya akunmu sendiri (berdasarkan owner_id) yang dapat mengedit atau menghapus produk tersebut.';
  }
  return 'Terima kasih atas pertanyaannya! Kamu bisa menanyakan rekomendasi produk (sayur/buah/bumbu), cara pembayaran, tips pertanian, atau status pesananmu.';
}

function sendAI(presetText) {
  const input = $('ai-input');
  const text = (presetText || (input && input.value) || '').trim();
  if (!text) return;
  if (input) input.value = '';
  state.aiMessages.push({ role: 'user', text });
  state.aiMessages.push({ role: 'bot', text: generateAIReply(text) });
  save(STORAGE.aiChat, state.aiMessages.slice(-40));
  renderAI();
}

// ===== Utils =====
function formatDate(iso) {
  if (!iso) return '-';
  const d = new Date(iso);
  return isNaN(d.getTime()) ? '-' : d.toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' });
}

function toggleTheme() {
  const root = document.documentElement;
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  try { localStorage.setItem(STORAGE.theme, next); } catch (e) {}
}

function installPWA() {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  deferredInstallPrompt.userChoice.finally(() => {
    deferredInstallPrompt = null;
    $('btn-install-pwa')?.classList.add('hidden');
  });
}

// ===== Init =====
function init() {
  loadAllData();
  try {
    const savedTheme = localStorage.getItem(STORAGE.theme);
    if (savedTheme === 'dark' || savedTheme === 'light') {
      document.documentElement.setAttribute('data-theme', savedTheme);
    }
  } catch (e) {}

  rebuildNav();
  updateHeader();

  const params = new URLSearchParams(window.location.search);
  const startTab = params.get('tab');
  const allowed = ['beranda', 'keranjang', 'pesanan', 'toko', 'keuangan', 'admin', 'ai', 'akun'];
  show(allowed.includes(startTab) ? startTab : 'beranda');

  $('search-input')?.addEventListener('input', e => {
    state.searchQ = e.target.value || '';
    renderBeranda();
  });

  ['modal-login', 'modal-product', 'modal-product-form', 'modal-user-form'].forEach(id => {
    $(id)?.addEventListener('click', e => {
      if (e.target.id === id) $(id).classList.remove('open');
    });
  });

  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    deferredInstallPrompt = e;
    $('btn-install-pwa')?.classList.remove('hidden');
  });

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js')
      .then(reg => console.log('SW aktif:', reg.scope))
      .catch(err => console.error('SW gagal:', err));
  }

  // Tarik & sinkronkan data terbaru dari Supabase
  syncFromSupabase();
}

document.addEventListener('DOMContentLoaded', init);