/**
 * Express ilovasi (listen qilmaydi).
 * - Lokal ishga tushirish:  server/index.js
 * - Vercel serverless:      api/index.js
 */
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const api = require('./routes/api');
const admin = require('./routes/admin');

const app = express();
const PUBLIC = path.join(__dirname, '..', 'public');

app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(express.static(PUBLIC, { extensions: ['html'], maxAge: '1h' }));

app.use((req, res, next) => {
  if (req.path.startsWith('/api')) console.log(`→ ${req.method} ${req.path}`);
  next();
});

app.get('/api/health', (req, res) => res.json({ ok: true, time: new Date().toISOString() }));
app.use('/api', api);
app.use('/api/admin', admin);

app.use((req, res) => {
  if (req.path.startsWith('/api')) return res.status(404).json({ error: 'Endpoint topilmadi' });
  res.sendFile(path.join(PUBLIC, 'index.html'));
});

// Xatolarni ushlash — serverless muhitda 500 o'rniga tushunarli javob
app.use((err, req, res, next) => {
  console.error('❌', err);
  res.status(500).json({ error: err.message || 'Server xatosi' });
});

module.exports = app;
