/** server/data.js dan brauzer uchun zaxira (offline) ma'lumot fayli yasaydi */
const fs = require('fs'), path = require('path');
const d = require('../server/data');
const barbers = d.barbers.map(b => {
  const br = d.branches.find(x => x.id === b.branch_id) || {};
  const ids = d.barberServices.filter(x => x.barber_id === b.id).map(x => x.service_id);
  return { ...b, branch_name: br.name, lat: br.lat, lng: br.lng,
    services: ids.map(i => { const s = d.services.find(y => y.id === i);
      return { id: s.id, slug: s.slug, name_uz: s.name_uz, name_ru: s.name_ru, name_en: s.name_en }; }) };
});
const reviews = d.reviews.map(r => { const b = d.barbers.find(x => x.id === r.barber_id) || {};
  return { ...r, barber_name: b.full_name, photo: b.photo }; }).reverse();
const out = `/* AVTOMATIK YARATILGAN — npm run gen:fallback
   Backend javob bermasa (masalan noto'g'ri deploy) sayt shu ma'lumotlar bilan
   baribir to'liq ko'rinadi. Bron qilish esa serverni talab qiladi. */
window.FALLBACK = ${JSON.stringify({
  config: { homeFee: 50000, homeMinOrder: 80000, workHours: { start: '08:00', end: '20:00' }, slotStep: 30 },
  services: d.services, barbers, branches: d.branches, reviews
})};
`;
fs.writeFileSync(path.join(__dirname, '..', 'public', 'js', 'fallback.js'), out);
console.log('✅ public/js/fallback.js yaratildi (' + (out.length / 1024).toFixed(1) + ' KB)');
