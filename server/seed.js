/**
 * Bazani demo ma'lumotlarga qaytarish (barcha bronlar o'chadi).
 *   npm run seed
 */
const S = require('./store');
S.resetToSeed();
S.save();
setTimeout(() => {
  console.log("✅ Ma'lumotlar demo holatiga qaytarildi:");
  console.log(`   • ${S.branches().length} ta filial`);
  console.log(`   • ${S.services().length} ta xizmat`);
  console.log(`   • ${S.barbers().length} ta sartarosh`);
  console.log(`   • ${S.reviews().length} ta sharh`);
}, 300);
