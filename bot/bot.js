/**
 * ELITE Barbershop — Telegram bot
 * -------------------------------------------------------------
 * 1) @BotFather dan token oling
 * 2) .env faylga yozing:  TELEGRAM_BOT_TOKEN=123456:AA...
 * 3) Serverni ishga tushiring:  npm start
 * 4) Botni ishga tushiring:     npm run bot
 * -------------------------------------------------------------
 */
require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');

const TOKEN    = process.env.TELEGRAM_BOT_TOKEN;
const API      = process.env.API_URL || 'http://localhost:3000';
const ADMIN_ID = process.env.ADMIN_CHAT_ID;

if (!TOKEN) {
  console.log('\n⚠️  TELEGRAM_BOT_TOKEN topilmadi.');
  console.log('   1. Telegramda @BotFather ga /newbot yozing');
  console.log('   2. Olingan tokenni .env fayldagi TELEGRAM_BOT_TOKEN ga qo\'ying');
  console.log('   3. Qayta ishga tushiring:  npm run bot\n');
  process.exit(0);
}

const bot = new TelegramBot(TOKEN, { polling: true });
const api = async (p, o = {}) => {
  const r = await fetch(API + p, { headers: { 'Content-Type': 'application/json' }, ...o,
    body: o.body ? JSON.stringify(o.body) : undefined });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.error || 'Xatolik');
  return d;
};

const fmt = n => new Intl.NumberFormat('ru-RU').format(n);
const S = new Map();                              // chatId -> session
const ses = id => { if (!S.has(id)) S.set(id, { step: null, services: [], type: 'shop' }); return S.get(id); };

/* ---------------- KLAVIATURALAR ---------------- */
const mainKb = {
  reply_markup: {
    keyboard: [
      [{ text: '📅 Bron qilish' }, { text: '✂️ Xizmatlar' }],
      [{ text: '💈 Masterlar' }, { text: '🔍 Mening bronim' }],
      [{ text: '🏠 Uyga xizmat' }, { text: '📍 Manzillar' }],
      [{ text: '☎️ Aloqa' }]
    ], resize_keyboard: true
  }
};
const chunk = (arr, n) => arr.reduce((a, x, i) => (i % n ? a[a.length - 1].push(x) : a.push([x]), a), []);

/* ---------------- /start ---------------- */
bot.onText(/\/start/, msg => {
  S.delete(msg.chat.id);
  bot.sendMessage(msg.chat.id,
    `💈 *ELITE BARBERSHOP* ga xush kelibsiz\\!\n\n` +
    `Toshkentdagi zamonaviy sartaroshxona tarmog'i\\.\n` +
    `🕗 Har kuni *08:00 – 20:00*\n` +
    `🏠 Uyga chiqadigan xizmat mavjud\n` +
    `💳 Onlayn to'lov\n\n` +
    `Quyidagi menyudan tanlang 👇`,
    { parse_mode: 'MarkdownV2', ...mainKb });
});

bot.onText(/\/help/, msg => bot.sendMessage(msg.chat.id,
  '/start — boshlash\n/book — bron qilish\n/services — xizmatlar\n/barbers — masterlar\n/my — bronlarim\n/cancel — jarayonni bekor qilish', mainKb));

bot.onText(/\/cancel/, msg => { S.delete(msg.chat.id); bot.sendMessage(msg.chat.id, '❌ Bekor qilindi.', mainKb); });

