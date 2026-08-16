/** Yordamchi funksiyalar */

const SLOT_STEP = 30; // daqiqa

const toMin = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
const toHHMM = m => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

/** BRN-A7K2QX ko'rinishidagi bron kodi */
function genCode() {
  const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s = '';
  for (let i = 0; i < 6; i++) s += abc[Math.floor(Math.random() * abc.length)];
  return 'BRN-' + s;
}

/** 4 xonali demo SMS kod */
const genOtp = () => String(Math.floor(1000 + Math.random() * 9000));

/** Chek raqami */
const genReceipt = () => 'CHK' + Date.now().toString().slice(-9);

/** Karta turini aniqlash (birinchi raqamlarga qarab) */
function detectCard(number) {
  const n = String(number).replace(/\D/g, '');
  if (/^8600/.test(n)) return 'uzcard';
  if (/^9860/.test(n)) return 'humo';
  if (/^4/.test(n)) return 'visa';
  if (/^5[1-5]/.test(n)) return 'mastercard';
  return 'unknown';
}

/** Luhn algoritmi — karta raqamini tekshirish (Uzcard/Humo uchun ham qo'llanadi) */
function luhn(number) {
  const n = String(number).replace(/\D/g, '');
  if (n.length !== 16) return false;
  let sum = 0;
  for (let i = 0; i < 16; i++) {
    let d = Number(n[15 - i]);
    if (i % 2 === 1) { d *= 2; if (d > 9) d -= 9; }
    sum += d;
  }
  return sum % 10 === 0;
}

/** Uzbekiston telefon raqami: +998 XX XXX XX XX */
function validPhone(p) {
  return /^\+?998\d{9}$/.test(String(p).replace(/[\s\-()]/g, ''));
}
const normPhone = p => {
  const d = String(p).replace(/\D/g, '');
  return '+' + (d.startsWith('998') ? d : '998' + d.slice(-9));
};

/** Narxni chiroyli formatlash: 130000 -> "130 000" */
const money = n => new Intl.NumberFormat('ru-RU').format(n);

module.exports = { SLOT_STEP, toMin, toHHMM, genCode, genOtp, genReceipt, detectCard, luhn, validPhone, normPhone, money };
