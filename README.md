# 💈 ELITE BARBERSHOP

**Mars IT School hakatoni** uchun yaratilgan to'liq ishlaydigan sartaroshxona web platformasi.

Sayt + backend + admin panel + Telegram bot — hammasi bitta loyihada.

---

## ⚡ 3 ta buyruqda ishga tushirish

```bash
npm install       # kutubxonalarni o'rnatish
npm start         # serverni ishga tushirish
```

> Ma'lumotlar avtomatik yuklanadi. Hammasini boshidan tiklash uchun: `npm run seed`

Brauzerda oching: **http://localhost:3000**

| Sahifa | Manzil | Kirish |
|---|---|---|
| 🌐 Asosiy sayt | http://localhost:3000 | — |
| 🛠 Admin panel | http://localhost:3000/admin.html | parol: `admin123` |
| 🔌 API | http://localhost:3000/api/health | — |

> Node.js 18+ kerak. **Hech qanday native kutubxona yo'q** — `npm install` hamma joyda muammosiz ishlaydi.

### 🌐 Internetga joylash (Vercel / Render / Railway)

To'liq qo'llanma: **[DEPLOY.md](DEPLOY.md)**. Qisqacha: `vercel.json` va `api/index.js` allaqachon
tayyor — GitHub'ga push qilsangiz Vercel o'zi to'g'ri deploy qiladi.

---

## 🤖 Telegram botni ulash

1. Telegramda **@BotFather** ga yozing → `/newbot` → nom va username bering
2. Berilgan tokenni nusxalang
3. `.env.example` faylni `.env` deb nusxalang va tokenni qo'ying:

```env
TELEGRAM_BOT_TOKEN=7123456789:AAH...sizning-tokeningiz
ADMIN_CHAT_ID=123456789        # @userinfobot dan oling (ixtiyoriy)
ADMIN_PASSWORD=admin123
API_URL=http://localhost:3000
```

4. Server ishlab turganda alohida terminalda:

```bash
npm run bot
```

5. Telegramda botingizga `/start` yozing.

**Bot imkoniyatlari:** to'liq bron qilish (xizmat → master → sana → vaqt → ism → telefon), xizmatlar narxi, masterlar ro'yxati, filiallar joylashuvi (xarita nuqtasi bilan), bron holatini tekshirish va bekor qilish, uyga xizmat buyurtmasi, adminga yangi bron haqida avtomatik xabar.

---

## ✅ Nima bor

### Sayt (frontend)
- **Ultra pro UI/UX** — glassmorphism, gradient, animatsiyalar, scroll-reveal effektlari
- **55+ ta o'z SVG ikonkasi** — emoji ishlatilmaydi, shuning uchun iPhone, Android, Windows —
  hamma qurilmada bir xil va professional ko'rinadi
- **Dark / Light mode** — bir tugma bilan, tanlov `localStorage` da saqlanadi
- **3 til: 🇺🇿 O'zbek / 🇷🇺 Rus / 🇬🇧 Ingliz** — butun sayt, hatto xizmat nomlari va master tavsiflari ham tarjima qilingan
- **To'liq responsive** — 360px telefondan 4K monitorgacha: mobil drawer menyu, pastki tezkor panel
  (Telegram · qo'ng'iroq · navbat olish), gorizontal siljish yo'q
- **29 ta xizmat** — 2026-ning eng zamonaviy turmaklari (Skin Fade, Two Block, Burst Fade, Wolf Cut, Edgar, Textured Crop, Pompadour…) narxi, davomiyligi va tavsifi bilan, kategoriya filtri
- **6 ta master** — ismi, staji, ish vaqti (08:00–20:00), filiali, reytingi, sharhlar soni, mutaxassisligi
- **Uyga xizmat bo'limi** — shartlar, tumanlar ro'yxati, alohida buyurtma oqimi
- **Lokatsiya** — 3 ta filial, OpenStreetMap xaritasi, Google Maps yo'nalish havolasi
- **Sharhlar** — o'qish va yangi sharh qoldirish (reyting avtomatik qayta hisoblanadi)

### Bron qilish (5 bosqichli wizard)
1. Xizmat turini (salonda / uyga) va xizmatlarni tanlash — bir nechtasi mumkin
2. Master tanlash — faqat tanlangan xizmatlarni bajaradigan masterlar chiqadi
3. Sana (14 kun) va **real bo'sh vaqt slotlari** — band vaqtlar avtomatik yopiladi
4. Ism + telefon (maska bilan) + manzil (uyga xizmat uchun)
5. Xulosa va to'lov usuli

Har bir bosqichda validatsiya bor. Ikki kishi bir vaqtga yozila olmaydi (server tomonda qayta tekshiriladi).

