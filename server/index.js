/**
 * Lokal / VPS uchun ishga tushirish nuqtasi.
 *   npm install && npm start
 */
const app = require('./app');
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log('\n💈  ELITE BARBERSHOP');
  console.log(`   Sayt         → http://localhost:${PORT}`);
  console.log(`   Admin panel  → http://localhost:${PORT}/admin.html  (parol: ${process.env.ADMIN_PASSWORD || 'admin123'})`);
  console.log(`   API          → http://localhost:${PORT}/api/health\n`);
});
