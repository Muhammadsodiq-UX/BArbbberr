# 🚀 Vercelga joylash (GitHub orqali)

## Nega oldin ishlamadi?

Loyihada Express serveri bor. Vercel esa `vercel.json` bo'lmasa uni **oddiy statik sayt** deb deploy qiladi:
HTML/CSS ochiladi, lekin `/api/...` so'rovlari 404 qaytaradi — shuning uchun xizmatlar, masterlar,
bo'sh vaqtlar va bron qismi bo'sh chiqadi.

Bu versiyada muammo hal qilindi:

| Nima qo'shildi | Vazifasi |
|---|---|
| `vercel.json` | Barcha so'rovlarni serverless funksiyaga yo'naltiradi |
| `api/index.js` | Vercel uchun kirish nuqtasi (Express ilovasini eksport qiladi) |
| `server/store.js` | **Native kutubxonasiz** ma'lumotlar ombori — endi `better-sqlite3` yo'q, `npm install` hech qaerda yiqilmaydi |
| `public/js/fallback.js` | Backend baribir javob bermasa — sayt zaxira ma'lumotlar bilan to'liq ko'rinadi |

---

## 1-usul: Vercel (eng tez)

```bash
git add .
git commit -m "Vercel fix: serverless API + SVG icons + mobile"
git push
```

Vercel avtomatik qayta deploy qiladi. **Build Command va Output Directory'ni bo'sh qoldiring** —
`vercel.json` hamma narsani o'zi hal qiladi.

Agar loyihani birinchi marta ulayotgan bo'lsangiz:

1. vercel.com → **Add New → Project** → GitHub repozitoriyni tanlang
2. Framework Preset: **Other**
3. Build Command: bo'sh · Output Directory: bo'sh · Install Command: `npm install`
4. **Environment Variables** bo'limiga qo'shing:
   - `ADMIN_PASSWORD` = `admin123` (o'zingizniki bilan almashtiring)
5. **Deploy**

Tekshirish: `https://sizning-loyiha.vercel.app/api/health` → `{"ok":true, ...}` chiqishi kerak.

> **Muhim:** Vercel serverless — fayl tizimi vaqtinchalik. Yangi bronlar bir necha daqiqa
> saqlanadi, so'ng server "uxlab" qolganda tozalanadi. Demo va hakaton uchun bu yetarli.
> Bronlar doimiy saqlanishi kerak bo'lsa — 2-usulga qarang.

---

## 2-usul: Render (bronlar doimiy saqlanadi — tavsiya etiladi)

Render'da oddiy Node servisi ishlaydi, ma'lumotlar diskda qoladi va **Telegram botni ham
o'sha yerda ishga tushirish mumkin**.

1. render.com → **New → Web Service** → GitHub repo
2. Runtime: **Node** · Build Command: `npm install` · Start Command: `npm start`
3. Environment: `ADMIN_PASSWORD`, (ixtiyoriy) `TELEGRAM_BOT_TOKEN`, `ADMIN_CHAT_ID`
4. Create Web Service

Bepul tarifda servis 15 daqiqa harakatsizlikdan keyin uxlaydi — birinchi ochilish ~30 soniya.

---

## 3-usul: Railway

1. railway.app → **New Project → Deploy from GitHub repo**
2. Variables: `ADMIN_PASSWORD`
3. Start Command avtomatik `npm start` bo'ladi

---

## Telegram bot qayerda ishlaydi?

Bot **doimiy ishlab turadigan** protsess (long polling), shuning uchun **Vercelda ishlamaydi**.
Variantlar:

- **Lokalda**: `npm run bot` — hakaton namoyishi uchun eng oson va ishonchli
- **Renderda**: yana bitta "Background Worker" servisi yarating, Start Command: `npm run bot`,
  `API_URL` = Render'dagi sayt manzili

`.env` fayl:

```env
TELEGRAM_BOT_TOKEN=@BotFather bergan token
ADMIN_CHAT_ID=@userinfobot bergan raqam
ADMIN_PASSWORD=admin123
API_URL=https://sizning-sayt.vercel.app
```

---

## Tez-tez uchraydigan xatolar

**"Xizmatlar chiqmayapti / sahifa bo'sh"**
→ `/api/health` ni oching. JSON chiqmasa — `vercel.json` repozitoriyning **ildizida** (root)
turganini tekshiring. Agar Vercelda "Root Directory" boshqa papkaga qo'yilgan bo'lsa, uni bo'shating.

**"Module not found: better-sqlite3"**
→ Eski `package.json` qolib ketgan. Yangi versiyada bu kutubxona umuman yo'q.
`git pull` qiling yoki `package.json` va `package-lock.json` ni yangisi bilan almashtiring.

**"404 NOT_FOUND" har bir sahifada**
→ `api/index.js` fayli yo'q yoki `vercel.json` dagi `rewrites` o'chib ketgan.

**Rasm/ikonkalar ko'rinmayapti**
→ `public/img/` va `public/js/icons.js` git'ga qo'shilganini tekshiring (`git status`).

**Sayt ochiladi, lekin pastda sariq ogohlantirish chiqadi**
→ Bu backend javob bermayotganini bildiradi. Sayt zaxira ma'lumotlar bilan ko'rinadi,
lekin bron qilish ishlamaydi. Yuqoridagi 1-2 punktni tekshiring.