/* ---------------- MATNLI TUGMALAR ---------------- */
bot.on('message', async msg => {
  const id = msg.chat.id;
  const txt = msg.text || '';
  if (txt.startsWith('/')) return;

  const s = ses(id);

  // Kontakt yuborilganda
  if (msg.contact && s.step === 'phone') { return handlePhone(id, msg.contact.phone_number); }

  // Wizard kiritishlari
  if (s.step === 'name')  { s.name = txt.trim(); s.step = 'phone';
    return bot.sendMessage(id, '📱 Telefon raqamingizni yuboring:', {
      reply_markup: { keyboard: [[{ text: '📲 Raqamni ulashish', request_contact: true }]], resize_keyboard: true, one_time_keyboard: true } }); }
  if (s.step === 'phone') return handlePhone(id, txt);
  if (s.step === 'address') { s.address = txt.trim();
    if (s.address.length < 8) return bot.sendMessage(id, '⚠️ Manzilni to\'liqroq yozing (tuman, ko\'cha, uy).');
    s.step = null; return confirmBooking(id); }
  if (s.step === 'code') { s.step = null; return showBooking(id, txt.trim().toUpperCase()); }

  switch (txt) {
    case '📅 Bron qilish': return startBooking(id, 'shop');
    case '🏠 Uyga xizmat': return startBooking(id, 'home');
    case '✂️ Xizmatlar':   return showServices(id);
    case '💈 Masterlar':   return showBarbers(id);
    case '📍 Manzillar':   return showBranches(id);
    case '🔍 Mening bronim':
      s.step = 'code';
      return bot.sendMessage(id, '🔍 Bron kodingizni yuboring (masalan: BRN-A7K2QX)');
    case '☎️ Aloqa':
      return bot.sendMessage(id, `☎️ *Aloqa*\n\nTelefon: \\+998 71 200 12 12\nEmail: info@elitebarber\\.uz\nSayt: ${API.replace(/\./g, '\\.')}\n\n🕗 Har kuni 08:00 – 20:00`, { parse_mode: 'MarkdownV2' });
  }
});

async function handlePhone(id, raw) {
  const d = String(raw).replace(/\D/g, '');
  const phone = d.startsWith('998') ? d : '998' + d.slice(-9);
  if (!/^998\d{9}$/.test(phone)) return bot.sendMessage(id, '⚠️ Raqam noto\'g\'ri. Namuna: +998901234567');
  const s = ses(id); s.phone = '+' + phone;
  if (s.type === 'home') { s.step = 'address'; return bot.sendMessage(id, '🏠 To\'liq manzilingizni yozing (tuman, ko\'cha, uy, xonadon):', { reply_markup: { remove_keyboard: true } }); }
  s.step = null; return confirmBooking(id);
}

/* ---------------- MA'LUMOT KO'RSATISH ---------------- */
async function showServices(id) {
  const list = await api('/api/services');
  const byCat = {};
  list.forEach(s => (byCat[s.category] ||= []).push(s));
  const titles = { haircut: '✂️ SOCH OLISH', beard: '🧔 SOQOL', styling: '🎨 RANG VA STYLING', care: '💆 PARVARISH', combo: '🔥 KOMBO TAKLIFLAR' };
  let out = '💈 *XIZMATLAR VA NARXLAR*\n';
  for (const [cat, items] of Object.entries(byCat)) {
    out += `\n*${titles[cat] || cat}*\n`;
    items.forEach(s => { out += `• ${s.name_uz} — ${fmt(s.price)} so'm (${s.duration} daq)\n`; });
  }
  out += `\n🏠 Uyga chiqish: +50 000 so'm`;
  bot.sendMessage(id, out, { parse_mode: 'Markdown', ...mainKb });
}

async function showBarbers(id) {
  const list = await api('/api/barbers');
  for (const b of list) {
    await bot.sendMessage(id,
      `💈 *${b.full_name}*\n` +
      `${b.title_uz}\n\n` +
      `⭐ Reyting: ${b.rating} (${b.reviews_count} sharh)\n` +
      `🎓 Staj: ${b.experience} yil\n` +
      `🕗 Ish vaqti: ${b.work_start}–${b.work_end}\n` +
      `📍 ${b.branch_name}\n` +
      `${b.home_service ? '🏠 Uyga chiqadi\n' : ''}` +
      `\n_${b.bio_uz}_`,
      { parse_mode: 'Markdown', reply_markup: { inline_keyboard: [[{ text: '📅 Shu masterga yozilish', callback_data: `bk_barber:${b.id}` }]] } });
  }
}

async function showBranches(id) {
  const list = await api('/api/branches');
  for (const b of list) {
    await bot.sendMessage(id, `💈 *${b.name}*\n📍 ${b.address_uz}\n☎️ ${b.phone}\n🕗 08:00 – 20:00`, { parse_mode: 'Markdown' });
    await bot.sendLocation(id, b.lat, b.lng);
  }
}

