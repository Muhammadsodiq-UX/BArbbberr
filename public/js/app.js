/* ============================================================
   ELITE BARBERSHOP — frontend logikasi
   ============================================================ */
const API = '';                       // bir xil origin
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const fmt = n => new Intl.NumberFormat('ru-RU').format(n);
const sumLabel = () => ({ uz: "so'm", ru: 'сум', en: 'UZS' }[LANG]);

const api = async (path, opts = {}) => {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 12000);
  try {
    const r = await fetch(API + path, {
      headers: { 'Content-Type': 'application/json' },
      signal: ctrl.signal,
      ...opts,
      body: opts.body ? JSON.stringify(opts.body) : undefined
    });
    const ct = r.headers.get('content-type') || '';
    if (!ct.includes('application/json')) throw new Error('API_UNAVAILABLE');
    const data = await r.json();
    if (!r.ok) throw new Error(data.error || t('msg.error'));
    return data;
  } finally { clearTimeout(timer); }
};

/* ---------- TOAST ---------- */
function toast(msg, type = 'info') {
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.innerHTML = `${ic(type === 'ok' ? 'check' : type === 'err' ? 'alert' : 'info')}<span>${msg}</span>`;
  $('#toasts').appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; el.style.transform = 'translateX(40px)'; setTimeout(() => el.remove(), 350); }, 4000);
}

/* ---------- STATE ---------- */
const S = {
  cfg: { homeFee: 50000, homeMinOrder: 80000 },
  services: [], barbers: [], branches: [], reviews: [],
  cat: 'all', offline: false,
  wiz: { step: 1, type: 'shop', services: [], barberId: null, date: null, time: null, duration: 0, total: 0 },
  booking: null, payment: null, revRating: 5
};

/* ============================================================
   1. TEMA
   ============================================================ */
(function theme() {
  const saved = store.get('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  const upd = () => {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    $('#themeBtn').innerHTML = ic(dark ? 'moon' : 'sun');
    $('meta[name=theme-color]').setAttribute('content', dark ? '#0a0a0c' : '#f7f6f3');
  };
  upd();
  $('#themeBtn').onclick = () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    store.set('theme', next); upd();
  };
})();

/* ============================================================
   2. TIL
   ============================================================ */
(function lang() {
  const upd = () => {
    $('#langShort').textContent = LANGS[LANG].short;
    $$('.lang-menu button').forEach(b => b.classList.toggle('on', b.dataset.lang === LANG));
  };
  $('#langBtn').onclick = e => { e.stopPropagation(); $('#lang').classList.toggle('open'); };
  document.addEventListener('click', () => $('#lang').classList.remove('open'));
  $$('.lang-menu button').forEach(b => b.onclick = () => { setLang(b.dataset.lang); upd(); $('#lang').classList.remove('open'); });
  applyI18n(); upd();
  document.addEventListener('langchange', () => renderAll());
})();

/* ============================================================
   3. NAV / DRAWER / REVEAL
   ============================================================ */
addEventListener('scroll', () => {
  $('#nav').classList.toggle('scrolled', scrollY > 30);
  document.body.classList.toggle('scrolled-far', scrollY > 600);
}, { passive: true });

const openDrawer = () => { $('#drawer').classList.add('open'); document.body.style.overflow = 'hidden'; };
const closeDrawer = () => { $('#drawer').classList.remove('open'); document.body.style.overflow = ''; };
$('#burger').onclick = openDrawer;
$('#drawerX').onclick = closeDrawer;
$$('#drawer a').forEach(a => a.onclick = closeDrawer);
$('#drawerCheck').onclick = () => { closeDrawer(); openModal('#mCheck'); };

const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: 0.05, rootMargin: '0px 0px -40px 0px' });
const observeReveals = () => $$('.reveal:not(.in)').forEach(el => io.observe(el));

// Xavfsizlik: 2.5 soniyadan keyin hamma narsa baribir ko'rinadi
setTimeout(() => $$('.reveal:not(.in)').forEach(el => el.classList.add('in')), 2500);
observeReveals();