### 💳 Demo online to'lov
- **Uzcard (8600) / Humo (9860) / Visa / Mastercard** — karta turi raqamdan avtomatik aniqlanadi va kartaning dizayni o'zgaradi
- Jonli karta vizualizatsiyasi (raqam, egasi, muddat real vaqtda ko'rinadi)
- Luhn algoritmi bilan tekshiruv, muddat validatsiyasi
- **SMS tasdiqlash kodi (OTP)** — 4 xonali, demo rejimda ekranda ko'rsatiladi
- To'lovdan keyin **chek** (chek raqami, karta maskasi, buyurtma tafsilotlari) va chop etish imkoniyati

> ⚠️ **Demo:** haqiqiy pul yechilmaydi. Haqiqiy loyihada karta ma'lumotlari hech qachon o'z serveringizga yuborilmasligi kerak — Payme / Click / Atmos kabi PCI-DSS provayderlarining tokenizatsiyasi ishlatiladi. Kod shunga tayyor: `/api/payments/*` endpointlarini provayder API'siga almashtirish yetarli.

### 🛠 Admin panel
- KPI kartalar: bugungi bronlar, bugungi tushum, jami bronlar, onlayn to'langan summa, kutilayotganlar, uyga xizmat buyurtmalari
- Oxirgi 7 kun grafigi va masterlar bo'yicha statistika
- Bronlar jadvali: qidiruv (kod / ism / telefon), status va sana bo'yicha filtr
- Statusni bir klikda o'zgartirish (kutilmoqda → tasdiqlangan → bajarildi / bekor)
- Har 30 soniyada avtomatik yangilanadi

---

## 🗂 Loyiha tuzilishi

```
barbershop/
├── api/
│   └── index.js           # Vercel serverless kirish nuqtasi
├── server/
│   ├── app.js             # Express ilovasi
│   ├── index.js           # lokal/VPS ishga tushirish
│   ├── store.js           # ma'lumotlar ombori (native kutubxonasiz)
│   ├── data.js            # demo ma'lumotlar
│   ├── seed.js            # bazani tiklash
│   ├── utils.js           # kod generatori, Luhn, validatsiya
│   └── routes/
│       ├── api.js         # ochiq API (xizmat, master, slot, bron, to'lov)
│       └── admin.js       # admin API (parol bilan)
├── bot/
│   └── bot.js             # Telegram bot
├── public/
│   ├── index.html         # asosiy sayt
│   ├── admin.html         # admin panel
│   ├── css/styles.css     # design system (dark/light, responsive)
│   ├── js/icons.js        # 55+ SVG ikonka (emoji ishlatilmaydi)
│   ├── js/i18n.js         # 3 tilli tarjimalar
│   ├── js/fallback.js     # backend ishlamasa — zaxira ma'lumot
│   ├── js/app.js          # frontend logikasi
│   └── img/               # SVG avatarlar va logotip
├── scripts/gen-fallback.js
├── data/                  # db.json (avtomatik yaratiladi)
├── vercel.json
├── DEPLOY.md
├── .env.example
└── package.json
```

**Texnologiyalar:** Node.js · Express · node-telegram-bot-api · Vanilla JS (freymvorksiz, 0 ta build bosqichi) · CSS custom properties · o'z-o'zidan yozilgan SVG ikonka to'plami

---

## 🔌 API endpointlar

### Ochiq
| Metod | Endpoint | Tavsif |
|---|---|---|
| GET | `/api/config` | Yo'l haqi, minimal buyurtma, ish vaqti |
| GET | `/api/services?category=&barberId=` | Xizmatlar ro'yxati |
| GET | `/api/barbers?serviceId=&branchId=&home=1` | Masterlar |
| GET | `/api/barbers/:id` | Bitta master + sharhlari |
| GET | `/api/branches` | Filiallar |
| GET | `/api/slots?barberId=&date=&duration=` | Bo'sh vaqtlar |
| POST | `/api/bookings/quote` | Narxni oldindan hisoblash |
| POST | `/api/bookings` | Bron yaratish |
| GET | `/api/bookings/:code` | Bronni kod bo'yicha ko'rish |
| POST | `/api/bookings/:code/cancel` | Bronni bekor qilish |
| GET | `/api/my-bookings?phone=` | Telefon bo'yicha bronlar |
| POST | `/api/payments/init` | To'lovni boshlash (OTP yuborish) |
| POST | `/api/payments/confirm` | OTP bilan tasdiqlash |
| GET/POST | `/api/reviews` | Sharhlar |

### Admin (`x-admin-token` header kerak)
`POST /api/admin/login` · `GET /api/admin/stats` · `GET /api/admin/bookings` · `PATCH /api/admin/bookings/:id` · `GET|PATCH /api/admin/barbers/:id` · `GET|PATCH /api/admin/services/:id`

---

## 🎬 Demo qilish uchun ssenariy (hakatonda)

1. Saytni oching → **dark/light** tugmasini bosing → **tilni RU ga o'zgartiring** (hamma narsa tarjima bo'ladi)
2. `Xizmatlar` bo'limida kategoriyalarni almashtiring
3. `Uyga xizmat` → "Uyga master chaqirish" tugmasi → wizard `home` rejimida ochiladi
4. Wizardni to'ldiring → bo'sh vaqtlar **real bazadan** kelayotganini ko'rsating
5. **Karta bilan to'lang**: `8600 1234 5678 9012`, muddat `12/29` → karta dizayni Uzcard rangiga o'zgaradi → OTP kod ekranda chiqadi → tasdiqlang → **chek**
6. `admin.html` ni oching (`admin123`) → yangi bron statistikada paydo bo'ldi
7. Telegram botda `/start` → shu jarayonni telefondan takrorlang
8. Sayt yuqorisidagi 🔍 tugmasi → bron kodini kiriting → holatni ko'ring / bekor qiling
9. Brauzer oynasini toraytiring → **to'liq responsive**

---

## 🔁 Bazani tozalash

```bash
npm run seed
```

---

## 📦 Deploy (ixtiyoriy)

Loyiha bitta Node protsessida ishlaydi, shuning uchun **Railway**, **Render** yoki **VPS** ga to'g'ridan-to'g'ri joylashtiriladi:

```bash
PORT=8080 ADMIN_PASSWORD=kuchli-parol npm start
```

SQLite fayli `data/` papkasida — deploy platformasida persistent disk ulang.

---

© 2026 ELITE Barbershop · Mars IT School Hakatoni
