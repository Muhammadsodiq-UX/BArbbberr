/**
 * Ochiq API — sayt va Telegram bot shu endpointlardan foydalanadi.
 */
const express = require('express');
const S = require('../store');
const U = require('../utils');

const router = express.Router();
const HOME_FEE = 50000;          // uyga chiqish uchun qo'shimcha to'lov (so'm)
const HOME_MIN_ORDER = 80000;    // uyga xizmat uchun minimal buyurtma

/* ------------------------------------------------------------------ */
/*  MA'LUMOTNOMA                                                       */
/* ------------------------------------------------------------------ */

router.get('/config', (req, res) => {
  res.json({ homeFee: HOME_FEE, homeMinOrder: HOME_MIN_ORDER,
    workHours: { start: '08:00', end: '20:00' }, slotStep: U.SLOT_STEP, currency: "so'm" });
});

router.get('/branches', (req, res) => res.json(S.branches()));

router.get('/services', (req, res) => {
  res.json(S.services({ category: req.query.category, barberId: req.query.barberId }));
});

router.get('/barbers', (req, res) => {
  res.json(S.barbers({ serviceId: req.query.serviceId, branchId: req.query.branchId, home: req.query.home === '1' }));
});

router.get('/barbers/:id', (req, res) => {
  const b = S.barber(req.params.id);
  if (!b) return res.status(404).json({ error: 'Sartarosh topilmadi' });
  b.reviews = S.reviews(100).filter(r => r.barber_id === b.id).slice(0, 20);
  res.json(b);
});

router.get('/reviews', (req, res) => res.json(S.reviews(30)));

router.post('/reviews', (req, res) => {
  const { barberId, author, rating, comment } = req.body || {};
  if (!barberId || !author || !rating) return res.status(400).json({ error: "Ma'lumot to'liq emas" });
  if (!S.barber(barberId)) return res.status(404).json({ error: 'Sartarosh topilmadi' });
  S.addReview({ barberId, author: String(author).slice(0, 60),
    rating: Math.max(1, Math.min(5, Number(rating))), comment: String(comment || '').slice(0, 400) });
  res.json({ ok: true });
});

/* ------------------------------------------------------------------ */
/*  BO'SH VAQTLAR                                                      */
/* ------------------------------------------------------------------ */

/** GET /api/slots?barberId=1&date=2026-08-17&duration=45 */
router.get('/slots', (req, res) => {
  const { barberId, date } = req.query;
  const duration = Number(req.query.duration || 30);
  if (!barberId || !date) return res.status(400).json({ error: 'barberId va date kerak' });

  const barber = S.barber(barberId);
  if (!barber) return res.status(404).json({ error: 'Sartarosh topilmadi' });

  const daysOff = Array.isArray(barber.days_off) ? barber.days_off : [];
  const dow = new Date(date + 'T00:00:00').getDay();
  if (daysOff.includes(dow)) return res.json({ dayOff: true, slots: [] });

  const open = U.toMin(barber.work_start || '08:00');
  const close = U.toMin(barber.work_end || '20:00');

  const busy = S.bookingsOf(barberId, date).map(b => [U.toMin(b.time), U.toMin(b.time) + b.duration]);
  S.blocked(barberId, date).forEach(b => busy.push([U.toMin(b.time), U.toMin(b.time) + U.SLOT_STEP]));

  // Bugungi kun bo'lsa — o'tib ketgan vaqtlarni yopamiz (Toshkent vaqti, UTC+5)
  const now = new Date();
  const todayStr = new Date(now.getTime() + 5 * 3600e3).toISOString().slice(0, 10);
  const nowMin = ((now.getUTCHours() + 5) % 24) * 60 + now.getUTCMinutes();

  const slots = [];
  for (let t = open; t + duration <= close; t += U.SLOT_STEP) {
    const overlap = busy.some(([s, e]) => t < e && t + duration > s);
    const past = date === todayStr && t < nowMin + 30;
    slots.push({ time: U.toHHMM(t), available: !overlap && !past });
  }
  res.json({ dayOff: false, workHours: `${barber.work_start}–${barber.work_end}`, slots });
});