async function showBooking(id, code) {
  try {
    const b = await api('/api/bookings/' + encodeURIComponent(code));
    const st = { pending: '⏳ Kutilmoqda', confirmed: '✅ Tasdiqlangan', done: '🎉 Bajarilgan', cancelled: '❌ Bekor qilingan' }[b.status];
    await bot.sendMessage(id,
      `🎫 *${b.code}*\n\n` +
      `👤 ${b.customer_name}\n📱 ${b.phone}\n💈 ${b.barber_name}\n` +
      `📅 ${b.date} · ${b.time}\n✂️ ${b.services.map(s => s.name_uz).join(', ')}\n` +
      `📍 ${b.type === 'home' ? '🏠 ' + b.address : b.branch_name}\n` +
      `💰 ${fmt(b.total)} so'm — ${b.payment_status === 'paid' ? '✅ to\'langan' : '💵 naqd'}\n` +
      `📌 Status: ${st}`,
      { parse_mode: 'Markdown', reply_markup: b.status === 'cancelled' || b.status === 'done' ? undefined :
        { inline_keyboard: [[{ text: '❌ Bronni bekor qilish', callback_data: `cancel:${b.code}` }]] }, ...mainKb });
  } catch { bot.sendMessage(id, '😔 Bunday bron topilmadi. Kodni tekshirib qayta yuboring.', mainKb); }
}

/* ---------------- BRON WIZARD ---------------- */
async function startBooking(id, type) {
  S.set(id, { step: 'services', services: [], type });
  await bot.sendMessage(id, type === 'home'
    ? '🏠 *Uyga xizmat*\nMinimal buyurtma 80 000 so\'m, yo\'l haqi 50 000 so\'m.'
    : '💈 *Salonda xizmat*', { parse_mode: 'Markdown', reply_markup: { remove_keyboard: true } });
  return renderServices(id);
}

async function renderServices(id, messageId) {
  const s = ses(id);
  const list = await api('/api/services');
  s._services = list;
  const rows = list.map(x => ({
    text: `${s.services.includes(x.id) ? '✅' : '▫️'} ${x.name_uz} · ${fmt(x.price)}`,
    callback_data: `svc:${x.id}`
  }));
  const total = list.filter(x => s.services.includes(x.id)).reduce((a, x) => a + x.price, 0);
  const kb = chunk(rows, 1).concat([[{ text: `➡️ Davom etish (${fmt(total)} so'm)`, callback_data: 'svc_done' }]]);
  const text = `✂️ *Xizmatlarni tanlang* (bir nechtasi mumkin):\n\nTanlangan: ${s.services.length} ta · ${fmt(total)} so'm`;
  if (messageId) return bot.editMessageText(text, { chat_id: id, message_id: messageId, parse_mode: 'Markdown', reply_markup: { inline_keyboard: kb } }).catch(() => {});
  return bot.sendMessage(id, text, { parse_mode: 'Markdown', reply_markup: { inline_keyboard: kb } });
}

async function renderBarbers(id) {
  const s = ses(id);
  const list = await api(`/api/barbers${s.type === 'home' ? '?home=1' : ''}`);
  const ok = list.filter(b => s.services.every(sid => (b.services || []).some(x => x.id === sid)));
  const use = ok.length ? ok : list;
  s._barbers = use;
  const kb = use.map(b => [{ text: `${b.full_name} · ⭐${b.rating} · ${b.experience} yil`, callback_data: `bk_barber:${b.id}` }]);
  return bot.sendMessage(id, '💈 *Masterni tanlang:*', { parse_mode: 'Markdown', reply_markup: { inline_keyboard: kb } });
}

function renderDates(id) {
  const days = ['Yak', 'Du', 'Se', 'Cho', 'Pay', 'Ju', 'Sha'];
  const btns = [];
  for (let i = 0; i < 10; i++) {
    const d = new Date(Date.now() + i * 864e5);
    const iso = d.toISOString().slice(0, 10);
    btns.push({ text: `${i === 0 ? 'Bugun' : i === 1 ? 'Ertaga' : days[d.getDay()]} ${d.getDate()}`, callback_data: `date:${iso}` });
  }
  return bot.sendMessage(id, '📅 *Sanani tanlang:*', { parse_mode: 'Markdown', reply_markup: { inline_keyboard: chunk(btns, 3) } });
}

