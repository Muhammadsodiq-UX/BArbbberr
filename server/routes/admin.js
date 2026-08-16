/** Admin API — parol bilan himoyalangan */
const express = require('express');
const S = require('../store');
const router = express.Router();

const PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';
const today = () => new Date(Date.now() + 5 * 3600e3).toISOString().slice(0, 10);

router.post('/login', (req, res) => {
  if ((req.body || {}).password === PASSWORD)
    return res.json({ ok: true, token: Buffer.from(PASSWORD).toString('base64') });
  res.status(401).json({ error: "Parol noto'g'ri" });
});

router.use((req, res, next) => {
  const t = req.headers['x-admin-token'];
  try { if (t && Buffer.from(String(t), 'base64').toString() === PASSWORD) return next(); } catch {}
  res.status(401).json({ error: 'Avtorizatsiya kerak' });
});

router.get('/stats', (req, res) => {
  const all = S.allBookings();
  const live = all.filter(b => b.status !== 'cancelled');
  const td = today();
  const todays = live.filter(b => b.date === td);

  const byBarber = S.barbers().map(bb => {
    const rows = live.filter(b => b.barber_id === bb.id);
    return { name: bb.full_name, cnt: rows.length, sum: rows.reduce((a, b) => a + b.total, 0) };
  }).sort((a, b) => b.cnt - a.cnt);

  const svcCount = {};
  live.forEach(b => String(b.service_ids).split(',').forEach(id => { svcCount[id] = (svcCount[id] || 0) + 1; }));
  const topServices = Object.entries(svcCount)
    .map(([id, cnt]) => ({ name: (S.service(id) || {}).name_uz || '—', cnt }))
    .sort((a, b) => b.cnt - a.cnt).slice(0, 5);

  const last7 = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(Date.now() + 5 * 3600e3 - i * 864e5).toISOString().slice(0, 10);
    const rows = live.filter(b => b.date === d);
    last7.push({ date: d, cnt: rows.length, sum: rows.reduce((a, b) => a + b.total, 0) });
  }

  res.json({
    todayCount: todays.length,
    todayIncome: todays.reduce((a, b) => a + b.total, 0),
    totalCount: all.length,
    paidIncome: all.filter(b => b.payment_status === 'paid').reduce((a, b) => a + b.total, 0),
    pending: all.filter(b => b.status === 'pending').length,
    homeOrders: live.filter(b => b.type === 'home').length,
    byBarber, topServices, last7
  });
});

router.get('/bookings', (req, res) => {
  const { status, date, q } = req.query;
  let rows = [...S.allBookings()];
  if (status && status !== 'all') rows = rows.filter(b => b.status === status);
  if (date) rows = rows.filter(b => b.date === date);
  if (q) {
    const s = String(q).toLowerCase();
    rows = rows.filter(b => b.code.toLowerCase().includes(s) ||
      b.customer_name.toLowerCase().includes(s) || b.phone.includes(s));
  }
  rows.sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time));
  res.json(rows.slice(0, 300).map(b => {
    const barber = S.barber(b.barber_id) || {};
    return { ...b, barber_name: barber.full_name,
      services: S.servicesByIds(String(b.service_ids).split(',')).map(s => s.name_uz) };
  }));
});

router.patch('/bookings/:id', (req, res) => {
  const { status, payment_status } = req.body || {};
  const b = S.bookingById(req.params.id);
  if (!b) return res.status(404).json({ error: 'Bron topilmadi' });
  const ok = ['pending', 'confirmed', 'done', 'cancelled'];
  if (status && !ok.includes(status)) return res.status(400).json({ error: 'Status xato' });
  if (status) b.status = status;
  if (payment_status) b.payment_status = payment_status;
  S.save();
  res.json({ ok: true });
});

router.get('/barbers', (req, res) => res.json(S.barbers()));

router.patch('/barbers/:id', (req, res) => {
  const b = S.raw.barbers.find(x => x.id === +req.params.id);
  if (!b) return res.status(404).json({ error: 'Topilmadi' });
  const { work_start, work_end, active, days_off } = req.body || {};
  if (work_start) b.work_start = work_start;
  if (work_end) b.work_end = work_end;
  if (days_off !== undefined) b.days_off = Array.isArray(days_off) ? days_off : String(days_off).split(',').filter(Boolean).map(Number);
  if (active !== undefined) b.active = active ? 1 : 0;
  S.save();
  res.json({ ok: true });
});

router.get('/services', (req, res) => res.json(S.services()));

router.patch('/services/:id', (req, res) => {
  const s = S.service(req.params.id);
  if (!s) return res.status(404).json({ error: 'Topilmadi' });
  const { price, active } = req.body || {};
  if (price !== undefined) s.price = Number(price);
  if (active !== undefined) s.active = active ? 1 : 0;
  S.save();
  res.json({ ok: true });
});

module.exports = router;