/* ------------------------------------------------------------------ */
/*  BRON                                                               */
/* ------------------------------------------------------------------ */

function calcOrder(serviceIds, type) {
  const ids = (serviceIds || []).map(Number).filter(Boolean);
  if (!ids.length) throw new Error('Xizmat tanlanmagan');
  const rows = S.servicesByIds(ids);
  if (rows.length !== ids.length) throw new Error('Xizmat topilmadi');
  const subtotal = rows.reduce((s, r) => s + r.price, 0);
  const duration = rows.reduce((s, r) => s + r.duration, 0);
  const homeFee = type === 'home' ? HOME_FEE : 0;
  return { rows, subtotal, duration, homeFee, total: subtotal + homeFee };
}

router.post('/bookings/quote', (req, res) => {
  try {
    const { serviceIds = [], type = 'shop' } = req.body || {};
    const q = calcOrder(serviceIds, type);
    res.json({ subtotal: q.subtotal, homeFee: q.homeFee, total: q.total, duration: q.duration,
      services: q.rows.map(r => ({ id: r.id, name_uz: r.name_uz, name_ru: r.name_ru, name_en: r.name_en, price: r.price })) });
  } catch (e) { res.status(400).json({ error: e.message }); }
});

router.post('/bookings', (req, res) => {
  try {
    const { name, phone, barberId, serviceIds = [], date, time,
            type = 'shop', address = '', note = '', paymentMethod = 'cash',
            source = 'web', tgChatId = null } = req.body || {};

    if (!name || String(name).trim().length < 2) return res.status(400).json({ error: "Ismni to'liq kiriting" });
    if (!U.validPhone(phone)) return res.status(400).json({ error: "Telefon raqami noto'g'ri (+998 XX XXX XX XX)" });
    if (!barberId || !date || !time) return res.status(400).json({ error: 'Sartarosh, sana va vaqtni tanlang' });
    if (type === 'home' && String(address).trim().length < 8) return res.status(400).json({ error: "Uyga xizmat uchun to'liq manzil kerak" });

    const barber = S.barber(barberId);
    if (!barber) return res.status(404).json({ error: 'Sartarosh topilmadi' });
    if (type === 'home' && !barber.home_service) return res.status(400).json({ error: 'Bu master uyga chiqmaydi' });

    const q = calcOrder(serviceIds, type);
    if (type === 'home' && q.subtotal < HOME_MIN_ORDER)
      return res.status(400).json({ error: `Uyga xizmat uchun minimal buyurtma ${U.money(HOME_MIN_ORDER)} so'm` });

    const t0 = U.toMin(time), t1 = t0 + q.duration;
    if (t0 < U.toMin(barber.work_start) || t1 > U.toMin(barber.work_end))
      return res.status(400).json({ error: `Bu vaqt ish vaqtidan tashqarida (${barber.work_start}–${barber.work_end})` });
    const clash = S.bookingsOf(barberId, date)
      .some(b => { const s0 = U.toMin(b.time); return t0 < s0 + b.duration && t1 > s0; });
    if (clash) return res.status(409).json({ error: 'Afsuski, bu vaqt endigina band qilindi. Boshqa vaqt tanlang.' });

    const code = U.genCode();
    S.addBooking({
      code, customer_name: String(name).trim(), phone: U.normPhone(phone),
      barber_id: +barberId, branch_id: barber.branch_id,
      service_ids: q.rows.map(r => r.id).join(','),
      date, time, duration: q.duration, type, address, note,
      subtotal: q.subtotal, home_fee: q.homeFee, total: q.total,
      status: paymentMethod === 'card' ? 'pending' : 'confirmed',
      payment_method: paymentMethod, payment_status: 'unpaid',
      source, tg_chat_id: tgChatId
    });

    res.status(201).json(S.fullBooking(code));
  } catch (e) { res.status(400).json({ error: e.message }); }
});

router.get('/bookings/:code', (req, res) => {
  const b = S.fullBooking(req.params.code);
  if (!b) return res.status(404).json({ error: 'Bron topilmadi' });
  res.json(b);
});