async function renderSlots(id) {
  const s = ses(id);
  const dur = s._services.filter(x => s.services.includes(x.id)).reduce((a, x) => a + x.duration, 0) || 30;
  const r = await api(`/api/slots?barberId=${s.barberId}&date=${s.date}&duration=${dur}`);
  if (r.dayOff) return bot.sendMessage(id, '😴 Bu kuni master dam oladi. Boshqa sana tanlang.', { reply_markup: { inline_keyboard: [[{ text: '📅 Boshqa sana', callback_data: 'redate' }]] } });
  const free = r.slots.filter(x => x.available);
  if (!free.length) return bot.sendMessage(id, '😔 Bu kuni bo\'sh vaqt yo\'q.', { reply_markup: { inline_keyboard: [[{ text: '📅 Boshqa sana', callback_data: 'redate' }]] } });
  const kb = chunk(free.map(x => ({ text: x.time, callback_data: `time:${x.time}` })), 4);
  return bot.sendMessage(id, `🕐 *Bo'sh vaqtlar* (${s.date}):`, { parse_mode: 'Markdown', reply_markup: { inline_keyboard: kb } });
}

async function confirmBooking(id) {
  const s = ses(id);
  const svc = s._services.filter(x => s.services.includes(x.id));
  const barber = s._barbers?.find(b => b.id === s.barberId) || await api('/api/barbers/' + s.barberId);
  const subtotal = svc.reduce((a, x) => a + x.price, 0);
  const fee = s.type === 'home' ? 50000 : 0;
  await bot.sendMessage(id,
    `📋 *BUYURTMANGIZ*\n\n` +
    `👤 ${s.name}\n📱 ${s.phone}\n` +
    `💈 ${barber.full_name}\n📅 ${s.date} · ${s.time}\n` +
    `✂️ ${svc.map(x => x.name_uz).join(', ')}\n` +
    `📍 ${s.type === 'home' ? '🏠 ' + s.address : barber.branch_name || 'Salon'}\n\n` +
    `Xizmatlar: ${fmt(subtotal)} so'm\n` +
    (fee ? `Uyga chiqish: ${fmt(fee)} so'm\n` : '') +
    `*JAMI: ${fmt(subtotal + fee)} so'm*`,
    { parse_mode: 'Markdown', reply_markup: { inline_keyboard: [
      [{ text: '✅ Tasdiqlash (naqd to\'lov)', callback_data: 'do_book:cash' }],
      [{ text: '💳 Karta bilan onlayn to\'lash', callback_data: 'do_book:card' }],
      [{ text: '❌ Bekor qilish', callback_data: 'abort' }]
    ] } });
}

