/**
 * Ma'lumotlar ombori — sof JavaScript, native kutubxonasiz.
 * Shu sababli Vercel / Render / Railway / VPS — hamma joyda muammosiz ishlaydi.
 *
 * Lokalda (yoki serverda) ma'lumotlar JSON faylga saqlanadi.
 * Vercel kabi serverless muhitda faqat xotirada saqlanadi (demo uchun yetarli).
 */
const fs = require('fs');
const path = require('path');
const seed = require('./data');

const IS_SERVERLESS = !!(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME || process.env.NETLIFY);
const DATA_DIR = IS_SERVERLESS ? '/tmp' : path.join(__dirname, '..', 'data');
const FILE = path.join(DATA_DIR, 'db.json');

const clone = o => JSON.parse(JSON.stringify(o));

const db = {
  branches: [], services: [], barbers: [], barberServices: [],
  bookings: [], payments: [], reviews: [], blockedSlots: [],
  seq: { booking: 0, payment: 0, review: 0 }
};

function resetToSeed() {
  db.branches = clone(seed.branches);
  db.services = clone(seed.services);
  db.barbers = clone(seed.barbers);
  db.barberServices = clone(seed.barberServices);
  db.reviews = clone(seed.reviews);
  db.bookings = []; db.payments = []; db.blockedSlots = [];
  db.seq = { booking: 0, payment: 0, review: db.reviews.length };
}

function load() {
  try {
    if (fs.existsSync(FILE)) {
      const j = JSON.parse(fs.readFileSync(FILE, 'utf8'));
      if (j && Array.isArray(j.services) && j.services.length) { Object.assign(db, j); return 'file'; }
    }
  } catch (e) { console.warn('⚠️  db.json o\'qilmadi, demo ma\'lumotlar yuklanadi:', e.message); }
  resetToSeed();
  save();
  return 'seed';
}

let saveTimer = null;
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try {
      if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
      fs.writeFileSync(FILE, JSON.stringify(db));
    } catch { /* read-only FS — muammo emas, xotirada ishlaymiz */ }
  }, 150);
}

/* --------------------- SO'ROVLAR --------------------- */
const Q = {
  /* --- filiallar --- */
  branches: () => db.branches,
  branch: id => db.branches.find(b => b.id === +id),

  /* --- xizmatlar --- */
  services({ category, barberId } = {}) {
    let list = db.services.filter(s => s.active);
    if (category && category !== 'all') list = list.filter(s => s.category === category);
    if (barberId) {
      const ids = new Set(db.barberServices.filter(x => x.barber_id === +barberId).map(x => x.service_id));
      list = list.filter(s => ids.has(s.id));
    }
    return [...list].sort((a, b) => (b.popular - a.popular) || (a.price - b.price));
  },
  service: id => db.services.find(s => s.id === +id),
  servicesByIds: ids => ids.map(i => db.services.find(s => s.id === +i)).filter(Boolean),

  /* --- masterlar --- */
  barbers({ serviceId, branchId, home } = {}) {
    let list = db.barbers.filter(b => b.active);
    if (branchId) list = list.filter(b => b.branch_id === +branchId);
    if (home) list = list.filter(b => b.home_service);
    if (serviceId) {
      const ids = new Set(db.barberServices.filter(x => x.service_id === +serviceId).map(x => x.barber_id));
      list = list.filter(b => ids.has(b.id));
    }
    return [...list].sort((a, b) => (b.rating - a.rating) || (b.experience - a.experience))
      .map(b => Q.decorateBarber(b));
  },
  barber: id => { const b = db.barbers.find(x => x.id === +id); return b ? Q.decorateBarber(b) : null; },
  decorateBarber(b) {
    const br = Q.branch(b.branch_id) || {};
    const ids = db.barberServices.filter(x => x.barber_id === b.id).map(x => x.service_id);
    return { ...b,
      branch_name: br.name, address_uz: br.address_uz, address_ru: br.address_ru, address_en: br.address_en,
      lat: br.lat, lng: br.lng,
      services: Q.servicesByIds(ids).map(s => ({ id: s.id, slug: s.slug, name_uz: s.name_uz, name_ru: s.name_ru, name_en: s.name_en })) };
  },

  /* --- sharhlar --- */
  reviews(limit = 30) {
    return [...db.reviews].reverse().slice(0, limit).map(r => {
      const b = db.barbers.find(x => x.id === r.barber_id) || {};
      return { ...r, barber_name: b.full_name, photo: b.photo };
    });
  },
  addReview({ barberId, author, rating, comment }) {
    const r = { id: ++db.seq.review, barber_id: +barberId, author, rating, comment,
                created_at: new Date().toISOString() };
    db.reviews.push(r);
    const b = db.barbers.find(x => x.id === +barberId);
    if (b) {
      const all = db.reviews.filter(x => x.barber_id === b.id);
      b.rating = Math.round(all.reduce((a, x) => a + x.rating, 0) / all.length * 10) / 10;
      b.reviews_count += 1;
    }
    save(); return r;
  },

  /* --- bronlar --- */
  bookingsOf(barberId, date) {
    return db.bookings.filter(b => b.barber_id === +barberId && b.date === date && b.status !== 'cancelled');
  },
  blocked(barberId, date) {
    return db.blockedSlots.filter(b => b.barber_id === +barberId && b.date === date);
  },
  addBooking(b) {
    b.id = ++db.seq.booking;
    b.created_at = new Date().toISOString();
    db.bookings.push(b); save(); return b;
  },
  bookingByCode: code => db.bookings.find(b => b.code === String(code).toUpperCase()),
  bookingById: id => db.bookings.find(b => b.id === +id),
  bookingsByPhone: phone => [...db.bookings].filter(b => b.phone === phone).reverse().slice(0, 20),
  allBookings: () => db.bookings,

  /* to'liq ma'lumotli bron obyekti */
  fullBooking(code) {
    const b = Q.bookingByCode(code);
    if (!b) return null;
    const barber = db.barbers.find(x => x.id === b.barber_id) || {};
    const branch = Q.branch(b.branch_id) || {};
    const pay = [...db.payments].reverse().find(p => p.booking_id === b.id);
    return { ...b,
      barber_name: barber.full_name, barber_photo: barber.photo, barber_phone: barber.phone,
      branch_name: branch.name, address_uz: branch.address_uz, address_ru: branch.address_ru,
      address_en: branch.address_en, lat: branch.lat, lng: branch.lng,
      services: Q.servicesByIds(String(b.service_ids).split(',')),
      payment: pay ? { card_mask: pay.card_mask, card_type: pay.card_type, status: pay.status, receipt: pay.receipt } : undefined };
  },

  /* --- to'lovlar --- */
  addPayment(p) { p.id = ++db.seq.payment; p.created_at = new Date().toISOString(); db.payments.push(p); save(); return p; },
  payment: id => db.payments.find(p => p.id === +id),

  save, resetToSeed, raw: db
};

const source = load();
console.log(`🗂  Ma'lumotlar: ${source === 'file' ? 'saqlangan fayldan' : 'demo (seed)'} · ${db.services.length} xizmat · ${db.barbers.length} master`);

module.exports = Q;