router.post('/bookings/:code/cancel', (req, res) => {
  const b = S.bookingByCode(req.params.code);
  if (!b) return res.status(404).json({ error: 'Bron topilmadi' });
  if (b.status === 'done') return res.status(400).json({ error: "Bajarilgan bronni bekor qilib bo'lmaydi" });
  const wasPaid = b.payment_status === 'paid';
  b.status = 'cancelled';
  if (wasPaid) b.payment_status = 'refunded';
  S.save();
  res.json({ ok: true, refunded: wasPaid });
});

router.get('/my-bookings', (req, res) => {
  const { phone } = req.query;
  if (!phone) return res.status(400).json({ error: 'phone kerak' });
  res.json(S.bookingsByPhone(U.normPhone(phone)).map(b => S.fullBooking(b.code)));
});

/* ------------------------------------------------------------------ */
/*  DEMO ONLINE TO'LOV                                                 */
/* ------------------------------------------------------------------ */
/*  ⚠️ DEMO. Haqiqiy pul o'tkazilmaydi. Haqiqiy loyihada karta         */
/*  ma'lumotlari o'z serveringizga yuborilmasligi kerak — Payme/Click/ */
/*  Atmos kabi PCI-DSS provayderlarining tokenizatsiyasi ishlatiladi.  */

router.post('/payments/init', (req, res) => {
  const { code, cardNumber, expiry } = req.body || {};
  const b = S.bookingByCode(code || '');
  if (!b) return res.status(404).json({ error: 'Bron topilmadi' });
  if (b.payment_status === 'paid') return res.status(400).json({ error: "Bu bron allaqachon to'langan" });

  const num = String(cardNumber || '').replace(/\D/g, '');
  if (num.length !== 16) return res.status(400).json({ error: "Karta raqami 16 xonali bo'lishi kerak" });
  const type = U.detectCard(num);
  if (type === 'unknown') return res.status(400).json({ error: 'Karta turi aniqlanmadi (Uzcard 8600, Humo 9860, Visa 4…)' });
  if ((type === 'visa' || type === 'mastercard') && !U.luhn(num))
    return res.status(400).json({ error: "Karta raqami noto'g'ri" });
  if (!/^\d{2}\/\d{2}$/.test(String(expiry || ''))) return res.status(400).json({ error: 'Amal qilish muddati: OO/YY' });
  const [mm, yy] = expiry.split('/').map(Number);
  if (mm < 1 || mm > 12) return res.status(400).json({ error: "Oy noto'g'ri" });
  if (new Date(2000 + yy, mm, 0) < new Date()) return res.status(400).json({ error: 'Kartaning amal qilish muddati tugagan' });

  const otp = U.genOtp();
  const mask = num.slice(0, 4) + ' •••• •••• ' + num.slice(-4);
  const p = S.addPayment({ booking_id: b.id, card_mask: mask, card_type: type, amount: b.total, otp, status: 'otp_sent', receipt: null });
  b.payment_method = 'card'; S.save();

  console.log(`💳 [DEMO SMS] ${b.phone} → tasdiqlash kodi: ${otp}`);
  res.json({ paymentId: p.id, cardType: type, cardMask: mask, amount: b.total,
    phoneMask: b.phone.slice(0, 7) + '***' + b.phone.slice(-2),
    demoOtp: otp, message: 'Tasdiqlash kodi SMS orqali yuborildi (demo)' });
});

router.post('/payments/confirm', (req, res) => {
  const { paymentId, otp } = req.body || {};
  const p = S.payment(paymentId);
  if (!p) return res.status(404).json({ error: "To'lov topilmadi" });
  if (p.status === 'paid') return res.status(400).json({ error: "Allaqachon to'langan" });
  if (String(otp) !== p.otp) return res.status(400).json({ error: "Kod noto'g'ri. Qayta urinib ko'ring." });

  p.status = 'paid';
  p.receipt = U.genReceipt();
  const b = S.bookingById(p.booking_id);
  b.payment_status = 'paid';
  b.status = 'confirmed';
  S.save();

  res.json({ ok: true, receipt: p.receipt, booking: S.fullBooking(b.code) });
});

module.exports = router;
