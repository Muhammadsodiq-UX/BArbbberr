/* ============ 3 tilli tarjima: UZ / RU / EN ============ */
const I18N = {
  uz: {
    'nav.services':'Xizmatlar','nav.barbers':'Sartaroshlar','nav.home':'Uyga xizmat','nav.booking':'Bron qilish',
    'nav.location':'Manzil','nav.reviews':'Sharhlar','nav.book':'Navbat olish','nav.check':'Bronni tekshirish',

    'hero.badge':'Toshkentdagi №1 barbershop · 2026',
    'hero.title':'Sochingiz — <span class="grad">obro‘yingiz</span>',
    'hero.lead':'Zamonaviy turmaklar, 15 yillik tajribaga ega masterlar, onlayn navbat va uyingizga chiqadigan xizmat. Har kuni 08:00 dan 20:00 gacha.',
    'hero.cta1':'Navbat olish','hero.cta2':'Narxlarni ko‘rish',
    'hero.s1':'Mamnun mijoz','hero.s2':'Master','hero.s3':'Filial','hero.s4':'Reyting',
    'hero.card':'Bugungi mashhur xizmatlar','hero.live':'Hozir 3 ta bo‘sh vaqt bor',

    'svc.eyebrow':'Menyu va narxlar','svc.title':'2026-ning eng zamonaviy turmaklari',
    'svc.sub':'Har bir xizmat narxi, davomiyligi va uni bajaradigan masterlar bilan. Narxlar so‘mda.',
    'svc.all':'Barchasi','svc.haircut':'Soch olish','svc.beard':'Soqol','svc.styling':'Rang va styling','svc.care':'Parvarish','svc.combo':'Kombo','svc.hot':'TOP',
    'svc.book':'Tanlash','svc.min':'daq',

    'brb.eyebrow':'Bizning jamoa','brb.title':'Masterlarimiz bilan tanishing',
    'brb.sub':'Har bir master o‘z yo‘nalishi bo‘yicha sertifikatlangan. Ish vaqti 08:00–20:00.',
    'brb.exp':'Staj','brb.years':'yil','brb.hours':'Ish vaqti','brb.branch':'Filial','brb.home':'Uyga chiqadi',
    'brb.book':'Shu masterga yozilish','brb.reviews':'sharh',

    'home.eyebrow':'Uyga xizmat','home.title':'Master o‘zi <span class="grad">uyingizga</span> keladi',
    'home.sub':'Bandsizmi yoki oilaviy tarzda soch oldirmoqchimisiz? Barcha asboblar bilan master belgilangan vaqtda keladi.',
    'home.f1':'Toshkent bo‘ylab','home.f1d':'Barcha tumanlarga chiqamiz, yo‘l haqi qat’iy 50 000 so‘m.',
    'home.f2':'Steril asboblar','home.f2d':'Har bir mijozdan keyin dezinfeksiya, bir martalik salfetkalar.',
    'home.f3':'Oilaviy chegirma','home.f3d':'3 kishidan ko‘p bo‘lsa — uyga chiqish bepul.',
    'home.f4':'To‘lov qulay','home.f4d':'Onlayn karta orqali oldindan yoki joyida naqd.',
    'home.cta':'Uyga master chaqirish',
    'home.pt':'Uyga xizmat sharti','home.p1':'Minimal buyurtma','home.p2':'Yo‘l haqi','home.p3':'Ish vaqti','home.p4':'Oldindan yozilish',
    'home.p4v':'Kamida 2 soat oldin',

    'bk.eyebrow':'Onlayn navbat','bk.title':'3 daqiqada bron qiling',
    'bk.sub':'Xizmat va masterni tanlang, bo‘sh vaqtni belgilang va onlayn to‘lang.',
    'bk.step1':'Xizmat','bk.step2':'Master','bk.step3':'Vaqt','bk.step4':'Ma’lumot','bk.step5':'To‘lov',
    'bk.s1t':'Qaysi xizmatlar kerak?','bk.s1s':'Bir nechtasini tanlashingiz mumkin — narx avtomatik hisoblanadi.',
    'bk.type_shop':'Salonda','bk.type_shop_d':'Filialga o‘zingiz kelasiz','bk.type_home':'Uyimga chiqsin','bk.type_home_d':'+50 000 so‘m yo‘l haqi',
    'bk.s2t':'Masterni tanlang','bk.s2s':'Faqat tanlagan xizmatlaringizni bajaradigan masterlar ko‘rsatilgan.',
    'bk.s3t':'Sana va vaqt','bk.s3s':'Yashil vaqtlar bo‘sh, chizilganlari band.',
    'bk.s4t':'Aloqa ma’lumotlari','bk.s4s':'Bron kodi shu raqamga SMS orqali yuboriladi.',
    'bk.s5t':'Tasdiqlash va to‘lov','bk.s5s':'Buyurtmangizni tekshiring va to‘lov usulini tanlang.',
    'bk.name':'Ismingiz','bk.name_ph':'Masalan: Sardor',
    'bk.phone':'Telefon raqam','bk.addr':'To‘liq manzil','bk.addr_ph':'Tuman, ko‘cha, uy va xonadon raqami',
    'bk.note':'Izoh (ixtiyoriy)','bk.note_ph':'Masalan: 2 ta bola bilan kelaman',
    'bk.next':'Keyingi','bk.back':'Orqaga','bk.subtotal':'Xizmatlar','bk.homefee':'Uyga chiqish','bk.total':'Jami','bk.duration':'Davomiyligi',
    'bk.paycard':'Karta bilan onlayn to‘lash','bk.paycash':'Joyida naqd to‘lash','bk.confirm':'Bronni tasdiqlash',
    'bk.noslots':'Bu kuni bo‘sh vaqt yo‘q','bk.dayoff':'Bu kuni master dam oladi','bk.today':'Bugun','bk.tomorrow':'Ertaga',

    'pay.title':'Karta ma’lumotlari','pay.sub':'Demo rejim — haqiqiy pul yechilmaydi.',
    'pay.num':'Karta raqami','pay.exp':'Amal muddati','pay.holder':'Karta egasi',
    'pay.send':'To‘lash','pay.otp_t':'SMS kodni kiriting','pay.otp_s':'raqamiga 4 xonali kod yuborildi',
    'pay.demo':'Demo kod:','pay.confirm':'Tasdiqlash','pay.resend':'Kodni qayta yuborish',
    'pay.ok_t':'To‘lov muvaffaqiyatli!','pay.ok_s':'Bronigiz tasdiqlandi. Kutamiz!',
    'pay.receipt':'Chek raqami','pay.close':'Yopish','pay.print':'Chekni chop etish',

    'ok.title':'Bron qabul qilindi!','ok.sub':'Master siz bilan tez orada bog‘lanadi.','ok.code':'Bron kodi',

    'chk.title':'Bronni tekshirish','chk.sub':'Bron kodingizni kiriting (BRN-XXXXXX)','chk.btn':'Tekshirish','chk.cancel':'Bronni bekor qilish',

    'loc.eyebrow':'Manzil','loc.title':'Bizni toping','loc.sub':'3 ta filial, hammasi metro yaqinida. Har kuni 08:00–20:00.',
    'loc.route':'Yo‘nalish olish','loc.call':'Qo‘ng‘iroq qilish',

    'rev.eyebrow':'Sharhlar','rev.title':'Mijozlar nima deydi','rev.sub':'Google va Instagramdan real sharhlar.',
    'rev.add':'Sharh qoldirish','rev.your':'Ismingiz','rev.rating':'Baho','rev.text':'Sharhingiz','rev.send':'Yuborish','rev.thanks':'Sharhingiz uchun rahmat!',

    'ft.about':'Toshkentdagi zamonaviy barbershop tarmog‘i. 2016-yildan beri erkaklar uslubini yaratamiz.',
    'ft.menu':'Sahifalar','ft.services':'Xizmatlar','ft.contact':'Aloqa','ft.hours':'Ish vaqti','ft.everyday':'Har kuni','ft.rights':'Barcha huquqlar himoyalangan.',
    'ft.made':'Mars IT School hakatoni uchun yaratilgan',

    'msg.select_service':'Kamida bitta xizmat tanlang','msg.select_barber':'Masterni tanlang','msg.select_time':'Vaqtni tanlang',
    'msg.loading':'Yuklanmoqda…','msg.error':'Xatolik yuz berdi','msg.copied':'Nusxa olindi!','msg.notfound':'Bron topilmadi',
    'msg.cancelled':'Bron bekor qilindi','msg.min_order':'Uyga xizmat uchun minimal buyurtma 80 000 so‘m',
    'msg.offline':"Server bilan aloqa yo'q — sayt namoyish rejimida ishlayapti. Bron qilish uchun backend kerak.",
    'msg.check_fields':"Maydonlarni to'g'ri to'ldiring",
    'bk.selected':'ta xizmat',
    'st.pending':'Kutilmoqda','st.confirmed':'Tasdiqlangan','st.done':'Bajarilgan','st.cancelled':'Bekor qilingan',
    'st.paid':"To'langan",'st.cash':'Joyida naqd'
  },

  ru: {
    'nav.services':'Услуги','nav.barbers':'Мастера','nav.home':'Выезд на дом','nav.booking':'Запись',
    'nav.location':'Адрес','nav.reviews':'Отзывы','nav.book':'Записаться','nav.check':'Проверить запись',

    'hero.badge':'Барбершоп №1 в Ташкенте · 2026',
    'hero.title':'Твоя стрижка — <span class="grad">твой статус</span>',
    'hero.lead':'Современные стрижки, мастера с опытом до 15 лет, онлайн-запись и выезд на дом. Каждый день с 08:00 до 20:00.',
    'hero.cta1':'Записаться','hero.cta2':'Смотреть цены',
    'hero.s1':'Довольных клиентов','hero.s2':'Мастеров','hero.s3':'Филиала','hero.s4':'Рейтинг',
    'hero.card':'Популярное сегодня','hero.live':'Сейчас 3 свободных окна',

    'svc.eyebrow':'Меню и цены','svc.title':'Самые актуальные стрижки 2026',
    'svc.sub':'Цена, длительность и мастера для каждой услуги. Цены в сумах.',
    'svc.all':'Все','svc.haircut':'Стрижки','svc.beard':'Борода','svc.styling':'Цвет и стайлинг','svc.care':'Уход','svc.combo':'Комбо','svc.hot':'ТОП',
    'svc.book':'Выбрать','svc.min':'мин',

    'brb.eyebrow':'Наша команда','brb.title':'Познакомьтесь с мастерами',
    'brb.sub':'Каждый мастер сертифицирован в своём направлении. График 08:00–20:00.',
    'brb.exp':'Стаж','brb.years':'лет','brb.hours':'График','brb.branch':'Филиал','brb.home':'Выезжает на дом',
    'brb.book':'Записаться к мастеру','brb.reviews':'отзывов',

    'home.eyebrow':'Выезд на дом','home.title':'Мастер приедет <span class="grad">к вам домой</span>',
    'home.sub':'Нет времени или хотите постричься всей семьёй? Мастер приедет со всем инструментом в назначенное время.',
    'home.f1':'По всему Ташкенту','home.f1d':'Выезжаем во все районы, дорога — фиксировано 50 000 сум.',
    'home.f2':'Стерильный инструмент','home.f2d':'Дезинфекция после каждого клиента, одноразовые расходники.',
    'home.f3':'Семейная скидка','home.f3d':'От 3 человек — выезд бесплатно.',
    'home.f4':'Удобная оплата','home.f4d':'Онлайн картой заранее или наличными на месте.',
    'home.cta':'Вызвать мастера на дом',
    'home.pt':'Условия выезда','home.p1':'Минимальный заказ','home.p2':'Стоимость выезда','home.p3':'Время работы','home.p4':'Запись заранее',
    'home.p4v':'Минимум за 2 часа',

    'bk.eyebrow':'Онлайн-запись','bk.title':'Записывайтесь за 3 минуты',
    'bk.sub':'Выберите услуги и мастера, укажите время и оплатите онлайн.',
    'bk.step1':'Услуги','bk.step2':'Мастер','bk.step3':'Время','bk.step4':'Данные','bk.step5':'Оплата',
    'bk.s1t':'Какие услуги нужны?','bk.s1s':'Можно выбрать несколько — цена посчитается автоматически.',
    'bk.type_shop':'В салоне','bk.type_shop_d':'Вы приезжаете в филиал','bk.type_home':'Выезд на дом','bk.type_home_d':'+50 000 сум за выезд',
    'bk.s2t':'Выберите мастера','bk.s2s':'Показаны только мастера, выполняющие ваши услуги.',
    'bk.s3t':'Дата и время','bk.s3s':'Активные слоты свободны, зачёркнутые заняты.',
    'bk.s4t':'Контактные данные','bk.s4s':'Код брони придёт на этот номер по SMS.',
    'bk.s5t':'Подтверждение и оплата','bk.s5s':'Проверьте заказ и выберите способ оплаты.',
    'bk.name':'Ваше имя','bk.name_ph':'Например: Сардор',
    'bk.phone':'Номер телефона','bk.addr':'Полный адрес','bk.addr_ph':'Район, улица, дом и квартира',
    'bk.note':'Комментарий (необязательно)','bk.note_ph':'Например: приду с двумя детьми',
    'bk.next':'Далее','bk.back':'Назад','bk.subtotal':'Услуги','bk.homefee':'Выезд','bk.total':'Итого','bk.duration':'Длительность',
    'bk.paycard':'Оплатить картой онлайн','bk.paycash':'Наличными на месте','bk.confirm':'Подтвердить запись',
    'bk.noslots':'На этот день свободных окон нет','bk.dayoff':'В этот день у мастера выходной','bk.today':'Сегодня','bk.tomorrow':'Завтра',

    'pay.title':'Данные карты','pay.sub':'Демо-режим — реальные деньги не списываются.',
    'pay.num':'Номер карты','pay.exp':'Срок','pay.holder':'Владелец карты',
    'pay.send':'Оплатить','pay.otp_t':'Введите SMS-код','pay.otp_s':'на номер отправлен 4-значный код',
    'pay.demo':'Демо-код:','pay.confirm':'Подтвердить','pay.resend':'Отправить код заново',
    'pay.ok_t':'Оплата прошла успешно!','pay.ok_s':'Ваша запись подтверждена. Ждём вас!',
    'pay.receipt':'Номер чека','pay.close':'Закрыть','pay.print':'Распечатать чек',

    'ok.title':'Запись принята!','ok.sub':'Мастер свяжется с вами в ближайшее время.','ok.code':'Код брони',

    'chk.title':'Проверка записи','chk.sub':'Введите код брони (BRN-XXXXXX)','chk.btn':'Проверить','chk.cancel':'Отменить запись',

    'loc.eyebrow':'Адрес','loc.title':'Найдите нас','loc.sub':'3 филиала, все рядом с метро. Ежедневно 08:00–20:00.',
    'loc.route':'Построить маршрут','loc.call':'Позвонить',

    'rev.eyebrow':'Отзывы','rev.title':'Что говорят клиенты','rev.sub':'Реальные отзывы из Google и Instagram.',
    'rev.add':'Оставить отзыв','rev.your':'Ваше имя','rev.rating':'Оценка','rev.text':'Ваш отзыв','rev.send':'Отправить','rev.thanks':'Спасибо за отзыв!',

    'ft.about':'Сеть современных барбершопов в Ташкенте. Создаём мужской стиль с 2016 года.',
    'ft.menu':'Разделы','ft.services':'Услуги','ft.contact':'Контакты','ft.hours':'Время работы','ft.everyday':'Ежедневно','ft.rights':'Все права защищены.',
    'ft.made':'Создано для хакатона Mars IT School',

    'msg.select_service':'Выберите хотя бы одну услугу','msg.select_barber':'Выберите мастера','msg.select_time':'Выберите время',
    'msg.loading':'Загрузка…','msg.error':'Произошла ошибка','msg.copied':'Скопировано!','msg.notfound':'Запись не найдена',
    'msg.cancelled':'Запись отменена','msg.min_order':'Минимальный заказ для выезда — 80 000 сум',
    'msg.offline':'Нет связи с сервером — сайт работает в демо-режиме. Для записи нужен backend.',
    'msg.check_fields':'Заполните поля корректно',
    'bk.selected':'услуг(и)',
    'st.pending':'Ожидает','st.confirmed':'Подтверждена','st.done':'Выполнена','st.cancelled':'Отменена',
    'st.paid':'Оплачено','st.cash':'Наличными на месте'
  },

  en: {
    'nav.services':'Services','nav.barbers':'Barbers','nav.home':'Home service','nav.booking':'Booking',
    'nav.location':'Location','nav.reviews':'Reviews','nav.book':'Book now','nav.check':'Check booking',

    'hero.badge':'#1 barbershop in Tashkent · 2026',
    'hero.title':'Your cut is <span class="grad">your status</span>',
    'hero.lead':'Modern haircuts, barbers with up to 15 years of experience, online booking and a home service. Every day 08:00–20:00.',
    'hero.cta1':'Book now','hero.cta2':'See prices',
    'hero.s1':'Happy clients','hero.s2':'Barbers','hero.s3':'Branches','hero.s4':'Rating',
    'hero.card':'Popular today','hero.live':'3 slots free right now',

    'svc.eyebrow':'Menu & prices','svc.title':'The most wanted cuts of 2026',
    'svc.sub':'Price, duration and the barbers who do it — for every service. Prices in UZS.',
    'svc.all':'All','svc.haircut':'Haircuts','svc.beard':'Beard','svc.styling':'Color & styling','svc.care':'Care','svc.combo':'Combo','svc.hot':'TOP',
    'svc.book':'Select','svc.min':'min',

    'brb.eyebrow':'Our team','brb.title':'Meet our barbers',
    'brb.sub':'Every barber is certified in their field. Working hours 08:00–20:00.',
    'brb.exp':'Experience','brb.years':'yrs','brb.hours':'Hours','brb.branch':'Branch','brb.home':'Home visits',
    'brb.book':'Book this barber','brb.reviews':'reviews',

    'home.eyebrow':'Home service','home.title':'The barber comes <span class="grad">to your home</span>',
    'home.sub':'Too busy, or want the whole family cut at once? The barber arrives with the full kit at your chosen time.',
    'home.f1':'All over Tashkent','home.f1d':'We cover every district, flat travel fee of 50,000 UZS.',
    'home.f2':'Sterile tools','home.f2d':'Disinfection after every client, single-use supplies.',
    'home.f3':'Family discount','home.f3d':'3+ people — travel fee is on us.',
    'home.f4':'Easy payment','home.f4d':'Pay online by card in advance or cash on the spot.',
    'home.cta':'Call a barber to my home',
    'home.pt':'Home service terms','home.p1':'Minimum order','home.p2':'Travel fee','home.p3':'Hours','home.p4':'Advance booking',
    'home.p4v':'At least 2 hours ahead',

    'bk.eyebrow':'Online booking','bk.title':'Book in 3 minutes',
    'bk.sub':'Pick services and a barber, choose a free slot and pay online.',
    'bk.step1':'Services','bk.step2':'Barber','bk.step3':'Time','bk.step4':'Details','bk.step5':'Payment',
    'bk.s1t':'Which services do you need?','bk.s1s':'You can pick several — the total updates automatically.',
    'bk.type_shop':'In the shop','bk.type_shop_d':'You come to the branch','bk.type_home':'At my home','bk.type_home_d':'+50,000 UZS travel fee',
    'bk.s2t':'Choose your barber','bk.s2s':'Only barbers who perform your selected services are shown.',
    'bk.s3t':'Date and time','bk.s3s':'Active slots are free, crossed-out ones are taken.',
    'bk.s4t':'Contact details','bk.s4s':'The booking code will be sent to this number by SMS.',
    'bk.s5t':'Confirm and pay','bk.s5s':'Check your order and choose a payment method.',
    'bk.name':'Your name','bk.name_ph':'e.g. Sardor',
    'bk.phone':'Phone number','bk.addr':'Full address','bk.addr_ph':'District, street, building and flat',
    'bk.note':'Note (optional)','bk.note_ph':'e.g. coming with two kids',
    'bk.next':'Next','bk.back':'Back','bk.subtotal':'Services','bk.homefee':'Home visit','bk.total':'Total','bk.duration':'Duration',
    'bk.paycard':'Pay online by card','bk.paycash':'Pay cash on the spot','bk.confirm':'Confirm booking',
    'bk.noslots':'No free slots on this day','bk.dayoff':'The barber is off on this day','bk.today':'Today','bk.tomorrow':'Tomorrow',

    'pay.title':'Card details','pay.sub':'Demo mode — no real money is charged.',
    'pay.num':'Card number','pay.exp':'Expiry','pay.holder':'Cardholder',
    'pay.send':'Pay','pay.otp_t':'Enter the SMS code','pay.otp_s':'a 4-digit code was sent to',
    'pay.demo':'Demo code:','pay.confirm':'Confirm','pay.resend':'Resend code',
    'pay.ok_t':'Payment successful!','pay.ok_s':'Your booking is confirmed. See you soon!',
    'pay.receipt':'Receipt no.','pay.close':'Close','pay.print':'Print receipt',

    'ok.title':'Booking received!','ok.sub':'Your barber will contact you shortly.','ok.code':'Booking code',

    'chk.title':'Check a booking','chk.sub':'Enter your booking code (BRN-XXXXXX)','chk.btn':'Check','chk.cancel':'Cancel booking',

    'loc.eyebrow':'Location','loc.title':'Find us','loc.sub':'3 branches, all near a metro station. Daily 08:00–20:00.',
    'loc.route':'Get directions','loc.call':'Call',

    'rev.eyebrow':'Reviews','rev.title':'What clients say','rev.sub':'Real reviews from Google and Instagram.',
    'rev.add':'Leave a review','rev.your':'Your name','rev.rating':'Rating','rev.text':'Your review','rev.send':'Send','rev.thanks':'Thanks for your review!',

    'ft.about':'A modern barbershop chain in Tashkent. Shaping men’s style since 2016.',
    'ft.menu':'Pages','ft.services':'Services','ft.contact':'Contact','ft.hours':'Opening hours','ft.everyday':'Every day','ft.rights':'All rights reserved.',
    'ft.made':'Built for the Mars IT School hackathon',

    'msg.select_service':'Select at least one service','msg.select_barber':'Choose a barber','msg.select_time':'Choose a time',
    'msg.loading':'Loading…','msg.error':'Something went wrong','msg.copied':'Copied!','msg.notfound':'Booking not found',
    'msg.cancelled':'Booking cancelled','msg.min_order':'Minimum order for home service is 80,000 UZS',
    'msg.offline':'No connection to the server — the site is in demo mode. Booking requires the backend.',
    'msg.check_fields':'Please fill the fields correctly',
    'bk.selected':'service(s)',
    'st.pending':'Pending','st.confirmed':'Confirmed','st.done':'Completed','st.cancelled':'Cancelled',
    'st.paid':'Paid','st.cash':'Cash on the spot'
  }
};

const LANGS = { uz: { flag: '🇺🇿', name: "O'zbekcha", short: 'UZ' },
                ru: { flag: '🇷🇺', name: 'Русский',    short: 'RU' },
                en: { flag: '🇬🇧', name: 'English',    short: 'EN' } };

/* Ba'zi brauzerlarda (maxfiylik rejimi, ichki webview) localStorage bloklanadi —
   shunda ham sayt ishlashi uchun xavfsiz o'ram */
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch {} }
};

let LANG = store.get('lang') || 'uz';
const t = k => (I18N[LANG] && I18N[LANG][k]) || I18N.uz[k] || k;
/** Ob'ektdan joriy tildagi maydonni olish: nm(service,'name') */
const nm = (o, base) => o ? (o[`${base}_${LANG}`] || o[`${base}_uz`] || o[base] || '') : '';

function applyI18n() {
  document.documentElement.lang = LANG;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.innerHTML = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  document.querySelectorAll('[data-i18n-title]').forEach(el => { el.title = t(el.dataset.i18nTitle); });
}
function setLang(l) {
  LANG = l; store.set('lang', l);
  applyI18n();
  document.dispatchEvent(new CustomEvent('langchange'));
}
