/* ============================================================
   SVG IKONKALAR TO'PLAMI  (emoji o'rniga — barcha qurilmada bir xil)
   Ishlatish:
     HTML da:  <i data-ic="scissors"></i>
     JS da:    ic('scissors')  →  '<svg …>'
   ============================================================ */
const ICON_PATHS = {
  /* --- Sartaroshlik --- */
  scissors:  '<circle cx="6" cy="6" r="2.6"/><circle cx="6" cy="18" r="2.6"/><path d="M20 4 8.3 15.7"/><path d="M14.4 14.4 20 20"/><path d="M8.3 8.3 12 12"/>',
  razor:     '<path d="M14 3h6a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-6z"/><path d="M17 8v4a3 3 0 0 1-3 3h-1"/><path d="M4 15h9v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/>',
  clipper:   '<rect x="3" y="8" width="11" height="9" rx="2"/><path d="M14 11h3l4-3v8l-4-3h-3"/><path d="M6 8V4"/><path d="M9 8V4"/><path d="M12 8V4"/>',
  comb:      '<path d="M3 8h18a0 0 0 0 1 0 0v3a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z"/><path d="M7 14v6"/><path d="M12 14v6"/><path d="M17 14v6"/>',
  fade:      '<path d="M4 5h16"/><path d="M4 10h12"/><path d="M4 15h8"/><path d="M4 20h4"/>',
  head:      '<path d="M4 20a8 8 0 0 1 16 0"/><path d="M4 13a8 8 0 0 1 16 0"/><path d="M8 13v7"/><path d="M12 13v7"/><path d="M16 13v7"/>',
  beard:     '<path d="M6 4v6a6 6 0 0 0 12 0V4"/><path d="M6 10c0 5 2.7 9 6 9s6-4 6-9"/><path d="M10 7h.01"/><path d="M14 7h.01"/>',
  crown:     '<path d="M3 7l3.5 4L12 4l5.5 7L21 7l-1.6 11H4.6z"/><path d="M4.6 18h14.8"/>',
  curl:      '<path d="M4 16a4 4 0 1 1 4-4 4 4 0 1 0 8 0 4 4 0 1 1 4 4"/><path d="M4 20h16"/>',
  wave:      '<path d="M3 8c2-2.5 4-2.5 6 0s4 2.5 6 0 4-2.5 6 0"/><path d="M3 14c2-2.5 4-2.5 6 0s4 2.5 6 0 4-2.5 6 0"/>',
  ruler:     '<rect x="2" y="8" width="20" height="8" rx="1.5"/><path d="M7 8v3"/><path d="M11 8v4"/><path d="M15 8v3"/><path d="M19 8v4"/>',
  kid:       '<circle cx="12" cy="9" r="4"/><path d="M5 21a7 7 0 0 1 14 0"/><path d="M9 8h.01"/><path d="M15 8h.01"/>',
  cap:       '<path d="M3 15a9 9 0 0 1 18 0z"/><path d="M3 15h19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  bowtie:    '<path d="M10 8 3 5v14l7-3z"/><path d="M14 8l7-3v14l-7-3z"/><rect x="10" y="8" width="4" height="8" rx="1"/>',
  layers:    '<path d="M12 3 3 8l9 5 9-5z"/><path d="M3 13l9 5 9-5"/>',
  contrast:  '<circle cx="12" cy="12" r="9"/><path d="M12 3v18a9 9 0 0 0 0-18z" fill="currentColor" stroke="none"/>',
  flame:     '<path d="M12 2s5 4.5 5 9a5 5 0 0 1-10 0c0-2 1-3.5 1-3.5S9 10 10 11c0-3.5 2-6.5 2-9z"/><path d="M12 22a5 5 0 0 0 5-5"/>',
  palette:   '<path d="M12 3a9 9 0 1 0 0 18c1 0 1.5-.7 1.5-1.5 0-1.6 1.2-2.5 2.7-2.5H18a3 3 0 0 0 3-3c0-5-4-11-9-11z"/><circle cx="7.5" cy="11.5" r="1.1"/><circle cx="11" cy="7.5" r="1.1"/><circle cx="15.5" cy="9.5" r="1.1"/>',
  sparkles:  '<path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M18 16.5 18.8 19 21 19.8 18.8 20.6 18 23l-.8-2.4L15 19.8l2.2-.8z"/>',
  droplet:   '<path d="M12 3s6 6.3 6 10a6 6 0 0 1-12 0c0-3.7 6-10 6-10z"/>',
  spa:       '<path d="M12 21c0-5 3-9 8-10-1 5-4 8-8 10z"/><path d="M12 21c0-5-3-9-8-10 1 5 4 8 8 10z"/><path d="M12 21v-6"/>',
  mask:      '<path d="M3 8c3-1.5 6-1.5 9 0 3-1.5 6-1.5 9 0v3a8 8 0 0 1-16 0z" /><circle cx="8" cy="11" r="1.2"/><circle cx="16" cy="11" r="1.2"/>',
  face:      '<circle cx="12" cy="12" r="9"/><path d="M9 10h.01"/><path d="M15 10h.01"/><path d="M8.5 15a4.5 4.5 0 0 0 7 0"/>',
  sprout:    '<path d="M12 21v-8"/><path d="M12 13c0-4-3-6-7-6 0 4 3 6 7 6z"/><path d="M12 13c0-3.3 2.5-5 6-5 0 3.3-2.5 5-6 5z"/>',
  mirror:    '<rect x="5" y="2" width="14" height="16" rx="7"/><path d="M9 22h6"/><path d="M12 18v4"/>',
  pole:      '<rect x="7" y="3" width="10" height="18" rx="5"/><path d="M7 9l10-4"/><path d="M7 14l10-4"/><path d="M7 19l10-4"/>',

  /* --- Interfeys --- */
  home:      '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/><path d="M9.5 21v-6h5v6"/>',
  car:       '<path d="M5 17H3.5A1.5 1.5 0 0 1 2 15.5V13l2-5.5A2 2 0 0 1 5.9 6h12.2A2 2 0 0 1 20 7.5L22 13v2.5a1.5 1.5 0 0 1-1.5 1.5H19"/><circle cx="7.5" cy="17" r="2"/><circle cx="16.5" cy="17" r="2"/><path d="M2.5 12h19"/>',
  shield:    '<path d="M12 2.5 20 6v6c0 5-3.4 8.4-8 9.5-4.6-1.1-8-4.5-8-9.5V6z"/><path d="m9 12 2 2 4-4"/>',
  users:     '<circle cx="9" cy="8" r="3.4"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M17 5.2a3.4 3.4 0 0 1 0 6.6"/><path d="M18.5 20a6.4 6.4 0 0 0-3-5.4"/>',
  user:      '<circle cx="12" cy="8" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/>',
  card:      '<rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M2 10h20"/><path d="M6 15h4"/>',
  cash:      '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 12h.01"/><path d="M18 12h.01"/>',
  wallet:    '<path d="M3 7a2 2 0 0 1 2-2h12v4"/><rect x="3" y="7" width="18" height="13" rx="2.5"/><circle cx="17" cy="13.5" r="1.2"/>',
  receipt:   '<path d="M5 3h14v18l-2.3-1.6L14.4 21 12 19.4 9.6 21 7.3 19.4 5 21z"/><path d="M9 8h6"/><path d="M9 12h6"/>',
  clock:     '<circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3.2 2"/>',
  calendar:  '<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18"/><path d="M8 3v4"/><path d="M16 3v4"/>',
  pin:       '<path d="M12 21s7-5.7 7-11a7 7 0 1 0-14 0c0 5.3 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/>',
  phone:     '<path d="M5 3h3.5l1.8 4.4-2.2 1.6a13 13 0 0 0 6.9 6.9l1.6-2.2L21 15.5V19a2 2 0 0 1-2.2 2A17.5 17.5 0 0 1 3 5.2 2 2 0 0 1 5 3z"/>',
  mail:      '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="m3 7 9 6 9-6"/>',
  search:    '<circle cx="11" cy="11" r="7"/><path d="m16.2 16.2 4.3 4.3"/>',
  sun:       '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.9 4.9 1.5 1.5"/><path d="m17.6 17.6 1.5 1.5"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m4.9 19.1 1.5-1.5"/><path d="m17.6 6.4 1.5-1.5"/>',
  moon:      '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>',
  menu:      '<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>',
  close:     '<path d="M6 6 18 18"/><path d="M18 6 6 18"/>',
  check:     '<path d="m5 12.5 4.5 4.5L19 7"/>',
  star:      '<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.7l5.9-.8z"/>',
  chevron:   '<path d="m6 9 6 6 6-6"/>',
  arrow:     '<path d="M4 12h15"/><path d="m13 6 6 6-6 6"/>',
  refresh:   '<path d="M20 11a8 8 0 1 0-.7 4.3"/><path d="M20 5v6h-6"/>',
  info:      '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/>',
  alert:     '<path d="M10.3 3.9 2.5 17.5A2 2 0 0 0 4.2 20.5h15.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  logout:    '<path d="M9 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3"/><path d="m15 8 4 4-4 4"/><path d="M19 12H9"/>',
  chart:     '<path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20H2"/>',
  gift:      '<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M3 12h18"/><path d="M12 8v13"/><path d="M12 8S10 3 7.5 3a2.5 2.5 0 0 0 0 5z"/><path d="M12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5z"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5.5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none"/>',
  telegram:  '<path d="m21 4-3 16-6-4.5L21 4z"/><path d="M21 4 3 11l6 2z"/><path d="m9 13 3 6 1-3.5"/>',
  youtube:   '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10 9.5 5 2.5-5 2.5z" fill="currentColor" stroke="none"/>',
  sparkle:   '<path d="m12 4 1.6 4.4L18 10l-4.4 1.6L12 16l-1.6-4.4L6 10l4.4-1.6z"/>',
  shop:      '<path d="M3 9h18l-1 11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"/><path d="M4 9 6 4h12l2 5"/><path d="M9 13a3 3 0 0 0 6 0"/>'
};

const ICON_ALIAS = { 'fade-soft': 'head', barber: 'pole', money: 'cash' };

function ic(name, cls = '') {
  const key = ICON_ALIAS[name] || name;
  const p = ICON_PATHS[key] || ICON_PATHS.sparkle;
  return `<svg class="ic-svg ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
}

/** HTML dagi <i data-ic="…"> elementlarini SVG bilan to'ldiradi */
function hydrateIcons(root = document) {
  root.querySelectorAll('[data-ic]:not([data-ic-done])').forEach(el => {
    el.innerHTML = ic(el.dataset.ic);
    el.setAttribute('data-ic-done', '1');
  });
}
if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => hydrateIcons());
}