/* ---------------- CALLBACK'LAR ---------------- */
bot.on('callback_query', async cq => {
  const id = cq.message.chat.id;
  const s = ses(id);
  const [cmd, arg] = cq.data.split(':');
  try {
    switch (cmd) {
      case 'svc': {
        const sid = +arg, i = s.services.indexOf(sid);
        i > -1 ? s.services.splice(i, 1) : s.services.push(sid);
        await renderServices(id, cq.message.message_id);
        break;
      }
      case 'svc_done': {
        if (!s.services.length) return bot.answerCallbackQuery(cq.id, { text: '⚠️ Kamida bitta xizmat tanlang', show_alert: true });
        const sub = s._services.filter(x => s.services.includes(x.id)).reduce((a, x) => a + x.price, 0);
        if (s.type === 'home' && sub < 80000) return bot.answerCallbackQuery(cq.id, { text: "⚠️ Uyga xizmat uchun minimal buyurtma 80 000 so'm", show_alert: true });
        s.step = 'barber'; await renderBarbers(id);
        break;
      }
      case 'bk_barber': {
        if (!s._services) { s._services = await api('/api/services'); }
        if (!s.services.length) { S.set(id, { step: 'services', services: [], type: 'shop', barberId: +arg, _services: s._services });
          await bot.sendMessage(id, '✂️ Avval xizmatlarni tanlang:'); await renderServices(id); break; }
        s.barberId = +arg; s.step = 'date'; await renderDates(id);
        break;
      }
      case 'redate': await renderDates(id); break;
      case 'date': s.date = arg; s.step = 'time'; await renderSlots(id); break;
      case 'time':
        s.time = arg; s.step = 'name';
        await bot.sendMessage(id, '👤 Ismingizni yozing:', { reply_markup: { remove_keyboard: true } });
        break;
      case 'do_book': {
        const svc = s._services.filter(x => s.services.includes(x.id));
        const b = await api('/api/bookings', { method: 'POST', body: {
          name: s.name, phone: s.phone, barberId: s.barberId, serviceIds: s.services,
          date: s.date, time: s.time, type: s.type, address: s.address || '',
          paymentMethod: arg, source: 'telegram', tgChatId: String(id) } });
        if (arg === 'card') {
          await bot.sendMessage(id,
            `🎫 Bron kodi: *${b.code}*\n\n💳 Onlayn to'lash uchun saytga o'ting va kodni kiriting:\n${API}\n\n_Demo rejim: haqiqiy pul yechilmaydi._`,
            { parse_mode: 'Markdown', ...mainKb });
        } else {
          await bot.sendMessage(id,
            `✅ *BRON QABUL QILINDI\\!*\n\n🎫 Kod: \`${b.code}\`\n📅 ${b.date} · ${b.time}\n💈 ${b.barber_name}\n💰 ${fmt(b.total)} so'\\m \\(joyida naqd\\)\n\nKechikmang\\! Master sizni kutadi 💈`,
            { parse_mode: 'MarkdownV2', ...mainKb });
        }
        S.delete(id);
        break;
      }
      case 'cancel': {
        await api(`/api/bookings/${arg}/cancel`, { method: 'POST' });
        await bot.sendMessage(id, '❌ Bron bekor qilindi.', mainKb);
        break;
      }
      case 'abort': S.delete(id); await bot.sendMessage(id, 'Bekor qilindi.', mainKb); break;
    }
    bot.answerCallbackQuery(cq.id).catch(() => {});
  } catch (e) {
    bot.answerCallbackQuery(cq.id, { text: '⚠️ ' + e.message, show_alert: true }).catch(() => {});
  }
});

/* ---------------- ADMIN XABARNOMASI ----------------
   Har 20 soniyada yangi bronlarni tekshiradi va adminga yuboradi.
   .env da ADMIN_CHAT_ID va ADMIN_PASSWORD to'ldirilgan bo'lishi kerak.   */
if (ADMIN_ID && process.env.ADMIN_PASSWORD) {
  const token = Buffer.from(process.env.ADMIN_PASSWORD).toString('base64');
  let lastId = null;
  setInterval(async () => {
    try {
      const r = await fetch(API + '/api/admin/bookings', { headers: { 'x-admin-token': token } });
      if (!r.ok) return;
      const rows = await r.json();
      if (!rows.length) return;
      const maxId = Math.max(...rows.map(x => x.id));
      if (lastId === null) { lastId = maxId; return; }        // birinchi aylanish — faqat eslab qolamiz
      rows.filter(x => x.id > lastId).sort((a, b) => a.id - b.id).forEach(b => {
        bot.sendMessage(ADMIN_ID,
          `🔔 *YANGI BRON*\n\n🎫 ${b.code}\n👤 ${b.customer_name} · ${b.phone}\n` +
          `💈 ${b.barber_name}\n📅 ${b.date} · ${b.time}\n` +
          `✂️ ${b.services.join(', ')}\n` +
          `📍 ${b.type === 'home' ? '🏠 ' + b.address : 'Salon'}\n` +
          `💰 ${fmt(b.total)} so'm (${b.payment_status === 'paid' ? '✅ to\'langan' : 'naqd'})\n` +
          `🌐 Manba: ${b.source}`,
          { parse_mode: 'Markdown' }).catch(() => {});
      });
      lastId = maxId;
    } catch {}
  }, 20000);
  console.log('🔔 Admin xabarnomasi yoqilgan (chat ID: ' + ADMIN_ID + ')');
}

bot.on('polling_error', e => console.error('Polling error:', e.message));
console.log('🤖 Telegram bot ishga tushdi. Telegramda /start yozing.');