const secIo = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) $$('.nav-links a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
$$('section[id]').forEach(s => secIo.observe(s));

/* ============================================================
   4. MODAL
   ============================================================ */
const openModal = id => { $(id).classList.add('open'); document.body.style.overflow = 'hidden'; };
const closeModal = el => { el.classList.remove('open'); document.body.style.overflow = ''; };
$$('.modal-bg').forEach(m => {
  m.onclick = e => { if (e.target === m || e.target.closest('[data-close]')) closeModal(m); };
});
addEventListener('keydown', e => { if (e.key === 'Escape') { $$('.modal-bg.open').forEach(closeModal); closeDrawer(); } });

/* ============================================================
   5. MA'LUMOTLARNI YUKLASH (server ishlamasa — zaxira)
   ============================================================ */
async function loadAll() {
  try {
    const [cfg, services, barbers, branches, reviews] = await Promise.all([
      api('/api/config'), api('/api/services'), api('/api/barbers'), api('/api/branches'), api('/api/reviews')
    ]);
    Object.assign(S, { cfg, services, barbers, branches, reviews, offline: false });
  } catch (e) {
    console.warn('API ishlamayapti, zaxira maʼlumotlar yuklandi:', e.message);
    const F = window.FALLBACK || {};
    Object.assign(S, {
      cfg: F.config || S.cfg, services: F.services || [], barbers: F.barbers || [],
      branches: F.branches || [], reviews: F.reviews || [], offline: true
    });
    showOfflineBanner();
  }
  renderAll();
}

function showOfflineBanner() {
  if ($('#offBanner')) return;
  const d = document.createElement('div');
  d.id = 'offBanner'; d.className = 'off-banner';
  d.innerHTML = `${ic('alert')}<span>${t('msg.offline')}</span>`;
  document.body.appendChild(d);
}

function renderAll() {
  renderHeroPopular(); renderMarquee(); renderServices(); renderBarbers();
  renderBranches(); renderReviews(); renderFooterServices();
  renderWizServices(); renderWizBarbers(); renderDates(); renderSummary();
  hydrateIcons(); observeReveals();
}

/* ---------- HERO ---------- */
function renderHeroPopular() {
  const top = S.services.filter(s => s.popular).slice(0, 4);
  $('#heroPopular').innerHTML = top.map(s => `
    <div class="hc-row">
      <div class="ic">${ic(s.icon)}</div>
      <div class="hc-tx"><b>${nm(s, 'name')}</b><small>${s.duration} ${t('svc.min')}</small></div>
      <div class="p">${fmt(s.price)}</div>
    </div>`).join('');
}

function renderMarquee() {
  const words = ['Skin Fade', 'Two Block', 'Burst Fade', 'Royal Shave', 'Textured Crop', 'Pompadour',
                 'Wolf Cut', 'Hair SPA', 'Keratin', 'Kids Cut', 'Home Service', 'Online Payment'];
  const one = words.map(w => `<span>${ic('sparkle', 'sm')}${w}</span>`).join('');
  $('#marquee').innerHTML = one + one;
}

/* ---------- SERVICES ---------- */
function renderServices() {
  const list = S.cat === 'all' ? S.services : S.services.filter(s => s.category === S.cat);
  $('#svcGrid').innerHTML = list.map(s => `
    <article class="card reveal">
      ${s.popular ? `<span class="tag-hot">${t('svc.hot')}</span>` : ''}
      <div class="card-ic">${ic(s.icon)}</div>
      <h3>${nm(s, 'name')}</h3>
      <p>${nm(s, 'desc')}</p>
      <div class="card-foot">
        <div>
          <div class="price">${fmt(s.price)} <small>${sumLabel()}</small></div>
          <span class="dur">${ic('clock', 'sm')} ${s.duration} ${t('svc.min')}</span>
        </div>
        <button class="btn btn-soft btn-sm" data-quick="${s.id}">${t('svc.book')}</button>
      </div>
    </article>`).join('');
  $$('#svcGrid [data-quick]').forEach(b => b.onclick = () => quickPick(+b.dataset.quick));
  hydrateIcons($('#svcGrid')); observeReveals();
}
$$('#svcTabs .tab').forEach(b => b.onclick = () => {
  $$('#svcTabs .tab').forEach(x => x.classList.remove('on')); b.classList.add('on');
  S.cat = b.dataset.cat; renderServices();
});

function quickPick(id) {
  if (!S.wiz.services.includes(id)) S.wiz.services.push(id);
  goStep(1); renderWizServices(); renderSummary();
  $('#booking').scrollIntoView({ behavior: 'smooth' });
  const s = S.services.find(x => x.id === id);
  toast(nm(s, 'name') + ' ✓', 'ok');
}

/* ---------- BARBERS ---------- */
function renderBarbers() {
  $('#barberGrid').innerHTML = S.barbers.map(b => `
    <article class="barber reveal">
      <div class="barber-top">
        <img src="${b.photo}" alt="${b.full_name}" loading="lazy" width="84" height="84">
        <div class="barber-id">
          <h3>${b.full_name}</h3>
          <div class="role">${nm(b, 'title')}</div>
          <div class="stars">${ic('star', 'gold fill')}${(+b.rating).toFixed(1)} <small>(${b.reviews_count} ${t('brb.reviews')})</small></div>
        </div>
      </div>
      <div class="barber-body">
        <p>${nm(b, 'bio')}</p>
        <div class="meta">
          <div><small>${t('brb.exp')}</small><b>${b.experience} ${t('brb.years')}</b></div>
          <div><small>${t('brb.hours')}</small><b>${b.work_start}–${b.work_end}</b></div>
          <div class="wide"><small>${t('brb.branch')}</small><b>${b.branch_name || '—'}</b></div>
        </div>
        <div class="chips">
          ${b.home_service ? `<span class="chip home">${ic('home', 'sm')} ${t('brb.home')}</span>` : ''}
          ${(b.services || []).slice(0, 3).map(s => `<span class="chip">${nm(s, 'name')}</span>`).join('')}
        </div>
        <button class="btn btn-primary btn-block" data-barber="${b.id}">${t('brb.book')}</button>
      </div>
    </article>`).join('');
  $$('#barberGrid [data-barber]').forEach(el => el.onclick = () => {
    S.wiz.barberId = +el.dataset.barber; S.wiz.time = null;
    goStep(S.wiz.services.length ? 2 : 1);
    renderWizBarbers(); $('#booking').scrollIntoView({ behavior: 'smooth' });
  });
  hydrateIcons($('#barberGrid')); observeReveals();
}

/* ---------- BRANCHES ---------- */
function renderBranches() {
  $('#branchGrid').innerHTML = S.branches.map(b => `
    <div class="branch reveal">
      <h4>${ic('shop')} ${b.name}</h4>
      <p>${ic('pin', 'sm')} ${nm(b, 'address')}</p>
      <p>${ic('clock', 'sm')} 08:00 – 20:00 &nbsp; ${ic('phone', 'sm')} ${b.phone}</p>
      <div class="branch-links">
        <a href="https://www.google.com/maps/search/?api=1&query=${b.lat},${b.lng}" target="_blank" rel="noopener">${t('loc.route')} ${ic('arrow', 'sm')}</a>
        <a href="tel:${b.phone.replace(/\s/g, '')}">${t('loc.call')}</a>
      </div>
    </div>`).join('');
  hydrateIcons($('#branchGrid')); observeReveals();
}

/* ---------- REVIEWS ---------- */
function renderReviews() {
  $('#revGrid').innerHTML = S.reviews.slice(0, 9).map(r => `
    <div class="rev reveal">
      <div class="rev-top">
        <img src="${r.photo}" alt="" loading="lazy" width="44" height="44">
        <div class="rev-who"><b>${r.author}</b><small>${r.barber_name}</small></div>
        <div class="rev-stars-ro">${Array.from({ length: r.rating }, () => ic('star', 'gold fill sm')).join('')}</div>
      </div>
      <p>${r.comment || ''}</p>
    </div>`).join('');
  hydrateIcons($('#revGrid')); observeReveals();
}
function renderFooterServices() {
  $('#footServices').innerHTML = S.services.filter(s => s.popular).slice(0, 6)
    .map(s => `<li><a href="#services">${nm(s, 'name')}</a></li>`).join('');
}

/* ============================================================
   6. BOOKING WIZARD
   ============================================================ */
function goStep(n) {
  S.wiz.step = n;
  $$('.wiz-pane').forEach(p => p.classList.toggle('on', +p.dataset.p === n));
  $$('.step').forEach(s => { const i = +s.dataset.s; s.classList.toggle('on', i === n); s.classList.toggle('done', i < n); });
  if (n === 2) renderWizBarbers();
  if (n === 3) { renderDates(); loadSlots(); }
  if (n === 4) $('#fAddr').classList.toggle('hidden', S.wiz.type !== 'home');
  if (n === 5) renderSummary();
}
$$('[data-next]').forEach(b => b.onclick = () => { if (validateStep(S.wiz.step)) goStep(Math.min(5, S.wiz.step + 1)); });
$$('[data-prev]').forEach(b => b.onclick = () => goStep(Math.max(1, S.wiz.step - 1)));

function validateStep(n) {
  if (n === 1) {
    if (!S.wiz.services.length) { toast(t('msg.select_service'), 'err'); return false; }
    if (S.wiz.type === 'home') {
      const sub = S.services.filter(s => S.wiz.services.includes(s.id)).reduce((a, s) => a + s.price, 0);
      if (sub < S.cfg.homeMinOrder) { toast(t('msg.min_order'), 'err'); return false; }
    }
    return true;
  }
  if (n === 2) { if (!S.wiz.barberId) { toast(t('msg.select_barber'), 'err'); return false; } return true; }
  if (n === 3) { if (!S.wiz.time) { toast(t('msg.select_time'), 'err'); return false; } return true; }
  if (n === 4) {
    let ok = true;
    const name = $('#inName').value.trim();
    $('#fName').classList.toggle('bad', name.length < 2); if (name.length < 2) ok = false;
    const ph = $('#inPhone').value.replace(/\D/g, '');
    const phOk = /^998\d{9}$/.test(ph);
    $('#fPhone').classList.toggle('bad', !phOk); if (!phOk) ok = false;
    if (S.wiz.type === 'home') {
      const ad = $('#inAddr').value.trim();
      $('#fAddr').classList.toggle('bad', ad.length < 8); if (ad.length < 8) ok = false;
    }
    if (!ok) toast(t('msg.check_fields'), 'err');
    return ok;
  }
  return true;
}

/* --- xizmat turi --- */
$$('.type-toggle .pick').forEach(b => b.onclick = () => {
  $$('.type-toggle .pick').forEach(x => x.classList.remove('on')); b.classList.add('on');
  S.wiz.type = b.dataset.type; S.wiz.barberId = null;
  renderWizBarbers(); renderSummary();
});

/* --- 1-qadam: xizmatlar --- */
function renderWizServices() {
  $('#wizServices').innerHTML = S.services.map(s => `
    <button class="pick ${S.wiz.services.includes(s.id) ? 'on' : ''}" data-sid="${s.id}">
      <div class="ic">${ic(s.icon)}</div>
      <div class="tx"><b>${nm(s, 'name')}</b><small>${s.duration} ${t('svc.min')}</small></div>
      <div class="pr">${fmt(s.price)}</div>
      <div class="check">${ic('check', 'sm')}</div>
    </button>`).join('');
  $$('#wizServices .pick').forEach(b => b.onclick = () => {
    const id = +b.dataset.sid;
    const i = S.wiz.services.indexOf(id);
    i > -1 ? S.wiz.services.splice(i, 1) : S.wiz.services.push(id);
    b.classList.toggle('on'); S.wiz.barberId = null; renderSummary();
  });
  renderSummary();
}

/* --- 2-qadam: masterlar --- */
function renderWizBarbers() {
  let list = S.barbers;
  if (S.wiz.type === 'home') list = list.filter(b => b.home_service);
  if (S.wiz.services.length) {
    const filtered = list.filter(b => S.wiz.services.every(sid => (b.services || []).some(s => s.id === sid)));
    if (filtered.length) list = filtered;
  }
  $('#wizBarbers').innerHTML = list.map(b => `
    <button class="pick ${S.wiz.barberId === b.id ? 'on' : ''}" data-bid="${b.id}">
      <img class="ic" src="${b.photo}" alt="" width="40" height="40">
      <div class="tx"><b>${b.full_name}</b><small>${(+b.rating).toFixed(1)} ★ · ${b.experience} ${t('brb.years')} · ${b.work_start}–${b.work_end}</small></div>
      <div class="check">${ic('check', 'sm')}</div>
    </button>`).join('') || `<p class="muted">${t('msg.select_service')}</p>`;
  $$('#wizBarbers .pick').forEach(b => b.onclick = () => {
    S.wiz.barberId = +b.dataset.bid; S.wiz.time = null;
    $$('#wizBarbers .pick').forEach(x => x.classList.remove('on')); b.classList.add('on');
    renderSummary();
  });
}

/* --- 3-qadam: sana va vaqt --- */
function renderDates() {
  const days = { uz: ['Yak','Du','Se','Cho','Pay','Ju','Sha'], ru: ['Вс','Пн','Вт','Ср','Чт','Пт','Сб'], en: ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'] }[LANG];
  const mons = { uz: ['Yan','Fev','Mar','Apr','May','Iyn','Iyl','Avg','Sen','Okt','Noy','Dek'],
                 ru: ['Янв','Фев','Мар','Апр','Май','Июн','Июл','Авг','Сен','Окт','Ноя','Дек'],
                 en: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'] }[LANG];
  const out = [];
  const base = new Date();
  if (!S.wiz.date) S.wiz.date = localDate(base);
  for (let i = 0; i < 14; i++) {
    const d = new Date(base.getTime() + i * 864e5);
    const iso = localDate(d);
    const label = i === 0 ? t('bk.today') : i === 1 ? t('bk.tomorrow') : days[d.getDay()];
    out.push(`<button class="date-pill ${S.wiz.date === iso ? 'on' : ''}" data-d="${iso}">
      <small>${label}</small><b>${d.getDate()}</b><i>${mons[d.getMonth()]}</i></button>`);
  }
  $('#wizDates').innerHTML = out.join('');
  $$('#wizDates .date-pill').forEach(b => b.onclick = () => {
    S.wiz.date = b.dataset.d; S.wiz.time = null;
    $$('#wizDates .date-pill').forEach(x => x.classList.remove('on')); b.classList.add('on');
    loadSlots();
  });
}
const localDate = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

async function loadSlots() {
  if (!S.wiz.barberId || !S.wiz.date) return;
  const dur = S.services.filter(s => S.wiz.services.includes(s.id)).reduce((a, s) => a + s.duration, 0) || 30;
  $('#wizSlots').innerHTML = `<div class="skeleton full"></div>`;
  try {
    const r = await api(`/api/slots?barberId=${S.wiz.barberId}&date=${S.wiz.date}&duration=${dur}`);
    if (r.dayOff) return $('#wizSlots').innerHTML = `<p class="slot-msg">${t('bk.dayoff')}</p>`;
    if (!r.slots.some(s => s.available)) return $('#wizSlots').innerHTML = `<p class="slot-msg">${t('bk.noslots')}</p>`;
    $('#wizSlots').innerHTML = r.slots.map(s =>
      `<button class="slot ${S.wiz.time === s.time ? 'on' : ''}" ${s.available ? '' : 'disabled'} data-t="${s.time}">${s.time}</button>`).join('');
    $$('#wizSlots .slot').forEach(b => b.onclick = () => {
      S.wiz.time = b.dataset.t;
      $$('#wizSlots .slot').forEach(x => x.classList.remove('on')); b.classList.add('on');
      renderSummary();
    });
  } catch (e) {
    $('#wizSlots').innerHTML = `<p class="slot-msg err">${e.message === 'API_UNAVAILABLE' ? t('msg.offline') : e.message}</p>`;
  }
}

/* --- xulosa --- */
function renderSummary() {
  const svc = S.services.filter(s => S.wiz.services.includes(s.id));
  const subtotal = svc.reduce((a, s) => a + s.price, 0);
  const duration = svc.reduce((a, s) => a + s.duration, 0);
  const homeFee = S.wiz.type === 'home' ? S.cfg.homeFee : 0;
  S.wiz.duration = duration; S.wiz.total = subtotal + homeFee;

  // 1-qadamdagi jonli hisob
  const bar = $('#wizBar1');
  if (bar) bar.innerHTML = svc.length
    ? `<span>${svc.length} ${t('bk.selected')} · ${duration} ${t('svc.min')}</span><b>${fmt(subtotal + homeFee)} ${sumLabel()}</b>`
    : `<span class="muted">${t('msg.select_service')}</span>`;

  const b = S.barbers.find(x => x.id === S.wiz.barberId);
  const el = $('#wizSummary');
  if (!el) return;
  el.innerHTML = `
    ${svc.map(s => `<div class="sum-row"><span>${ic(s.icon, 'sm')} ${nm(s, 'name')}</span><b>${fmt(s.price)}</b></div>`).join('')}
    <div class="sum-row sum-sep"><span>${ic('user', 'sm')} ${t('bk.step2')}</span><b>${b ? b.full_name : '—'}</b></div>
    <div class="sum-row"><span>${ic('calendar', 'sm')} ${t('bk.step3')}</span><b>${S.wiz.date || '—'} · ${S.wiz.time || '—'}</b></div>
    <div class="sum-row"><span>${ic('clock', 'sm')} ${t('bk.duration')}</span><b>${duration} ${t('svc.min')}</b></div>
    <div class="sum-row"><span>${ic('pin', 'sm')} ${S.wiz.type === 'home' ? t('bk.type_home') : t('bk.type_shop')}</span>
      <b>${S.wiz.type === 'home' ? (($('#inAddr') || {}).value || '—') : (b ? b.branch_name : '—')}</b></div>
    ${homeFee ? `<div class="sum-row"><span>${ic('car', 'sm')} ${t('bk.homefee')}</span><b>${fmt(homeFee)}</b></div>` : ''}
    <div class="sum-row sum-total"><span>${t('bk.total')}</span><b>${fmt(subtotal + homeFee)} ${sumLabel()}</b></div>`;
}

/* --- Bron yaratish --- */
async function createBooking(method) {
  for (let i = 1; i <= 4; i++) if (!validateStep(i)) { goStep(i); return null; }
  const body = {
    name: $('#inName').value.trim(),
    phone: $('#inPhone').value.replace(/\D/g, ''),
    barberId: S.wiz.barberId,
    serviceIds: S.wiz.services,
    date: S.wiz.date, time: S.wiz.time,
    type: S.wiz.type,
    address: $('#inAddr').value.trim(),
    note: $('#inNote').value.trim(),
    paymentMethod: method
  };
  try {
    const b = await api('/api/bookings', { method: 'POST', body });
    S.booking = b; return b;
  } catch (e) {
    toast(e.message === 'API_UNAVAILABLE' ? t('msg.offline') : e.message, 'err');
    if (/band qilindi|занято|just been/i.test(e.message)) { goStep(3); loadSlots(); }
    return null;
  }
}

$('#payCashBtn').onclick = async e => {
  const btn = e.currentTarget; btn.disabled = true;
  const b = await createBooking('cash');
  btn.disabled = false;
  if (!b) return;
  $('#okCode2').textContent = b.code;
  $('#okInfo2').innerHTML = summaryHtml(b);
  openModal('#mOk'); resetWizard();
};

$('#payCardBtn').onclick = async e => {
  const btn = e.currentTarget; btn.disabled = true;
  const b = await createBooking('card');
  btn.disabled = false;
  if (!b) return;
  $('#payAmount').textContent = fmt(b.total) + ' ' + sumLabel();
  $('#payStep1').classList.remove('hidden'); $('#payStep2').classList.add('hidden'); $('#payStep3').classList.add('hidden');
  openModal('#mPay');
};

function summaryHtml(b) {
  return `
    <div class="sum-row"><span>${ic('user', 'sm')}</span><b>${b.customer_name}</b></div>
    <div class="sum-row"><span>${ic('scissors', 'sm')}</span><b>${b.services.map(s => nm(s, 'name')).join(', ')}</b></div>
    <div class="sum-row"><span>${ic('users', 'sm')}</span><b>${b.barber_name}</b></div>
    <div class="sum-row"><span>${ic('calendar', 'sm')}</span><b>${b.date} · ${b.time}</b></div>
    <div class="sum-row"><span>${ic('pin', 'sm')}</span><b>${b.type === 'home' ? b.address : (b.branch_name || '')}</b></div>
    <div class="sum-row sum-total"><span>${t('bk.total')}</span><b>${fmt(b.total)} ${sumLabel()}</b></div>`;
}

function resetWizard() {
  S.wiz = { step: 1, type: S.wiz.type, services: [], barberId: null, date: null, time: null, duration: 0, total: 0 };
  $('#inNote').value = ''; goStep(1); renderWizServices(); renderDates(); renderSummary();
}

/* ============================================================
   7. DEMO TO'LOV
   ============================================================ */
const cardBrands = { uzcard: 'UZCARD', humo: 'HUMO', visa: 'VISA', mastercard: 'MASTERCARD' };
function detectCard(n) {
  n = n.replace(/\D/g, '');
  if (/^8600/.test(n)) return 'uzcard';
  if (/^9860/.test(n)) return 'humo';
  if (/^4/.test(n)) return 'visa';
  if (/^5[1-5]/.test(n)) return 'mastercard';
  return '';
}
$('#inCard').addEventListener('input', e => {
  const v = e.target.value.replace(/\D/g, '').slice(0, 16);
  e.target.value = (v.match(/.{1,4}/g) || []).join(' ');
  $('#ccNum').textContent = ((v + '•'.repeat(16 - v.length)).match(/.{1,4}/g) || []).join(' ');
  const type = detectCard(v);
  $('#ccVisual').className = 'credit-card ' + type;
  $('#ccBrand').textContent = cardBrands[type] || 'CARD';
  $$('.pay-methods div').forEach(d => d.classList.toggle('on', d.dataset.pm === type));
});
$('#inExp').addEventListener('input', e => {
  let v = e.target.value.replace(/\D/g, '').slice(0, 4);
  if (v.length > 2) v = v.slice(0, 2) + '/' + v.slice(2);
  e.target.value = v; $('#ccExp').textContent = v || '••/••';
});
$('#inHolder').addEventListener('input', e => {
  e.target.value = e.target.value.toUpperCase();
  $('#ccHolder').textContent = e.target.value || '—';
});

$('#payGo').onclick = async e => {
  const btn = e.currentTarget;
  if (!S.booking) return;
  btn.disabled = true; btn.innerHTML = '<span class="spinner"></span>';
  try {
    const r = await api('/api/payments/init', { method: 'POST', body: {
      code: S.booking.code, cardNumber: $('#inCard').value, expiry: $('#inExp').value, holder: $('#inHolder').value } });
    S.payment = r;
    $('#otpPhone').textContent = r.phoneMask;
    $('#demoOtp').textContent = r.demoOtp;
    $('#payStep1').classList.add('hidden'); $('#payStep2').classList.remove('hidden');
    $$('.otp-boxes input').forEach(i => i.value = '');
    $$('.otp-boxes input')[0].focus();
  } catch (err) { toast(err.message === 'API_UNAVAILABLE' ? t('msg.offline') : err.message, 'err'); }
  btn.disabled = false; btn.innerHTML = `<span>${t('pay.send')}</span>`;
};

$$('.otp-boxes input').forEach((inp, i, arr) => {
  inp.addEventListener('input', () => {
    inp.value = inp.value.replace(/\D/g, '');
    if (inp.value && i < 3) arr[i + 1].focus();
    if (arr.every(x => x.value)) $('#otpGo').click();
  });
  inp.addEventListener('keydown', e => { if (e.key === 'Backspace' && !inp.value && i > 0) arr[i - 1].focus(); });
});

$('#otpGo').onclick = async e => {
  const otp = $$('.otp-boxes input').map(i => i.value).join('');
  if (otp.length < 4) return;
  const btn = e.currentTarget; btn.disabled = true; btn.innerHTML = '<span class="spinner"></span>';
  try {
    const r = await api('/api/payments/confirm', { method: 'POST', body: { paymentId: S.payment.paymentId, otp } });
    $('#okCode').textContent = r.booking.code;
    $('#okReceipt').innerHTML = `
      <div class="sum-row"><span>${t('pay.receipt')}</span><b>${r.receipt}</b></div>
      <div class="sum-row"><span>${ic('card', 'sm')}</span><b>${S.payment.cardMask}</b></div>
      ${summaryHtml(r.booking)}`;
    $('#payStep2').classList.add('hidden'); $('#payStep3').classList.remove('hidden');
    toast(t('pay.ok_t'), 'ok');
    resetWizard();
  } catch (err) {
    toast(err.message, 'err');
    $$('.otp-boxes input').forEach(x => x.value = ''); $$('.otp-boxes input')[0].focus();
  }
  btn.disabled = false; btn.textContent = t('pay.confirm');
};

$('#otpResend').onclick = () => S.payment && toast(t('pay.demo') + ' ' + S.payment.demoOtp, 'info');

/* ============================================================
   8. BRONNI TEKSHIRISH
   ============================================================ */
$('#checkBtn').onclick = () => openModal('#mCheck');
$('#inCode').addEventListener('keydown', e => { if (e.key === 'Enter') $('#checkGo').click(); });
$('#checkGo').onclick = async () => {
  const code = $('#inCode').value.trim().toUpperCase();
  if (!code) return;
  $('#checkResult').innerHTML = `<div class="skeleton sm"></div>`;
  try {
    const b = await api('/api/bookings/' + encodeURIComponent(code));
    const stLabel = { pending: t('st.pending'), confirmed: t('st.confirmed'), done: t('st.done'), cancelled: t('st.cancelled') }[b.status];
    $('#checkResult').innerHTML = `
      <div class="receipt">
        <div class="sum-row"><span>Status</span><b class="st-${b.status}">${stLabel}</b></div>
        <div class="sum-row"><span>${ic('wallet', 'sm')}</span><b>${b.payment_status === 'paid' ? t('st.paid') : t('st.cash')} · ${fmt(b.total)} ${sumLabel()}</b></div>
        ${summaryHtml(b)}
      </div>
      ${b.status !== 'cancelled' && b.status !== 'done'
        ? `<button class="btn btn-ghost btn-block" id="cancelGo">${t('chk.cancel')}</button>` : ''}`;
    const c = $('#cancelGo');
    if (c) c.onclick = async () => {
      await api(`/api/bookings/${b.code}/cancel`, { method: 'POST' });
      toast(t('msg.cancelled'), 'ok'); $('#checkGo').click();
    };
  } catch (e) {
    $('#checkResult').innerHTML = `<p class="slot-msg err">${e.message === 'API_UNAVAILABLE' ? t('msg.offline') : t('msg.notfound')}</p>`;
  }
};

/* ============================================================
   9. SHARH QOLDIRISH
   ============================================================ */
$('#addRevBtn').onclick = () => {
  $('#revBarber').innerHTML = S.barbers.map(b => `<option value="${b.id}">${b.full_name}</option>`).join('');
  drawStars(); openModal('#mRev');
};
function drawStars() {
  $('#revStars').innerHTML = [1, 2, 3, 4, 5].map(i =>
    `<span data-r="${i}" class="${i <= S.revRating ? 'on' : ''}">${ic('star', i <= S.revRating ? 'gold fill' : '')}</span>`).join('');
  $$('#revStars span').forEach(s => s.onclick = () => { S.revRating = +s.dataset.r; drawStars(); });
}
$('#revGo').onclick = async () => {
  const author = $('#revName').value.trim();
  if (author.length < 2) return toast(t('rev.your'), 'err');
  try {
    await api('/api/reviews', { method: 'POST', body: {
      barberId: +$('#revBarber').value, author, rating: S.revRating, comment: $('#revText').value.trim() } });
    toast(t('rev.thanks'), 'ok');
    closeModal($('#mRev'));
    $('#revName').value = ''; $('#revText').value = '';
    S.reviews = await api('/api/reviews'); renderReviews();
  } catch (e) { toast(e.message === 'API_UNAVAILABLE' ? t('msg.offline') : e.message, 'err'); }
};

/* ============================================================
   10. QOLGANLARI
   ============================================================ */
$('#homeCta').onclick = () => {
  S.wiz.type = 'home';
  $$('.type-toggle .pick').forEach(x => x.classList.toggle('on', x.dataset.type === 'home'));
  renderWizBarbers(); renderSummary(); goStep(1);
  $('#booking').scrollIntoView({ behavior: 'smooth' });
};

$('#inPhone').addEventListener('input', e => {
  let d = e.target.value.replace(/\D/g, '');
  d = d.startsWith('998') ? d.slice(0, 12) : '998' + d.replace(/^0+/, '').slice(-9);
  let out = '+998';
  if (d.length > 3)  out += ' ' + d.slice(3, 5);
  if (d.length > 5)  out += ' ' + d.slice(5, 8);
  if (d.length > 8)  out += ' ' + d.slice(8, 10);
  if (d.length > 10) out += ' ' + d.slice(10, 12);
  e.target.value = out;
});
$('#inAddr').addEventListener('input', renderSummary);

loadAll();
