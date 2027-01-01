(function () {
  'use strict';

  var CITIES = [
    { id: 'nazran', name: 'Назрань', lat: 43.1687, lon: 44.8133, tz: 3 },
    { id: 'magas', name: 'Магас', lat: 43.16667, lon: 44.81667, tz: 3 },
    { id: 'karabulak', name: 'Карабулак', lat: 43.306285, lon: 44.909763, tz: 3 },
    { id: 'sunzha', name: 'Сунжа', lat: 43.313475, lon: 45.051581, tz: 3 },
    { id: 'malgobek', name: 'Малгобек', lat: 43.508882, lon: 44.585563, tz: 3 },
    { id: 'grozny', name: 'Грозный', lat: 43.3169, lon: 45.6981, tz: 3 },
    { id: 'nalchik', name: 'Нальчик', lat: 43.4981, lon: 43.6189, tz: 3 },
    { id: 'vladikavkaz', name: 'Владикавказ', lat: 43.0367, lon: 44.6678, tz: 3 },
    { id: 'makhachkala', name: 'Махачкала', lat: 42.9764, lon: 47.5024, tz: 3 },
    { id: 'stavropol', name: 'Ставрополь', lat: 45.0428, lon: 41.9734, tz: 3 },
    { id: 'krasnodar', name: 'Краснодар', lat: 45.0355, lon: 38.9753, tz: 3 },
    { id: 'sochi', name: 'Сочи', lat: 43.5855, lon: 39.7231, tz: 3 },
    { id: 'rostov', name: 'Ростов-на-Дону', lat: 47.2357, lon: 39.7015, tz: 3 },
    { id: 'volgograd', name: 'Волгоград', lat: 48.708, lon: 44.5133, tz: 3 },
    { id: 'voronezh', name: 'Воронеж', lat: 51.672, lon: 39.1843, tz: 3 },
    { id: 'moscow', name: 'Москва', lat: 55.7558, lon: 37.6173, tz: 3 },
    { id: 'spb', name: 'Санкт-Петербург', lat: 59.9343, lon: 30.3351, tz: 3 },
    { id: 'nizhny', name: 'Нижний Новгород', lat: 56.3269, lon: 44.0059, tz: 3 },
    { id: 'kazan', name: 'Казань', lat: 55.7963, lon: 49.1088, tz: 3 },
    { id: 'samara', name: 'Самара', lat: 53.1959, lon: 50.1002, tz: 4 },
    { id: 'saratov', name: 'Саратов', lat: 51.5336, lon: 46.0343, tz: 4 },
    { id: 'ufa', name: 'Уфа', lat: 54.7388, lon: 55.9721, tz: 5 },
    { id: 'perm', name: 'Пермь', lat: 58.0105, lon: 56.2502, tz: 5 },
    { id: 'ekaterinburg', name: 'Екатеринбург', lat: 56.8389, lon: 60.6057, tz: 5 },
    { id: 'chelyabinsk', name: 'Челябинск', lat: 55.1644, lon: 61.4368, tz: 5 },
    { id: 'tyumen', name: 'Тюмень', lat: 57.153, lon: 65.5346, tz: 5 },
    { id: 'omsk', name: 'Омск', lat: 54.9885, lon: 73.3242, tz: 6 },
    { id: 'novosibirsk', name: 'Новосибирск', lat: 55.0084, lon: 82.9357, tz: 7 },
    { id: 'krasnoyarsk', name: 'Красноярск', lat: 56.0153, lon: 92.8932, tz: 8 },
    { id: 'irkutsk', name: 'Иркутск', lat: 52.287, lon: 104.305, tz: 8 },
    { id: 'khabarovsk', name: 'Хабаровск', lat: 48.4827, lon: 135.0838, tz: 10 },
    { id: 'vladivostok', name: 'Владивосток', lat: 43.1155, lon: 131.8855, tz: 10 },
    { id: 'kaliningrad', name: 'Калининград', lat: 54.7104, lon: 20.4522, tz: 2 }
  ];

  var PRAYERS = [
    { key: 'Fajr', name: 'Фаджр' },
    { key: 'Dhuhr', name: 'Зухр' },
    { key: 'Asr', name: 'Аср' },
    { key: 'Maghrib', name: 'Магриб' },
    { key: 'Isha', name: 'Иша' }
  ];

  var METHODS = [
    { id: 1, name: 'Карачи (18° / 18°)', fajr: 18, isha: 18 },
    { id: 3, name: 'Мусульманская лига (18° / 17°)', fajr: 18, isha: 17 },
    { id: 2, name: 'ISNA (15° / 15°)', fajr: 15, isha: 15 },
    { id: 5, name: 'Египет (19.5° / 17.5°)', fajr: 19.5, isha: 17.5 }
  ];

  function currentMethod() {
    for (var i = 0; i < METHODS.length; i++) {
      if (METHODS[i].id === state.method) return METHODS[i];
    }
    return METHODS[0];
  }

  var MOSQUES_BY_CITY = {
    nazran: [
      { name: 'Центральная соборная мечеть им. Магомед-Басира Оздоева', address: 'Ингушская ул., 18' },
      { name: 'Соборная мечеть им. Дени-Шейха Арсанова', address: 'Центральный административный округ' },
      { name: 'Соборная мечеть', address: 'ул. Д. Могушкова, 37' },
      { name: 'Мечеть им. Магомеда Хаджи Костоева', address: 'ул. 1-я линия' },
      { name: 'Мечеть', address: 'ул. Магистральная, 3а' }
    ],
    magas: [
      { name: 'Соборная мечеть «Сердце Кавказа»', address: 'ул. Мочко Базоркина, 10а (21-й микрорайон)' },
      { name: 'Мечеть', address: 'ул. Кайсына Кулиева, 11' }
    ],
    karabulak: [
      { name: 'Центральная мечеть', address: 'ул. Зязикова, 38А' },
      { name: 'Мечеть им. Магомеда-хаджи Тимурзиева', address: '1-й микрорайон' },
      { name: 'Мечеть', address: 'ул. Х. Сампиева, 1А' },
      { name: 'Мечеть', address: 'ул. Градусова, 179А' },
      { name: 'Мечеть', address: 'ул. Саида Чахкиева, 5' }
    ],
    sunzha: [
      { name: 'Центральная мечеть', address: 'ул. Дружбы, 1А' },
      { name: 'Мечеть им. Кунта-Хаджи Кишиева', address: 'ул. Победы' },
      { name: 'Мечеть', address: '2-й Зелёный пер., 9' },
      { name: 'Мечеть', address: 'ул. Горбачёва, 14' },
      { name: 'Мечеть', address: 'ул. Суворова, 48' }
    ],
    malgobek: [
      { name: 'Центральная соборная мечеть им. Пророка Мухаммада', address: 'ул. Коригова, 06' },
      { name: 'Мечеть', address: 'Гвардейская ул.' },
      { name: 'Мечеть', address: 'ул. Нурадилова, 78' },
      { name: 'Мечеть', address: 'ул. М.А. Оздоева, 46Г' }
    ],
    grozny: [
      { name: 'Мечеть «Сердце Чечни» им. Ахмата Кадырова', address: 'проспект Хусейна Исаева, 90' },
      { name: 'Мечеть им. Дени-шейха Арсанова', address: 'Таманская ул., пос. Черноречье' },
      { name: 'Мечеть', address: 'ул. Жуковского, 14' },
      { name: 'Мечеть', address: 'Краснофлотская ул., 1а' },
      { name: 'Мечеть', address: 'Одесская ул., 61' }
    ],
    makhachkala: [
      { name: 'Центральная Джума-мечеть', address: 'проспект Имама Шамиля, 31А' }
    ],
    nalchik: [
      { name: 'Республиканская соборная мечеть', address: 'проспект Шогенцукова, 41' }
    ],
    vladikavkaz: [
      { name: 'Суннитская мечеть (мечеть Мухтарова)', address: 'ул. Коцоева, 62' }
    ],
    moscow: [
      { name: 'Московская соборная мечеть', address: 'Выползов пер., 7' },
      { name: 'Историческая мечеть', address: 'Большая Татарская ул., 28, стр. 2' },
      { name: 'Мемориальная мечеть на Поклонной горе', address: 'Минская ул., 2Б' },
      { name: 'Мечеть «Ярдям»', address: 'ул. Хачатуряна, 8, к. 2' },
      { name: 'Мечеть «Аль-Кяусар»', address: 'ул. Ясеневая, 48' }
    ],
    spb: [
      { name: 'Санкт-Петербургская соборная мечеть', address: 'Кронверкский проспект, 7' }
    ],
    kazan: [
      { name: 'Мечеть Кул-Шариф', address: 'территория Кремля, 13' },
      { name: 'Мечеть Аль-Марджани', address: 'ул. Каюма Насыри, 17' },
      { name: 'Закабанная мечеть', address: 'ул. Хади Такташа, 26' },
      { name: 'Апанаевская мечеть', address: 'ул. Каюма Насыри, 27/29' },
      { name: 'Азимовская мечеть', address: 'ул. Фаткуллина, 15' },
      { name: 'Мечеть «Ярдэм»', address: 'ул. Серова, 4а' },
      { name: 'Мечеть «Гаиля»', address: 'ул. Джаудата Файзи, 2' }
    ],
    ufa: [
      { name: 'Мечеть-медресе «Ляля-Тюльпан»', address: 'ул. Комарова, 5' }
    ],
    ekaterinburg: [
      { name: 'Соборная мечеть «Мавлид»', address: 'Воронежский пер., 34' }
    ],
    novosibirsk: [
      { name: 'Соборная мечеть', address: 'ул. Красина, 58/1' }
    ],
    tyumen: [
      { name: 'Тюменская соборная мечеть им. Умара ибн аль-Хаттаба', address: 'ул. Жданова, 9' }
    ]
  };

  var MOSQUE_API_URLS = [
    'https://adamstats.freemilk.app/api/mosques',
    'https://adamstats-brrk--preview.freemilk.app/api/mosques'
  ];

  var BEZLIKIE_URL = 'https://m.bezlikie.com/app/1XvLoSMKHG5uv2Wf7';
  var BEZLIKIE_FALLBACK_URL = 'http://bezlikie.com/?utm_source=ig&utm_medium=social&utm_content=link_in_bio';

  var KAABA = { lat: 21.4225, lon: 39.8262 };
  var RING_RADIUS = 96;
  var RING_LENGTH = 2 * Math.PI * RING_RADIUS;
  var TASBIH_RADIUS = 118;
  var TASBIH_LENGTH = 2 * Math.PI * TASBIH_RADIUS;
  var TASBIH_PHRASES = [
    { id: 'subhanallah', label: 'Субхана-Ллах' },
    { id: 'alhamdulillah', label: 'Аль-хамду ли-Ллях' },
    { id: 'allahuakbar', label: 'Аллаху Акбар' },
    { id: 'lailahaillallah', label: 'Ля иляха илля-Ллах' },
    { id: 'astaghfirullah', label: 'Астагфиру-Ллах' }
  ];

  var FALLBACK_HADITHS = [
    'Поистине, дела оцениваются по намерениям, и каждому человеку достанется лишь то, что он намеревался обрести.',
    'Никто из вас по-настоящему не уверует, пока не полюбит для своего брата того же, что любит для себя.',
    'Кто уверовал в Аллаха и в Последний день, пусть говорит благое или молчит.'
  ];

  var FALLBACK_SPONSORS = [
    {
      name: 'Кафе Zeytun',
      phone: '+7 906 003-30-00',
      address: 'г. Карабулак, ул. Осканова, 100',
      links: [
        { title: 'Instagram', url: 'https://www.instagram.com/zeytun_ing?bqrl=MXQ5Zno5cXluZXpmOA==' },
        { title: 'WhatsApp', url: 'https://wa.me/79060033000' }
      ]
    }
  ];

  var QURAN_AYATS = [
    {
      key: 'ayat:78:8',
      sura: 78,
      ayah: 8,
      arabic: 'وَخَلَقْنَاكُمْ أَزْوَاجًا',
      transcription: 'Ва халякнакум азваджа',
      translation: 'И создали Мы вас парами.',
      source: 'Коран, 78:8 · сура «Ан-Наба»'
    },
    {
      key: 'ayat:2:183',
      sura: 2,
      ayah: 183,
      arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِنْ قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ',
      transcription: 'Йа айюхал-лязина аману кутиба ‘аляйкумус-сыям, кама кутиба ‘аляль-лязина мин кабликум, ля‘аллякум таттакун.',
      translation: 'О те, которые уверовали! Вам предписан пост, подобно тому, как он был предписан тем, кто был до вас, — быть может, вы устережётесь.',
      source: 'Коран, 2:183 · сура «Аль-Бакара» (Корова)',
      localAudio: 'assets/ayah-2-183.mp3'
    }
  ];

  function findQuranAyah(key) {
    for (var i = 0; i < QURAN_AYATS.length; i++) {
      if (QURAN_AYATS[i].key === key) return QURAN_AYATS[i];
    }
    return null;
  }

  var ICONS = {
    share: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4m0 0L8 8m4-4 4 4M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.3-7-9.5A4.2 4.2 0 0 1 12 7.8 4.2 4.2 0 0 1 19 10.5C19 15.7 12 20 12 20Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    heartFill: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.3-7-9.5A4.2 4.2 0 0 1 12 7.8 4.2 4.2 0 0 1 19 10.5C19 15.7 12 20 12 20Z" fill="currentColor" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5Z" fill="currentColor"/></svg>',
    stop: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="6.5" width="11" height="11" rx="2" fill="currentColor"/></svg>',
    repeat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-8-8c2.24 0 4.38.89 5.99 2.44L20 8.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 4v4.5h-4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    sleep: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    story: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="3.5" width="10" height="17" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 8.5v6m0 0-2.2-2.2M12 14.5l2.2-2.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    video: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="13" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m16 10.4 5-3.2v9.6l-5-3.2Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8.5" y="8.5" width="10" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M15.5 5.5h-8a2 2 0 0 0-2 2v8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    pencil: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-4-4L4 16v4Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m13.5 6.5 4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    bookmark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5h10a1 1 0 0 1 1 1V20l-6-3.2L6 20V5.5a1 1 0 0 1 1-1Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    bookmarkFill: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5h10a1 1 0 0 1 1 1V20l-6-3.2L6 20V5.5a1 1 0 0 1 1-1Z" fill="currentColor" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m16 16 4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    shield: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 19 6v5.5c0 4.6-3 8-7 9.5-4-1.5-7-4.9-7-9.5V6Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m9 12 2.2 2.2L15.5 9.7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="12" cy="12" r="4.1" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="17" cy="7" r="1.3" fill="currentColor"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 11.5a8.2 8.2 0 0 1-12.1 7.2L4.2 19.9l1.3-3.9A8.2 8.2 0 1 1 20.2 11.5Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9.1 8.7c.2-.4.5-.5.8-.5h.4c.2 0 .4.1.5.4l.6 1.3c.1.3 0 .5-.2.7l-.4.4c.4.9 1.1 1.6 2 2l.4-.4c.2-.2.4-.3.7-.2l1.3.6c.3.1.4.3.4.5v.4c0 .3-.1.6-.5.7-.5.2-1.1.3-1.6.1-2.4-.6-4.3-2.5-4.9-4.9-.2-.5-.1-1.1.1-1.6Z" fill="currentColor"/></svg>',
    crescent: '<svg class="crescent" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 13.2A8.5 8.5 0 1 1 10.8 3.5a6.7 6.7 0 0 0 9.7 9.7Z" fill="currentColor"/></svg>'
  };

  function storeGet(key, fallback) {
    try {
      var raw = localStorage.getItem('yahya.' + key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function storeSet(key, value) {
    try {
      localStorage.setItem('yahya.' + key, JSON.stringify(value));
    } catch (e) {}
  }

  function defaultHadithSlots() {
    return [
      { hour: 10, minute: 0 },
      { hour: 14, minute: 30 },
      { hour: 19, minute: 30 }
    ];
  }

  function normalizeHadithSlots(value) {
    if (!Array.isArray(value)) return defaultHadithSlots();
    var result = [];
    for (var i = 0; i < value.length; i++) {
      var item = value[i];
      if (!item || typeof item !== 'object') continue;
      var hour = Number(item.hour);
      var minute = Number(item.minute);
      if (hour >= 0 && hour <= 23 && minute >= 0 && minute <= 59) {
        result.push({ hour: Math.floor(hour), minute: Math.floor(minute) });
      }
    }
    return result;
  }

  function todayLocalKey() {
    var d = new Date();
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  }

  function normalizeClock(value, fallbackHour) {
    var hour = Number(value && value.hour);
    var minute = Number(value && value.minute);
    if (isNaN(hour) || hour < 0 || hour > 23) hour = fallbackHour;
    if (isNaN(minute) || minute < 0 || minute > 59) minute = 0;
    return { hour: Math.floor(hour), minute: Math.floor(minute) };
  }

  function parseClockValue(value) {
    var parts = String(value || '').split(':');
    if (parts.length !== 2) return null;
    var hour = Number(parts[0]);
    var minute = Number(parts[1]);
    if (isNaN(hour) || isNaN(minute) || hour < 0 || hour > 23 || minute < 0 || minute > 59) return null;
    return { hour: hour, minute: minute };
  }

  function parseClockObject(value) {
    if (!value || typeof value !== 'object') return null;
    var hour = Number(value.hour);
    var minute = Number(value.minute);
    if (!isFinite(hour) || !isFinite(minute) || hour < 0 || hour > 23 || minute < 0 || minute > 59) return null;
    return { hour: Math.floor(hour), minute: Math.floor(minute) };
  }

  function normalizeAzkarProgress(value) {
    var result = { date: todayLocalKey(), morning: {}, evening: {} };
    if (!value || typeof value !== 'object') return result;
    if (value.date !== result.date) return result;
    var periods = ['morning', 'evening'];
    for (var p = 0; p < periods.length; p++) {
      var src = value[periods[p]];
      if (!src || typeof src !== 'object') continue;
      for (var key in src) {
        if (!Object.prototype.hasOwnProperty.call(src, key)) continue;
        var num = Number(src[key]);
        if (num > 0) result[periods[p]][key] = Math.floor(num);
      }
    }
    return result;
  }

  var QURAN_SPEEDS = [0.75, 1, 1.25, 1.5];

  var state = {
    cityId: storeGet('city', 'nazran'),
    method: storeGet('method', 1),
    gender: storeGet('gender', '') === 'female' ? 'female' : (storeGet('gender', '') === 'male' ? 'male' : ''),
    notifications: storeGet('notifications', false),
    adhanEnabled: storeGet('adhan', true),
    hadithSlots: normalizeHadithSlots(storeGet('hadithSlots', null)),
    hadithNotifFavOnly: storeGet('hadithNotifFavOnly', false),
    tasbihReminder: storeGet('tasbihReminder', false),
    quranPlanReminder: storeGet('quranPlanReminder', false),
    quranPlanReminderTime: normalizeClock(storeGet('quranPlanReminderTime', null), 8),
    quranKahfReminder: storeGet('quranKahfReminder', false),
    tab: 'prayer',
    prevTab: 'prayer',
    schedule: [],
    nextAt: 0,
    hadiths: [],
    extras: {},
    duas: [],
    myDuas: loadMyDuas(),
    myDuaFormOpen: false,
    myDuaEditingId: null,
    sponsors: FALLBACK_SPONSORS.slice(),
    hadithQuery: '',
    hadithFavOnly: false,
    duaQuery: '',
    duaFavOnly: false,
    learnedDuas: storeGet('learnedDuas', []),
    duaCardId: null,
    duaCardFlipped: false,
    expandedDuas: {},
    names: [],
    namesQuery: '',
    namesFavOnly: false,
    learnedNames: storeGet('learnedNames', []),
    nameCardN: null,
    nameCardFlipped: false,
    favQuery: '',
    favMode: 'hadiths',
    helpQuery: '',
    searchQuery: '',
    searchResults: [],
    searchPrevTab: 'settings',
    quranSurahs: [],
    quranData: null,
    quranIndexError: false,
    quranQuery: '',
    quranNotesQuery: '',
    quranAyahQuery: '',
    quranSurah: null,
    quranAyah: null,
    quranFontSize: storeGet('quranFontSize', 30),
    quranReciter: storeGet('quranReciter', 'Alafasy_128kbps'),
    quranSpeed: normalizeQuranSpeed(storeGet('quranSpeed', 1)),
    quranLastRead: storeGet('quranLastRead', null),
    quranReadingPlan: normalizeQuranReadingPlan(storeGet('quranReadingPlan', null)),
    quranNotes: normalizeQuranNotes(storeGet('quranNotes', null)),
    quranBookmarks: normalizeQuranBookmarks(storeGet('quranBookmarks', null)),
    quranKhatm: normalizeQuranKhatm(storeGet('quranKhatm', null)),
    quranLearnedAyahs: normalizeQuranLearnedAyahs(storeGet('quranLearnedAyahs', null)),
    quranCardAyah: null,
    quranCardFlipped: false,
    quranRepeatCount: 0,
    tasbih: normalizeTasbih(storeGet('tasbih', null)),
    azkars: [],
    azkarProgress: normalizeAzkarProgress(storeGet('azkarProgress', null)),
    azkarPeriod: 'morning',
    azkarNotif: storeGet('azkarNotif', false),
    azkarMorning: normalizeClock(storeGet('azkarMorning', null), 7),
    azkarEvening: normalizeClock(storeGet('azkarEvening', null), 18),
    heading: null,
    geo: null,
    ticker: 0,
    compassBound: false,
    mosquesShared: storeGet('mosquesShared', []),
    mosquesFetched: false,
    mosquesFetching: false
  };

  var notificationTimers = [];

  function currentCity() {
    for (var i = 0; i < CITIES.length; i++) {
      if (CITIES[i].id === state.cityId) return CITIES[i];
    }
    return CITIES[0];
  }

  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function escBr(value) {
    return esc(value).replace(/\n/g, '<br>');
  }

  function norm(value) {
    return String(value).toLowerCase().replace(/ё/g, 'е').trim();
  }

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function cityParts(city, date) {
    var d = new Date(date.getTime() + city.tz * 3600000);
    return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate() };
  }

  function cityDayKey(city, date) {
    var p = cityParts(city, date);
    return p.y + '-' + pad2(p.m) + '-' + pad2(p.d);
  }

  function cityTimestamp(city, y, m, d, hh, mm) {
    return Date.UTC(y, m - 1, d, hh - city.tz, mm, 0);
  }

  function cityClock(city, ts) {
    var d = new Date(ts + city.tz * 3600000);
    return pad2(d.getUTCHours()) + ':' + pad2(d.getUTCMinutes());
  }

  function formatDelta(ms) {
    var total = Math.max(0, Math.ceil(ms / 1000));
    var days = Math.floor(total / 86400);
    var hours = Math.floor((total % 86400) / 3600);
    var minutes = Math.floor((total % 3600) / 60);
    var seconds = total % 60;
    if (days > 0) return days + ' д ' + pad2(hours) + ':' + pad2(minutes);
    return pad2(hours) + ':' + pad2(minutes) + ':' + pad2(seconds);
  }

  var MONTHS_RU = [
    'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
    'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
  ];

  var MONTHS_NOM = [
    'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
    'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
  ];

  var WEEKDAYS_RU = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];

  function centerPad(text, width) {
    var s = String(text);
    if (s.length >= width) return s;
    var left = Math.floor((width - s.length) / 2);
    var right = width - s.length - left;
    return new Array(left + 1).join(' ') + s + new Array(right + 1).join(' ');
  }

  function monthData(city, year, month) {
    var daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
    var days = [];
    for (var day = 1; day <= daysInMonth; day++) {
      var date = new Date(cityTimestamp(city, year, month, day, 12, 0));
      var timings = readTimingCache(city, date) || localTimings(city, date);
      var times = [];
      for (var i = 0; i < PRAYERS.length; i++) {
        times.push(cityClock(city, timings[PRAYERS[i].key]));
      }
      days.push({
        day: day,
        weekday: WEEKDAYS_RU[new Date(Date.UTC(year, month - 1, day)).getUTCDay()],
        times: times
      });
    }
    return { year: year, month: month, title: MONTHS_NOM[month - 1] + ' ' + year, days: days };
  }

  function scheduleShareText(city, items, now) {
    var p = cityParts(city, new Date(now));
    var lines = [];
    lines.push('Время намаза — ' + city.name + ', ' + p.d + ' ' + MONTHS_RU[p.m - 1] + ' ' + p.y);
    for (var i = 0; i < items.length; i++) {
      lines.push(items[i].name + ': ' + cityClock(city, items[i].date));
    }
    lines.push('');
    lines.push('Яхья — @yahya.namaz.app');
    return lines.join('\n');
  }

  // MARK: - Prayer times

  function julianDate(y, m, d) {
    if (m <= 2) {
      y -= 1;
      m += 12;
    }
    var a = Math.floor(y / 100);
    var b = 2 - a + Math.floor(a / 4);
    return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + b - 1524.5;
  }

  function localTimings(city, date) {
    var p = cityParts(city, date);
    var rad = Math.PI / 180;
    var jd = julianDate(p.y, p.m, p.d) - city.lon / (15 * 24);
    var D = jd - 2451545.0;
    var g = (357.529 + 0.98560028 * D) % 360;
    var q = (280.459 + 0.98564736 * D) % 360;
    var L = (q + 1.915 * Math.sin(g * rad) + 0.02 * Math.sin(2 * g * rad)) * rad;
    var e = (23.439 - 0.00000036 * D) * rad;
    var decl = Math.asin(Math.sin(e) * Math.sin(L));
    var ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L)) / rad / 15;
    ra = ((ra % 24) + 24) % 24;
    var eqt = q / 15 - ra;
    if (eqt > 12) eqt -= 24;
    if (eqt < -12) eqt += 24;
    var dhuhr = 12 + city.tz - city.lon / 15 - eqt;
    var latRad = city.lat * rad;
    function hourAngle(altDeg) {
      var cosH = (Math.sin(altDeg * rad) - Math.sin(latRad) * Math.sin(decl)) /
        (Math.cos(latRad) * Math.cos(decl));
      cosH = Math.min(1, Math.max(-1, cosH));
      return Math.acos(cosH) / rad / 15;
    }
    var method = currentMethod();
    var fajr = dhuhr - hourAngle(-method.fajr);
    var isha = dhuhr + hourAngle(-method.isha);
    var sunrise = dhuhr - hourAngle(0.833);
    var maghrib = dhuhr + hourAngle(0.833);
    var declDeg = decl / rad;
    var asrAlt = Math.atan(1 / (1 + Math.tan(Math.abs(city.lat - declDeg) * rad))) / rad;
    var asr = dhuhr + hourAngle(asrAlt);
    var base = Date.UTC(p.y, p.m - 1, p.d);
    function toTs(hours) {
      return base + Math.round(hours * 60) * 60000 - city.tz * 3600000;
    }
    void sunrise;
    return {
      Fajr: toTs(fajr),
      Dhuhr: toTs(dhuhr),
      Asr: toTs(asr),
      Maghrib: toTs(maghrib),
      Isha: toTs(isha)
    };
  }

  function fetchAladhan(city, date) {
    var p = cityParts(city, date);
    var dd = pad2(p.d) + '-' + pad2(p.m) + '-' + p.y;
    var url = 'https://api.aladhan.com/v1/timings/' + dd +
      '?latitude=' + city.lat + '&longitude=' + city.lon + '&method=' + currentMethod().id;
    var controller = new AbortController();
    var timer = setTimeout(function () { controller.abort(); }, 8000);
    return fetch(url, { signal: controller.signal })
      .then(function (res) {
        if (!res.ok) throw new Error('bad status');
        return res.json();
      })
      .then(function (json) {
        var timings = json && json.data && json.data.timings;
        if (!timings) throw new Error('no timings');
        var out = {};
        for (var i = 0; i < PRAYERS.length; i++) {
          var raw = timings[PRAYERS[i].key];
          var match = raw && String(raw).match(/(\d{1,2}):(\d{2})/);
          if (!match) return null;
          out[PRAYERS[i].key] = cityTimestamp(city, p.y, p.m, p.d, Number(match[1]), Number(match[2]));
        }
        return out;
      })
      .catch(function () {
        return null;
      })
      .then(function (result) {
        clearTimeout(timer);
        return result;
      });
  }

  function readTimingCache(city, date) {
    var key = 'prayer.' + city.id + '.' + state.method + '.' + cityDayKey(city, date);
    var saved = storeGet(key, null);
    if (!saved || typeof saved !== 'object') return null;
    for (var i = 0; i < PRAYERS.length; i++) {
      if (typeof saved[PRAYERS[i].key] !== 'number') return null;
    }
    return saved;
  }

  function writeTimingCache(city, date, timings) {
    storeSet('prayer.' + city.id + '.' + state.method + '.' + cityDayKey(city, date), timings);
  }

  function loadSchedule() {
    var city = currentCity();
    var now = new Date();
    var days = [];
    for (var offset = -1; offset <= 2; offset++) {
      days.push(new Date(now.getTime() + offset * 86400000));
    }
    var all = [];
    var chain = Promise.resolve();
    days.forEach(function (day) {
      chain = chain.then(function () {
        var cached = readTimingCache(city, day);
        if (cached) {
          appendDay(all, cached);
          return null;
        }
        if (navigator.onLine === false) {
          appendDay(all, localTimings(city, day));
          return null;
        }
        return fetchAladhan(city, day).then(function (fetched) {
          if (fetched) {
            writeTimingCache(city, day, fetched);
            appendDay(all, fetched);
          } else {
            appendDay(all, localTimings(city, day));
          }
        });
      });
    });
    return chain.then(function () {
      all.sort(function (a, b) { return a.date - b.date; });
      state.schedule = all;
      scheduleNotifications();
      scheduleAdhan();
    });
  }

  function appendDay(list, timings) {
    for (var i = 0; i < PRAYERS.length; i++) {
      list.push({
        key: PRAYERS[i].key,
        name: PRAYERS[i].name,
        date: timings[PRAYERS[i].key]
      });
    }
  }

  // MARK: - Hadiths and duas

  function hadithSource(text) {
    if (text.indexOf('один из лучших ваших дней — это пятница') !== -1) {
      return 'Сунан Абу Дауда, 1047 · Сунан Ибн Маджи, 1085';
    }
    if (text.indexOf('чьими последними словами') !== -1) {
      return 'Сунан Абу Дауда, 3116 · передал Муаз ибн Джабаль';
    }
    return 'Сахих аль-Бухари';
  }

  function hadithCopyText(index, text) {
    var extra = state.extras[index];
    var parts = [];
    if (extra && extra.arabic) parts.push(extra.arabic);
    if (extra && extra.transcription) parts.push(extra.transcription);
    if (text) parts.push(text);
    parts.push(hadithSource(text || ''));
    return parts.join('\n\n');
  }

  function duaCopyText(dua) {
    if (!dua) return '';
    var parts = [];
    if (dua.arabic) parts.push(dua.arabic);
    if (dua.transcription) parts.push(dua.transcription);
    if (dua.translation) parts.push(dua.translation);
    if (dua.source) parts.push(dua.source);
    return parts.join('\n\n');
  }

  function quranAyahCopyText(chapter, surahNumber, meta, ayah) {
    var arabic = chapter && chapter.arabic ? chapter.arabic[ayah] : '';
    var translit = chapter && chapter.translit ? chapter.translit[ayah] : '';
    var translation = chapter && chapter.translation ? chapter.translation[ayah] : '';
    var parts = [];
    if (arabic) parts.push(arabic);
    if (translit) parts.push(translit);
    if (translation) parts.push(translation);
    parts.push('Сура ' + (meta && meta.name ? meta.name : surahNumber) + ' · аят ' + ayah);
    return parts.join('\n\n');
  }

  function dayOfYearMoscow() {
    var d = new Date(Date.now() + 3 * 3600000);
    var start = Date.UTC(d.getUTCFullYear(), 0, 0);
    return Math.floor((d.getTime() - start) / 86400000);
  }

  function hadithOfDay() {
    if (!state.hadiths.length) return '';
    return state.hadiths[dayOfYearMoscow() % state.hadiths.length];
  }

  function nameOfDay() {
    if (!state.names.length) return null;
    var now = new Date();
    var day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
    var index = ((day % state.names.length) + state.names.length) % state.names.length;
    return state.names[index];
  }

  function getHadithFavs() {
    var favs = storeGet('hadithFavs', []);
    return Array.isArray(favs) ? favs : [];
  }

  function toggleHadithFav(text) {
    var favs = getHadithFavs();
    var index = favs.indexOf(text);
    if (index === -1) favs.push(text);
    else favs.splice(index, 1);
    storeSet('hadithFavs', favs);
    return favs;
  }

  function getDuaFavs() {
    var favs = storeGet('duaFavs', []);
    return Array.isArray(favs) ? favs : [];
  }

  function toggleDuaFav(id) {
    var favs = getDuaFavs();
    var index = favs.indexOf(id);
    if (index === -1) favs.push(id);
    else favs.splice(index, 1);
    storeSet('duaFavs', favs);
    return favs;
  }

  function getNameFavs() {
    var favs = storeGet('nameFavs', []);
    if (!Array.isArray(favs)) return [];
    var out = [];
    for (var i = 0; i < favs.length; i++) {
      var n = Number(favs[i]);
      if (n >= 1 && n <= 99 && out.indexOf(n) === -1) out.push(n);
    }
    return out;
  }

  function toggleNameFav(n) {
    n = Number(n);
    var favs = getNameFavs();
    var index = favs.indexOf(n);
    if (index === -1) favs.push(n);
    else favs.splice(index, 1);
    storeSet('nameFavs', favs);
    return favs;
  }

  // MARK: - UI helpers

  function toast(message) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
    clearTimeout(toast.timer);
    toast.timer = setTimeout(function () { el.hidden = true; }, 1800);
  }

  function shareText(text) {
    if (navigator.share) {
      navigator.share({ text: text }).catch(function (error) {
        if (error && error.name === 'AbortError') return;
        copyText(text);
      });
      return;
    }
    copyText(text);
  }

  function copyText(text) {
    function fallback() {
      try {
        var area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.cssText = 'position:fixed;top:0;left:-9999px;opacity:0';
        document.body.appendChild(area);
        area.select();
        area.setSelectionRange(0, text.length);
        var ok = document.execCommand('copy');
        document.body.removeChild(area);
        toast(ok ? 'Скопировано' : 'Не удалось скопировать');
      } catch (e) {
        toast('Не удалось скопировать');
      }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        toast('Скопировано');
      }).catch(fallback);
      return;
    }
    fallback();
  }

  function copySilent(text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(function () {});
        return;
      }
    } catch (e) {}
    try {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.cssText = 'position:fixed;top:0;left:-9999px;opacity:0';
      document.body.appendChild(area);
      area.select();
      area.setSelectionRange(0, text.length);
      document.execCommand('copy');
      document.body.removeChild(area);
    } catch (e) {}
  }

  function qiblaBearing(city) {
    var rad = Math.PI / 180;
    var lat = state.geo && typeof state.geo.lat === 'number' ? state.geo.lat : city.lat;
    var lon = state.geo && typeof state.geo.lon === 'number' ? state.geo.lon : city.lon;
    var lat1 = lat * rad;
    var lat2 = KAABA.lat * rad;
    var dLon = (KAABA.lon - lon) * rad;
    var y = Math.sin(dLon) * Math.cos(lat2);
    var x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLon);
    return ((Math.atan2(y, x) / rad) + 360) % 360;
  }

  // MARK: - Mosques

  function mosqueKey(mosque) {
    return String(mosque.name || '') + '|' + String(mosque.address || '');
  }

  function customMosques(cityId) {
    var list = storeGet('customMosques_' + cityId, []);
    if (!Array.isArray(list)) return [];
    return list.filter(function (m) { return m && m.name; }).map(function (m) {
      return { name: String(m.name), address: String(m.address || ''), city: String(m.city || '') };
    });
  }

  function saveCustomMosques(cityId, list) {
    storeSet('customMosques_' + cityId, list);
  }

  function allMosques(city) {
    var result = [];
    var seen = {};
    function add(item) {
      if (!item || !item.name) return;
      var key = mosqueKey(item).toLowerCase();
      if (seen[key]) return;
      seen[key] = true;
      result.push({
        name: String(item.name),
        address: String(item.address || ''),
        city: String(item.city || '')
      });
    }
    var builtIn = MOSQUES_BY_CITY[city.id] || [];
    for (var i = 0; i < builtIn.length; i++) add(builtIn[i]);
    var sharedList = Array.isArray(state.mosquesShared) ? state.mosquesShared : [];
    for (var s = 0; s < sharedList.length; s++) add(sharedList[s]);
    var custom = customMosques(city.id);
    for (var c = 0; c < custom.length; c++) add(custom[c]);
    result.sort(function (a, b) {
      var ca = (a.city || city.name).toLowerCase();
      var cb = (b.city || city.name).toLowerCase();
      if (ca < cb) return -1;
      if (ca > cb) return 1;
      var na = a.name.toLowerCase();
      var nb = b.name.toLowerCase();
      if (na < nb) return -1;
      if (na > nb) return 1;
      return 0;
    });
    return result;
  }

  function selectedMosque(city, mosques) {
    if (!mosques.length) return null;
    var key = storeGet('mosque_' + city.id, '');
    if (key) {
      for (var i = 0; i < mosques.length; i++) {
        if (mosqueKey(mosques[i]) === key) return mosques[i];
      }
    }
    return mosques[0];
  }

  function refreshMosquesShared() {
    if (state.mosquesFetched || state.mosquesFetching) return Promise.resolve(false);
    state.mosquesFetching = true;
    function attempt(index) {
      if (index >= MOSQUE_API_URLS.length) return Promise.resolve(false);
      var controller = new AbortController();
      var timer = setTimeout(function () { controller.abort(); }, 7000);
      return fetch(MOSQUE_API_URLS[index], { signal: controller.signal })
        .then(function (res) {
          if (!res.ok) throw new Error('bad status');
          return res.json();
        })
        .then(function (json) {
          clearTimeout(timer);
          var list = json && Array.isArray(json.mosques) ? json.mosques : null;
          if (!list) throw new Error('no mosques');
          var clean = [];
          for (var i = 0; i < list.length; i++) {
            var item = list[i];
            if (!item || !item.name) continue;
            clean.push({
              name: String(item.name),
              address: String(item.address || ''),
              city: String(item.city || '')
            });
          }
          state.mosquesShared = clean;
          state.mosquesFetched = true;
          storeSet('mosquesShared', clean);
          return true;
        })
        .catch(function () {
          clearTimeout(timer);
          return attempt(index + 1);
        });
    }
    return attempt(0).then(function (result) {
      state.mosquesFetching = false;
      return result;
    });
  }

  function submitMosque(city, name, address) {
    if (String(city).length < 2 || String(name).length < 2) return;
    var payload = JSON.stringify({ city: city, name: name, address: address });
    function attempt(index) {
      if (index >= MOSQUE_API_URLS.length) return;
      fetch(MOSQUE_API_URLS[index], {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload
      }).then(function (res) {
        if (!res.ok) throw new Error('bad status');
      }).catch(function () {
        attempt(index + 1);
      });
    }
    attempt(0);
  }

  // MARK: - Audio

  var audioState = { el: null, urls: [], index: 0, activeKey: '' };

  function pad3(n) {
    return String(n).padStart(3, '0');
  }

  function quranAyahUrls(source) {
    var text = String(source || '');
    if (!/Коран|Аят/i.test(text)) return [];
    var match = text.match(/(\d{1,3})\s*:\s*(\d{1,3})(?:\s*[–\-—]\s*(\d{1,3}))?/);
    if (!match) return [];
    var surah = Number(match[1]);
    var first = Number(match[2]);
    var last = match[3] ? Number(match[3]) : first;
    if (surah < 1 || surah > 114 || first < 1 || first > 286) return [];
    var end = last >= first && last <= 286 ? last : first;
    end = Math.min(end, first + 10);
    var urls = [];
    for (var ayah = first; ayah <= end; ayah++) {
      urls.push('https://everyayah.com/data/Alafasy_128kbps/' + pad3(surah) + pad3(ayah) + '.mp3');
    }
    return urls;
  }

  function updateAudioButtons() {
    var buttons = document.querySelectorAll('[data-listen]');
    for (var i = 0; i < buttons.length; i++) {
      var active = buttons[i].getAttribute('data-listen') === audioState.activeKey;
      var label = buttons[i].querySelector('span');
      if (label) label.textContent = active ? 'Стоп' : 'Слушать';
      var icon = buttons[i].querySelector('svg');
      if (icon) icon.outerHTML = active ? ICONS.stop : ICONS.play;
      buttons[i].classList.toggle('active', active);
    }
  }

  function stopAudio() {
    if (audioState.el) {
      try {
        audioState.el.pause();
      } catch (e) {}
      audioState.el.onended = null;
      audioState.el.onerror = null;
      audioState.el = null;
    }
    audioState.activeKey = '';
    audioState.urls = [];
    audioState.index = 0;
    updateAudioButtons();
  }

  function playNextAudio() {
    var urls = audioState.urls;
    if (!audioState.activeKey || audioState.index >= urls.length) {
      stopAudio();
      return;
    }
    var audio = new Audio(urls[audioState.index]);
    audioState.el = audio;
    audio.onended = function () {
      if (audioState.el !== audio) return;
      audioState.index += 1;
      playNextAudio();
    };
    function failed() {
      if (audioState.el !== audio) return;
      stopAudio();
    }
    audio.onerror = failed;
    audio.play().catch(failed);
  }

  function playAudioQueue(key, urls) {
    stopAudio();
    audioState.activeKey = key;
    audioState.urls = urls;
    audioState.index = 0;
    updateAudioButtons();
    playNextAudio();
  }

  function duaHasAudio(dua) {
    if (!dua) return false;
    if (dua.audio) return true;
    return quranAyahUrls(dua.source).length > 0;
  }

  function hadithHasAudio(index) {
    var hadith = state.hadiths[index];
    if (!hadith) return false;
    var extra = state.extras[index];
    if (extra && extra.audio) return true;
    var source = (extra ? extra.note + ' ' : '') + hadithSource(hadith);
    return quranAyahUrls(source).length > 0;
  }

  function findDua(id) {
    for (var i = 0; i < state.duas.length; i++) {
      if (state.duas[i] && state.duas[i].id === id) return state.duas[i];
    }
    return null;
  }

  function listenButton(key) {
    return '<button type="button" class="btn small" data-listen="' + esc(key) + '">' + ICONS.play + '<span>Слушать</span></button>';
  }

  function bindListenButtons(container) {
    if (!container) return;
    var buttons = container.querySelectorAll('[data-listen]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function (event) {
        handleListenClick(event.currentTarget.getAttribute('data-listen'));
      });
    }
    updateAudioButtons();
  }

  function handleListenClick(key) {
    if (audioState.activeKey === key) {
      stopAudio();
      return;
    }
    stopNameQueue();
    stopAudio();
    if (key.indexOf('ayat:') === 0) {
      var featured = findQuranAyah(key);
      if (!featured) return;
      var ayatUrls = [];
      if (featured.localAudio) {
        ayatUrls.push(featured.localAudio);
      } else {
        ayatUrls.push('https://everyayah.com/data/Alafasy_128kbps/' +
          ('00' + featured.sura).slice(-3) + ('00' + featured.ayah).slice(-3) + '.mp3');
      }
      playAudioQueue(key, ayatUrls);
      return;
    }
    if (key.indexOf('dua:') === 0) {
      var dua = findDua(key.slice(4));
      if (!dua) return;
      var urls = dua.audio ? [dua.audio] : quranAyahUrls(dua.source);
      if (urls.length) playAudioQueue(key, urls);
      return;
    }
    if (key.indexOf('name:') === 0) {
      var nameItem = findName(Number(key.slice(5)));
      if (!nameItem || !nameItem.audio) return;
      playAudioQueue(key, [nameItem.audio]);
      return;
    }
    if (key.indexOf('hadith:') === 0) {
      var index = Number(key.slice(7));
      var hadith = state.hadiths[index];
      if (!hadith) return;
      var extra = state.extras[index];
      var urls = [];
      if (extra && extra.audio) {
        urls.push(extra.audio);
      } else {
        var source = (extra ? extra.note + ' ' : '') + hadithSource(hadith);
        urls = quranAyahUrls(source);
      }
      if (urls.length) playAudioQueue(key, urls);
    }
  }

  // MARK: - Story cards

  function loadLogoImage() {
    if (loadLogoImage.cache) return Promise.resolve(loadLogoImage.cache);
    return new Promise(function (resolve) {
      var img = new Image();
      img.onload = function () {
        loadLogoImage.cache = img;
        resolve(img);
      };
      img.onerror = function () { resolve(null); };
      img.src = 'assets/logo.png';
    });
  }

  function canvasRoundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function drawCardLogo(ctx, logo, cx, cy, r) {
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.32)';
    ctx.shadowBlur = Math.round(r * 0.4);
    ctx.shadowOffsetY = Math.round(r * 0.12);
    ctx.fillStyle = '#0b2b1e';
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    if (logo) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();
      ctx.drawImage(logo, cx - r, cy - r, r * 2, r * 2);
      ctx.restore();
    }
    ctx.strokeStyle = 'rgba(233,195,117,0.62)';
    ctx.lineWidth = r >= 80 ? 4 : 3;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(233,195,117,0.22)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy, r + Math.round(r * 0.14), 0, Math.PI * 2);
    ctx.stroke();
  }

  function wrapLines(ctx, text, maxWidth) {
    var words = String(text || '').split(/\s+/).filter(Boolean);
    var lines = [];
    var line = '';
    for (var i = 0; i < words.length; i++) {
      var test = line ? line + ' ' + words[i] : words[i];
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = words[i];
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
    return lines;
  }

  function createStoryCanvas(kind, item) {
    return loadLogoImage().then(function (logo) {
      var canvas = document.createElement('canvas');
      canvas.width = 1080;
      canvas.height = 1920;
      var ctx = canvas.getContext('2d');
      var gradient = ctx.createLinearGradient(0, 0, 0, 1920);
      gradient.addColorStop(0, '#184a36');
      gradient.addColorStop(1, '#051510');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 1080, 1920);

      // Лёгкий шум поверх градиента — иначе на видео градиент идёт полосками
      try {
        var noiseCanvas = document.createElement('canvas');
        noiseCanvas.width = 540;
        noiseCanvas.height = 960;
        var noiseCtx = noiseCanvas.getContext('2d');
        var noiseData = noiseCtx.createImageData(540, 960);
        var nd = noiseData.data;
        for (var ni = 0; ni < nd.length; ni += 4) {
          var nv = 128 + Math.floor(Math.random() * 97) - 48;
          nd[ni] = nv;
          nd[ni + 1] = nv;
          nd[ni + 2] = nv;
          nd[ni + 3] = 14;
        }
        noiseCtx.putImageData(noiseData, 0, 0);
        ctx.drawImage(noiseCanvas, 0, 0, 1080, 1920);
      } catch (e) {}

      ctx.strokeStyle = 'rgba(233,195,117,0.35)';
      ctx.lineWidth = 3;
      canvasRoundRect(ctx, 46, 46, 988, 1828, 44);
      ctx.stroke();

      drawCardLogo(ctx, logo, 540, 242, 104);

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(233,195,117,0.85)';
      ctx.font = '600 24px -apple-system, "SF Pro Text", Arial, sans-serif';
      ctx.fillText('МУСУЛЬМАНСКИЙ ПОМОЩНИК', 540, 406);

      var sans = '-apple-system, "SF Pro Text", Arial, sans-serif';
      var arabicFont = '"Geeza Pro", "Noto Naskh Arabic", serif';
      var maxWidth = 860;
      var top = 460;
      var bottom = 1714;

      function buildBlocks(scale) {
        var list = [];
        if (kind === 'name') {
          list.push({ text: 'ИМЯ АЛЛАХА · № ' + item.n, font: '700 ' + Math.round(30 * scale) + 'px ' + sans, color: '#e9c375', lineHeight: Math.round(42 * scale), gap: 0, rtl: false });
          if (item.arabic) list.push({ text: item.arabic, font: '600 ' + Math.round(96 * scale) + 'px ' + arabicFont, color: '#ffffff', lineHeight: Math.round(152 * scale), gap: Math.round(28 * scale), rtl: true });
          if (item.name) list.push({ text: item.name, font: '700 ' + Math.round(54 * scale) + 'px ' + sans, color: '#e9c375', lineHeight: Math.round(70 * scale), gap: Math.round(20 * scale) });
          if (item.meaning) list.push({ text: item.meaning, font: '500 ' + Math.round(42 * scale) + 'px ' + sans, color: '#f4f1ea', lineHeight: Math.round(60 * scale), gap: Math.round(18 * scale) });
        } else if (kind === 'dua') {
          if (item.arabic) list.push({ text: item.arabic, font: '600 ' + Math.round(50 * scale) + 'px ' + arabicFont, color: '#ffffff', lineHeight: Math.round(84 * scale), gap: 0, rtl: true });
          if (item.transcription) list.push({ text: item.transcription, font: 'italic 500 ' + Math.round(30 * scale) + 'px ' + sans, color: '#e9c375', lineHeight: Math.round(44 * scale), gap: Math.round(22 * scale) });
          if (item.translation) list.push({ text: item.translation, font: '500 ' + Math.round(38 * scale) + 'px ' + sans, color: '#f4f1ea', lineHeight: Math.round(56 * scale), gap: Math.round(22 * scale) });
          if (item.source) list.push({ text: item.source, font: '600 ' + Math.round(28 * scale) + 'px ' + sans, color: '#e9c375', lineHeight: Math.round(40 * scale), gap: Math.round(30 * scale) });
        } else if (kind === 'schedule') {
          var sp = cityParts(item.city, new Date(item.now));
          list.push({ text: 'РАСПИСАНИЕ НАМАЗА', font: '700 ' + Math.round(30 * scale) + 'px ' + sans, color: '#e9c375', lineHeight: Math.round(42 * scale), gap: 0, rtl: false });
          list.push({ text: item.city.name, font: '700 ' + Math.round(64 * scale) + 'px ' + sans, color: '#ffffff', lineHeight: Math.round(84 * scale), gap: Math.round(12 * scale), rtl: false });
          list.push({ text: sp.d + ' ' + MONTHS_RU[sp.m - 1] + ' ' + sp.y, font: '500 ' + Math.round(32 * scale) + 'px ' + sans, color: '#e9c375', lineHeight: Math.round(46 * scale), gap: Math.round(34 * scale), rtl: false });
          for (var si = 0; si < item.items.length; si++) {
            var row = item.items[si];
            var isNext = row.date > item.now && (si === 0 || item.items[si - 1].date <= item.now);
            list.push({
              text: row.name + '  —  ' + cityClock(item.city, row.date),
              font: (isNext ? '700 ' : '600 ') + Math.round(52 * scale) + 'px ' + sans,
              color: isNext ? '#e9c375' : '#f4f1ea',
              lineHeight: Math.round(88 * scale),
              gap: si === 0 ? Math.round(42 * scale) : Math.round(8 * scale),
              rtl: false
            });
          }
        } else if (kind === 'month') {
          var month = monthData(item.city, item.year, item.month);
          list.push({ text: 'РАСПИСАНИЕ НА МЕСЯЦ', font: '700 ' + Math.round(30 * scale) + 'px ' + sans, color: '#e9c375', lineHeight: Math.round(42 * scale), gap: 0, rtl: false });
          list.push({ text: item.city.name, font: '700 ' + Math.round(52 * scale) + 'px ' + sans, color: '#ffffff', lineHeight: Math.round(68 * scale), gap: Math.round(10 * scale), rtl: false });
          list.push({ text: month.title, font: '500 ' + Math.round(30 * scale) + 'px ' + sans, color: '#e9c375', lineHeight: Math.round(42 * scale), gap: Math.round(10 * scale), rtl: false });
          var widths = [4, 7, 7, 6, 8, 5];
          var tableFont = '600 ' + Math.round(30 * scale) + 'px Menlo, "SF Mono", "Courier New", monospace';
          var headLine = centerPad('День', widths[0]);
          for (var hi = 0; hi < PRAYERS.length; hi++) {
            headLine += centerPad(PRAYERS[hi].name, widths[hi + 1]);
          }
          list.push({ text: headLine, font: tableFont, color: '#e9c375', lineHeight: Math.round(44 * scale), gap: Math.round(18 * scale), rtl: false });
          list.push({ text: new Array(38).join('─'), font: '400 ' + Math.round(22 * scale) + 'px Menlo, "SF Mono", "Courier New", monospace', color: 'rgba(233,195,117,0.5)', lineHeight: Math.round(24 * scale), gap: Math.round(2 * scale), rtl: false });
          for (var mi = 0; mi < month.days.length; mi++) {
            var md = month.days[mi];
            var line = centerPad((md.day < 10 ? '0' : '') + md.day, widths[0]);
            for (var ti = 0; ti < md.times.length; ti++) {
              line += centerPad(md.times[ti], widths[ti + 1]);
            }
            list.push({
              text: line,
              font: tableFont,
              color: '#f4f1ea',
              lineHeight: Math.round(44 * scale),
              gap: 0,
              rtl: false
            });
          }
        } else {
          var extra = state.extras[item.index];
          if (extra) {
            if (extra.arabic) list.push({ text: extra.arabic, font: '600 ' + Math.round(46 * scale) + 'px ' + arabicFont, color: '#ffffff', lineHeight: Math.round(78 * scale), gap: 0, rtl: true });
            if (extra.transcription) list.push({ text: extra.transcription, font: 'italic 500 ' + Math.round(28 * scale) + 'px ' + sans, color: '#e9c375', lineHeight: Math.round(42 * scale), gap: Math.round(18 * scale) });
            list.push({ text: item.text, font: '500 ' + Math.round(40 * scale) + 'px ' + sans, color: '#f4f1ea', lineHeight: Math.round(60 * scale), gap: Math.round(22 * scale) });
          } else {
            list.push({ text: item.text, font: '500 ' + Math.round(42 * scale) + 'px ' + sans, color: '#f4f1ea', lineHeight: Math.round(64 * scale), gap: 0 });
          }
          list.push({ text: hadithSource(item.text), font: '600 ' + Math.round(28 * scale) + 'px ' + sans, color: '#e9c375', lineHeight: Math.round(40 * scale), gap: Math.round(30 * scale) });
        }
        return list;
      }

      function prepare(scale) {
        var blocks = buildBlocks(scale);
        var prepared = [];
        var totalHeight = 0;
        for (var b = 0; b < blocks.length; b++) {
          var block = blocks[b];
          ctx.font = block.font;
          var lines = wrapLines(ctx, block.text, maxWidth);
          prepared.push({ block: block, lines: lines });
          totalHeight += block.gap + lines.length * block.lineHeight;
        }
        return { prepared: prepared, totalHeight: totalHeight };
      }

      var scale = 1;
      var layout = prepare(scale);
      var available = bottom - top;
      while (layout.totalHeight > available && scale > 0.12) {
        scale = Math.max(0.12, scale - 0.04);
        layout = prepare(scale);
      }
      var prepared = layout.prepared;
      var totalHeight = layout.totalHeight;
      var isLong = scale < 0.999 || totalHeight > available * 0.82;
      var startY = top + Math.max(0, (bottom - top - totalHeight) / 2);
      var y = startY;
      for (var p = 0; p < prepared.length; p++) {
        var entry = prepared[p];
        var blk = entry.block;
        if (p > 0) y += blk.gap;
        ctx.font = blk.font;
        ctx.fillStyle = blk.color;
        ctx.direction = blk.rtl ? 'rtl' : 'ltr';
        for (var l = 0; l < entry.lines.length; l++) {
          ctx.fillText(entry.lines[l], 540, y + blk.lineHeight / 2);
          y += blk.lineHeight;
        }
        ctx.direction = 'ltr';
      }

      ctx.fillStyle = 'rgba(233,195,117,0.9)';
      ctx.font = '700 30px -apple-system, "SF Pro Text", Arial, sans-serif';
      ctx.fillText('@yahya.namaz.app', 540, 1782);
      if (!isLong) {
        ctx.fillStyle = 'rgba(244,241,234,0.55)';
        ctx.font = '500 22px -apple-system, "SF Pro Text", Arial, sans-serif';
        ctx.fillText('Яхья · намаз, кибла, дуа', 540, 1822);
      }
      return canvas;
    });
  }

  function saveStory(canvas) {
    try {
      var link = document.createElement('a');
      link.download = 'yahya-story.png';
      link.href = canvas.toDataURL('image/png');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      toast('Картинка готова — сохраните или выложите в сторис');
    } catch (e) {
      toast('Не удалось сохранить картинку');
    }
  }

  var INSTAGRAM_URL = 'https://instagram.com/yahya.namaz.app';
  var SHARE_CAPTION = 'Яхья — мусульманский помощник: намаз, кибла, хадисы, дуа и тасбих\n@yahya.namaz.app';

  function videoShareCaption(item) {
    var parts = [];
    if (item && item.translation) parts.push(item.translation);
    if (item && item.transcription) parts.push(item.transcription);
    parts.push('Яхья — мусульманский помощник: намаз, кибла, хадисы, дуа и тасбих');
    parts.push('@yahya.namaz.app');
    return parts.join('\n\n');
  }

  function storyAudioUrl(item) {
    if (!item) return '';
    if (item.audio) return item.audio;
    if (item.localAudio) return item.localAudio;
    if (item.sura && item.ayah) {
      return 'https://everyayah.com/data/Alafasy_128kbps/' + pad3(item.sura) + pad3(item.ayah) + '.mp3';
    }
    var urls = quranAyahUrls(item.source);
    return urls.length ? urls[0] : '';
  }

  function sendStory(canvas, blob) {
    var file = null;
    if (blob && typeof File !== 'undefined') {
      try {
        file = new File([blob], 'yahya-story.png', { type: 'image/png' });
      } catch (e) {
        file = null;
      }
    }
    if (file && navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
      navigator.share({ files: [file], text: SHARE_CAPTION }).catch(function (error) {
        if (error && error.name === 'AbortError') return;
        saveStory(canvas);
      });
      return;
    }
    saveStory(canvas);
  }

  function shareStoryPhoto(kind, item) {
    createStoryCanvas(kind, item).then(function (canvas) {
      if (!canvas) {
        toast('Не удалось создать картинку');
        return;
      }
      if (canvas.toBlob) {
        canvas.toBlob(function (blob) {
          sendStory(canvas, blob);
        }, 'image/png');
      } else {
        sendStory(canvas, null);
      }
    });
  }

  function saveVideo(blob, fileName) {
    try {
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.download = fileName || 'yahya-dua.mp4';
      link.href = url;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
      toast('Видео готово — сохраните или отправьте в сторис');
    } catch (e) {
      toast('Не удалось сохранить видео');
    }
  }

  function sendStoryVideo(blob, caption) {
    openVideoPreview(blob, caption);
  }

  function closeVideoPreview() {
    var overlay = document.getElementById('videoPreview');
    if (!overlay) return;
    var videoEl = document.getElementById('videoPreviewEl');
    if (videoEl && videoEl.src) {
      try { URL.revokeObjectURL(videoEl.src); } catch (e) {}
    }
    if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
  }

  function openVideoPreview(blob, caption, fileName) {
    closeVideoPreview();
    var shareCaption = caption || SHARE_CAPTION;
    var videoFileName = fileName || 'yahya-dua.mp4';
    var url = URL.createObjectURL(blob);
    var overlay = document.createElement('div');
    overlay.className = 'progress-backdrop';
    overlay.id = 'videoPreview';
    overlay.innerHTML =
      '<div class="progress-card video-preview-card">' +
        '<video id="videoPreviewEl" class="video-preview-el" controls playsinline preload="metadata"></video>' +
        '<div class="progress-sub">Видео готово. Описание для Reels скопируется при нажатии «Поделиться» — вставьте его в поле описания.</div>' +
        '<div class="video-caption" id="videoCaptionText"></div>' +
        '<button type="button" class="btn gold" id="videoShareBtn">Поделиться</button>' +
        '<button type="button" class="btn" id="videoCopyBtn">Скопировать описание</button>' +
        '<button type="button" class="btn" id="videoSaveBtn">Сохранить</button>' +
        '<button type="button" class="btn" id="videoCloseBtn">Закрыть</button>' +
      '</div>';
    document.body.appendChild(overlay);
    var videoEl = document.getElementById('videoPreviewEl');
    if (videoEl) videoEl.src = url;
    var captionEl = document.getElementById('videoCaptionText');
    if (captionEl) captionEl.textContent = shareCaption;
    var copyBtn = document.getElementById('videoCopyBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        copySilent(shareCaption);
        toast('Описание скопировано — вставьте в Reels');
      });
    }
    var shareBtn = document.getElementById('videoShareBtn');
    if (shareBtn) {
      shareBtn.addEventListener('click', function () {
        copySilent(shareCaption);
        var file = null;
        if (typeof File !== 'undefined') {
          try {
            file = new File([blob], videoFileName, { type: blob.type || 'video/mp4' });
          } catch (e) {
            file = null;
          }
        }
        if (file && navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file], text: shareCaption }).then(function () {
            closeVideoPreview();
          }).catch(function (error) {
            if (error && error.name === 'AbortError') return;
            saveVideo(blob, videoFileName);
          });
          return;
        }
        saveVideo(blob, videoFileName);
      });
    }
    var saveBtn = document.getElementById('videoSaveBtn');
    if (saveBtn) saveBtn.addEventListener('click', function () { saveVideo(blob, videoFileName); });
    var closeBtn = document.getElementById('videoCloseBtn');
    if (closeBtn) closeBtn.addEventListener('click', closeVideoPreview);
    overlay.addEventListener('click', function (event) {
      if (event.target === overlay) closeVideoPreview();
    });
  }

  function showVideoProgress(text, subtitle, onCancel) {
    hideVideoProgress();
    var overlay = document.createElement('div');
    overlay.className = 'progress-backdrop';
    overlay.id = 'videoProgress';
    overlay.innerHTML =
      '<div class="progress-card">' +
        '<div class="progress-spinner"></div>' +
        '<div class="progress-text" id="videoProgressText"></div>' +
        '<div class="progress-sub">' + esc(subtitle || 'Так видео будет с озвучкой и логотипом') + '</div>' +
        (onCancel ? '<button type="button" class="btn small" id="videoProgressCancel">Отмена</button>' : '') +
      '</div>';
    document.body.appendChild(overlay);
    setVideoProgressText(text || 'Создаём видео с озвучкой…');
    if (onCancel) {
      var cancelBtn = document.getElementById('videoProgressCancel');
      if (cancelBtn) {
        cancelBtn.addEventListener('click', function () {
          cancelBtn.disabled = true;
          onCancel();
        });
      }
    }
  }

  function setVideoProgressText(text) {
    var el = document.getElementById('videoProgressText');
    if (el) el.textContent = text;
  }

  function hideVideoProgress() {
    var el = document.getElementById('videoProgress');
    if (el && el.parentNode) el.parentNode.removeChild(el);
  }

  function supportsWebCodecsVideo() {
    return typeof VideoEncoder !== 'undefined'
      && typeof AudioEncoder !== 'undefined'
      && typeof VideoFrame !== 'undefined'
      && typeof AudioData !== 'undefined'
      && typeof window.Mp4Muxer !== 'undefined'
      && !!window.Mp4Muxer.Muxer
      && !!window.Mp4Muxer.ArrayBufferTarget;
  }

  function audioDescriptionBytes(description) {
    if (!description) return null;
    var bytes;
    try {
      bytes = description instanceof Uint8Array ? description : new Uint8Array(description);
    } catch (e) {
      return null;
    }
    if (bytes.length === 2) return bytes;
    for (var i = 0; i < bytes.length - 5; i++) {
      if (bytes[i] === 0x05 && bytes[i + 1] === 0x80 && bytes[i + 2] === 0x80 && bytes[i + 3] === 0x80) {
        var len = bytes[i + 4];
        if (len > 0 && i + 5 + len <= bytes.length) {
          return bytes.slice(i + 5, i + 5 + len);
        }
      }
    }
    return null;
  }

  function encodeStoryVideo(canvas, audioBuffer) {
    return new Promise(function (resolve, reject) {
      if (!supportsWebCodecsVideo()) {
        reject(new Error('no-webcodecs'));
        return;
      }
      var width = canvas.width;
      var height = canvas.height;
      var fps = 10;
      var duration = Math.max(1, Math.min(audioBuffer.duration, 45));
      var frameCount = Math.max(1, Math.ceil(duration * fps));
      var sampleRate = audioBuffer.sampleRate;
      var target = new window.Mp4Muxer.ArrayBufferTarget();
      var muxer = new window.Mp4Muxer.Muxer({
        target: target,
        video: { codec: 'avc', width: width, height: height },
        audio: { codec: 'aac', numberOfChannels: 1, sampleRate: sampleRate },
        fastStart: 'in-memory'
      });
      var failure = null;
      var videoEncoder = new VideoEncoder({
        output: function (chunk, meta) {
          try { muxer.addVideoChunk(chunk, meta); } catch (e) { failure = e; }
        },
        error: function (e) { failure = e; }
      });
      var audioEncoder = new AudioEncoder({
        output: function (chunk, meta) {
          try {
            var outMeta;
            if (meta && meta.decoderConfig) {
              outMeta = {};
              for (var mk in meta) outMeta[mk] = meta[mk];
              var asc = audioDescriptionBytes(meta.decoderConfig.description);
              if (asc) {
                var cfg = {};
                for (var ck in meta.decoderConfig) cfg[ck] = meta.decoderConfig[ck];
                cfg.description = asc;
                outMeta.decoderConfig = cfg;
              } else {
                delete outMeta.decoderConfig;
              }
            }
            muxer.addAudioChunk(chunk, outMeta);
          } catch (e) { failure = e; }
        },
        error: function (e) { failure = e; }
      });
      try {
        videoEncoder.configure({
          codec: 'avc1.640028',
          width: width,
          height: height,
          bitrate: 12000000,
          framerate: fps,
          latencyMode: 'quality',
          avc: { format: 'avc' }
        });
        audioEncoder.configure({
          codec: 'mp4a.40.2',
          sampleRate: sampleRate,
          numberOfChannels: 1,
          bitrate: 128000
        });
      } catch (e) {
        reject(e);
        return;
      }
      var pcm = audioBuffer.getChannelData(0);
      var totalSamples = Math.min(pcm.length, Math.round(duration * sampleRate));
      var chunkSize = 24000;
      (async function () {
        try {
          for (var offset = 0; offset < totalSamples; offset += chunkSize) {
            if (failure) throw failure;
            var size = Math.min(chunkSize, totalSamples - offset);
            var data = new Float32Array(size);
            data.set(pcm.subarray(offset, offset + size));
            var audioData = new AudioData({
              format: 'f32-planar',
              sampleRate: sampleRate,
              numberOfFrames: size,
              numberOfChannels: 1,
              timestamp: Math.round(offset * 1000000 / sampleRate),
              data: data
            });
            audioEncoder.encode(audioData);
            audioData.close();
          }
          var keyEvery = fps * 2;
          for (var i = 0; i < frameCount; i++) {
            if (failure) throw failure;
            var frame = new VideoFrame(canvas, {
              timestamp: Math.round(i * 1000000 / fps),
              duration: Math.round(1000000 / fps)
            });
            videoEncoder.encode(frame, { keyFrame: i === 0 || i % keyEvery === 0 });
            frame.close();
            if (videoEncoder.encodeQueueSize > 6) {
              await new Promise(function (r) { setTimeout(r, 10); });
            }
          }
          await videoEncoder.flush();
          await audioEncoder.flush();
          if (failure) throw failure;
          muxer.finalize();
          resolve(new Blob([target.buffer], { type: 'video/mp4' }));
        } catch (e) {
          try { videoEncoder.close(); } catch (e2) {}
          try { audioEncoder.close(); } catch (e2) {}
          reject(e);
        }
      })();
    });
  }

  function recordStoryVideo(canvas, audioUrl, audioCtx, onProgress) {
    return new Promise(function (resolve, reject) {
      if (!audioUrl) {
        reject(new Error('unsupported'));
        return;
      }
      if (!supportsWebCodecsVideo() && (!canvas.captureStream || typeof MediaRecorder === 'undefined')) {
        reject(new Error('unsupported'));
        return;
      }
      var AC = window.AudioContext || window.webkitAudioContext;
      var ctx = audioCtx || new AC();
      if (ctx.state === 'suspended') ctx.resume();
      fetch(audioUrl).then(function (response) {
        if (!response.ok) throw new Error('audio');
        return response.arrayBuffer();
      }).then(function (buffer) {
        return new Promise(function (res, rej) {
          ctx.decodeAudioData(buffer, res, rej);
        });
      }).then(function (audioBuffer) {
        var duration = Math.max(1, Math.min(audioBuffer.duration, 45));
        if (onProgress) onProgress(duration);
        if (supportsWebCodecsVideo()) {
          encodeStoryVideo(canvas, audioBuffer).then(function (blob) {
            try { ctx.close(); } catch (e) {}
            resolve(blob);
          }).catch(function () {
            startRecording(audioBuffer, duration);
          });
          return;
        }
        startRecording(audioBuffer, duration);

        function startRecording(buffer, seconds) {
          if (!canvas.captureStream || typeof MediaRecorder === 'undefined') {
            reject(new Error('unsupported'));
            return;
          }
          var stream = canvas.captureStream(30);
          var destination = ctx.createMediaStreamDestination();
          var source = ctx.createBufferSource();
          source.buffer = buffer;
          source.connect(destination);
          var audioTracks = destination.stream.getAudioTracks();
          for (var a = 0; a < audioTracks.length; a++) stream.addTrack(audioTracks[a]);
          var types = [
            'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
            'video/mp4',
            'video/webm;codecs=vp9,opus',
            'video/webm;codecs=vp8,opus',
            'video/webm'
          ];
          var mime = '';
          for (var i = 0; i < types.length; i++) {
            try {
              if (MediaRecorder.isTypeSupported(types[i])) { mime = types[i]; break; }
            } catch (e) {}
          }
          if (!mime) { reject(new Error('mime')); return; }
          var recorder = new MediaRecorder(stream, {
            mimeType: mime,
            videoBitsPerSecond: 8000000,
            audioBitsPerSecond: 128000
          });
          var chunks = [];
          var timer = null;
          var refresh = null;
          var finish = function (error) {
            if (timer) clearTimeout(timer);
            if (refresh) clearInterval(refresh);
            try { source.stop(); } catch (e) {}
            var tracks = stream.getTracks();
            for (var t = 0; t < tracks.length; t++) { try { tracks[t].stop(); } catch (e) {} }
            try { ctx.close(); } catch (e) {}
            if (error) { reject(error); return; }
            resolve(new Blob(chunks, { type: mime.split(';')[0] || 'video/mp4' }));
          };
          recorder.ondataavailable = function (event) {
            if (event.data && event.data.size) chunks.push(event.data);
          };
          recorder.onerror = function () { finish(new Error('record')); };
          recorder.onstop = function () { finish(null); };
          refresh = setInterval(function () {
            var c = canvas.getContext('2d');
            c.fillStyle = 'rgba(233,195,117,0.9)';
            c.font = '700 30px -apple-system, "SF Pro Text", Arial, sans-serif';
            c.textAlign = 'center';
            c.textBaseline = 'middle';
            c.fillText('@yahya.namaz.app', 540, 1782);
          }, 100);
          recorder.start(250);
          source.start();
          timer = setTimeout(function () {
            try {
              if (recorder.state !== 'inactive') recorder.stop();
            } catch (e) {
              finish(e);
            }
          }, Math.round(seconds * 1000) + 250);
        }
      }).catch(function (error) { reject(error); });
    });
  }

  function shareStoryVideo(item) {
    var audioUrl = storyAudioUrl(item);
    if (!audioUrl) {
      toast('У этого дуа нет озвучки — поделимся фото');
      shareStoryPhoto('dua', item);
      return;
    }
    var audioCtx = null;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
    } catch (e) {
      audioCtx = null;
    }
    showVideoProgress('Создаём видео с озвучкой…');
    var safety = setTimeout(function () {
      hideVideoProgress();
      toast('Видео не получилось — попробуйте ещё раз');
    }, 60000);
    createStoryCanvas('dua', item).then(function (canvas) {
      if (!canvas) {
        clearTimeout(safety);
        hideVideoProgress();
        toast('Не удалось создать картинку');
        return;
      }
      var countdown = null;
      return recordStoryVideo(canvas, audioUrl, audioCtx, function (duration) {
        var left = Math.ceil(duration);
        setVideoProgressText('Создаём видео с озвучкой… ' + left + ' с');
        countdown = setInterval(function () {
          left -= 1;
          if (left > 0) {
            setVideoProgressText('Создаём видео с озвучкой… ' + left + ' с');
          } else {
            setVideoProgressText('Почти готово…');
            if (countdown) {
              clearInterval(countdown);
              countdown = null;
            }
          }
        }, 1000);
      }).then(function (blob) {
        if (countdown) clearInterval(countdown);
        clearTimeout(safety);
        hideVideoProgress();
        sendStoryVideo(blob, videoShareCaption(item));
      }, function (error) {
        if (countdown) clearInterval(countdown);
        clearTimeout(safety);
        hideVideoProgress();
        throw error;
      });
    }).catch(function () {
      clearTimeout(safety);
      hideVideoProgress();
      toast('Видео не получилось — поделимся фото');
      shareStoryPhoto('dua', item);
    });
  }

  function closeShareSheet() {
    var sheet = document.getElementById('shareSheet');
    if (sheet && sheet.parentNode) sheet.parentNode.removeChild(sheet);
  }

  function openShareSheet(kind, item) {
    closeShareSheet();
    var audioUrl = kind === 'dua' ? storyAudioUrl(item) : '';
    var isQuran = /^Коран/i.test(String(item.source || ''));
    var title = kind === 'hadith' ? 'Поделиться хадисом' : (kind === 'name' ? 'Поделиться именем' : (isQuran ? 'Поделиться аятом' : 'Поделиться дуа'));
    var backdrop = document.createElement('div');
    backdrop.className = 'sheet-backdrop';
    backdrop.id = 'shareSheet';
    backdrop.innerHTML =
      '<div class="sheet" role="dialog" aria-modal="true" aria-label="' + title + '">' +
        '<div class="sheet-head"><h2>' + title + '</h2>' +
          '<button type="button" class="icon-btn" id="closeShareSheet" aria-label="Закрыть">✕</button>' +
        '</div>' +
        '<div class="sheet-body">' +
          '<p class="hint">Логотип Яхья будет на карточке.</p>' +
          '<button type="button" class="btn gold" id="shareCommunityBtn">В сообщество</button>' +
          '<button type="button" class="btn" id="sharePhotoBtn">Фото с логотипом</button>' +
          (audioUrl ? '<button type="button" class="btn" id="shareVideoBtn">Видео с озвучкой</button>' : '') +
          '<button type="button" class="btn" id="shareCancelBtn">Отмена</button>' +
          '<p class="hint">В сообществе откроется новая запись с готовой карточкой — останется проверить текст и нажать «Опубликовать».</p>' +
        '</div>' +
      '</div>';
    document.body.appendChild(backdrop);
    backdrop.addEventListener('click', function (event) {
      if (event.target === backdrop) closeShareSheet();
    });
    var closeBtn = document.getElementById('closeShareSheet');
    if (closeBtn) closeBtn.addEventListener('click', closeShareSheet);
    var communityBtn = document.getElementById('shareCommunityBtn');
    if (communityBtn) {
      communityBtn.addEventListener('click', function () {
        closeShareSheet();
        shareToCommunity(kind, item);
      });
    }
    var photoBtn = document.getElementById('sharePhotoBtn');
    if (photoBtn) {
      photoBtn.addEventListener('click', function () {
        closeShareSheet();
        shareStoryPhoto(kind, item);
      });
    }
    var videoBtn = document.getElementById('shareVideoBtn');
    if (videoBtn) {
      videoBtn.addEventListener('click', function () {
        closeShareSheet();
        shareStoryVideo(item);
      });
    }
    var cancelBtn = document.getElementById('shareCancelBtn');
    if (cancelBtn) cancelBtn.addEventListener('click', closeShareSheet);
  }

  function shareStory(kind, item) {
    if (kind === 'dua' || kind === 'hadith' || kind === 'name') {
      openShareSheet(kind, item);
      return;
    }
    shareStoryPhoto(kind, item);
  }

  // MARK: - Публикация в сообщество

  var SHARE_FALLBACK_KEY = 'yahyaCommunityShare';

  function communityShareText(kind, item) {
    if (kind === 'hadith') {
      return String(item.text || '') + '\n\n' + hadithSource(item.text);
    }
    if (kind === 'name') {
      var nameParts = ['Имя Аллаха № ' + item.n];
      if (item.name) nameParts.push(item.name);
      if (item.meaning) nameParts.push(item.meaning);
      return nameParts.join('\n\n');
    }
    var parts = [];
    if (item.translation) parts.push(item.translation);
    if (item.transcription) parts.push(item.transcription);
    if (item.source) parts.push(item.source);
    return parts.join('\n\n');
  }

  function createCommunityCanvas(kind, item) {
    return loadLogoImage().then(function (logo) {
      var size = 1080;
      var canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      var ctx = canvas.getContext('2d');
      var gradient = ctx.createLinearGradient(0, 0, 0, size);
      gradient.addColorStop(0, '#184a36');
      gradient.addColorStop(1, '#051510');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, size, size);

      ctx.strokeStyle = 'rgba(233,195,117,0.35)';
      ctx.lineWidth = 3;
      canvasRoundRect(ctx, 30, 30, size - 60, size - 60, 40);
      ctx.stroke();

      drawCardLogo(ctx, logo, 540, 150, 64);

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(233,195,117,0.85)';
      ctx.font = '600 22px -apple-system, "SF Pro Text", Arial, sans-serif';
      var eyebrow = kind === 'hadith' ? 'ХАДИС' : (kind === 'name' ? 'ИМЯ АЛЛАХА' : (/^Коран/i.test(String(item.source || '')) ? 'АЯТ ИЗ КОРАНА' : 'ДУА'));
      ctx.fillText(eyebrow, 540, 256);

      var sans = '-apple-system, "SF Pro Text", Arial, sans-serif';
      var arabicFont = '"Geeza Pro", "Noto Naskh Arabic", serif';
      var maxWidth = 880;
      var top = 306;
      var bottom = 922;

      function buildBlocks(scale) {
        var list = [];
        if (kind === 'hadith') {
          var extra = state.extras[item.index];
          if (extra) {
            if (extra.arabic) list.push({ text: extra.arabic, font: '600 ' + Math.round(44 * scale) + 'px ' + arabicFont, color: '#ffffff', lineHeight: Math.round(74 * scale), gap: 0, rtl: true });
            if (extra.transcription) list.push({ text: extra.transcription, font: 'italic 500 ' + Math.round(26 * scale) + 'px ' + sans, color: '#e9c375', lineHeight: Math.round(40 * scale), gap: Math.round(16 * scale) });
            list.push({ text: item.text, font: '500 ' + Math.round(37 * scale) + 'px ' + sans, color: '#f4f1ea', lineHeight: Math.round(55 * scale), gap: Math.round(20 * scale) });
          } else {
            list.push({ text: item.text, font: '500 ' + Math.round(40 * scale) + 'px ' + sans, color: '#f4f1ea', lineHeight: Math.round(60 * scale), gap: 0 });
          }
          list.push({ text: hadithSource(item.text), font: '600 ' + Math.round(26 * scale) + 'px ' + sans, color: '#e9c375', lineHeight: Math.round(38 * scale), gap: Math.round(26 * scale) });
        } else if (kind === 'name') {
          list.push({ text: '№ ' + item.n, font: '700 ' + Math.round(28 * scale) + 'px ' + sans, color: '#e9c375', lineHeight: Math.round(38 * scale), gap: 0 });
          if (item.arabic) list.push({ text: item.arabic, font: '600 ' + Math.round(84 * scale) + 'px ' + arabicFont, color: '#ffffff', lineHeight: Math.round(136 * scale), gap: Math.round(20 * scale), rtl: true });
          if (item.name) list.push({ text: item.name, font: '700 ' + Math.round(48 * scale) + 'px ' + sans, color: '#e9c375', lineHeight: Math.round(62 * scale), gap: Math.round(16 * scale) });
          if (item.meaning) list.push({ text: item.meaning, font: '500 ' + Math.round(36 * scale) + 'px ' + sans, color: '#f4f1ea', lineHeight: Math.round(52 * scale), gap: Math.round(14 * scale) });
        } else {
          if (item.arabic) list.push({ text: item.arabic, font: '600 ' + Math.round(46 * scale) + 'px ' + arabicFont, color: '#ffffff', lineHeight: Math.round(78 * scale), gap: 0, rtl: true });
          if (item.transcription) list.push({ text: item.transcription, font: 'italic 500 ' + Math.round(27 * scale) + 'px ' + sans, color: '#e9c375', lineHeight: Math.round(40 * scale), gap: Math.round(18 * scale) });
          if (item.translation) list.push({ text: item.translation, font: '500 ' + Math.round(36 * scale) + 'px ' + sans, color: '#f4f1ea', lineHeight: Math.round(52 * scale), gap: Math.round(20 * scale) });
          if (item.source) list.push({ text: item.source, font: '600 ' + Math.round(26 * scale) + 'px ' + sans, color: '#e9c375', lineHeight: Math.round(38 * scale), gap: Math.round(26 * scale) });
        }
        return list;
      }

      function prepare(scale) {
        var blocks = buildBlocks(scale);
        var prepared = [];
        var totalHeight = 0;
        for (var b = 0; b < blocks.length; b++) {
          var block = blocks[b];
          ctx.font = block.font;
          var lines = wrapLines(ctx, block.text, maxWidth);
          prepared.push({ block: block, lines: lines });
          totalHeight += block.gap + lines.length * block.lineHeight;
        }
        return { prepared: prepared, totalHeight: totalHeight };
      }

      var scale = 1;
      var layout = prepare(scale);
      var available = bottom - top;
      while (layout.totalHeight > available && scale > 0.12) {
        scale = Math.max(0.12, scale - 0.04);
        layout = prepare(scale);
      }
      var prepared = layout.prepared;
      var totalHeight = layout.totalHeight;
      var y = top + Math.max(0, (available - totalHeight) / 2);
      for (var p = 0; p < prepared.length; p++) {
        var entry = prepared[p];
        var blk = entry.block;
        if (p > 0) y += blk.gap;
        ctx.font = blk.font;
        ctx.fillStyle = blk.color;
        ctx.direction = blk.rtl ? 'rtl' : 'ltr';
        for (var l = 0; l < entry.lines.length; l++) {
          ctx.fillText(entry.lines[l], 540, y + blk.lineHeight / 2);
          y += blk.lineHeight;
        }
        ctx.direction = 'ltr';
      }

      ctx.fillStyle = 'rgba(233,195,117,0.9)';
      ctx.font = '700 28px -apple-system, "SF Pro Text", Arial, sans-serif';
      ctx.fillText('@yahya.namaz.app', 540, 994);
      return canvas;
    });
  }

  function shareToCommunity(kind, item) {
    toast('Готовим карточку для сообщества…');
    var text = communityShareText(kind, item);
    createCommunityCanvas(kind, item).then(function (canvas) {
      var image = null;
      try {
        if (canvas && canvas.toDataURL) image = canvas.toDataURL('image/jpeg', 0.92);
      } catch (e) { image = null; }
      try {
        localStorage.setItem(SHARE_FALLBACK_KEY, JSON.stringify({ text: text, image: image, ts: Date.now() }));
      } catch (e) {
        try { localStorage.setItem(SHARE_FALLBACK_KEY, JSON.stringify({ text: text, ts: Date.now() })); } catch (e2) {}
      }
      window.location.href = 'social.html';
    }).catch(function () {
      try { localStorage.setItem(SHARE_FALLBACK_KEY, JSON.stringify({ text: text, ts: Date.now() })); } catch (e) {}
      window.location.href = 'social.html';
    });
  }

  // MARK: - Views

  function render() {
    var city = currentCity();
    var cityLabel = document.getElementById('cityLabel');
    if (cityLabel) cityLabel.textContent = city.name;
    var tabs = document.querySelectorAll('#tabbar .tab');
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].classList.toggle('active', tabs[i].getAttribute('data-tab') === state.tab);
    }
    var settingsButton = document.getElementById('settingsButton');
    if (settingsButton) settingsButton.classList.toggle('active', state.tab === 'settings');
    var favoritesButton = document.getElementById('favoritesButton');
    if (favoritesButton) favoritesButton.classList.toggle('active', state.tab === 'favorites');
    var view = document.getElementById('view');
    if (!view) return;
    if (state.tab !== 'names') stopNameQueue();
    if (state.tab !== 'quran') {
      stopQuranAudio();
      clearQuranScrollTracking();
      resetQuranSurahSearch();
    }
    if (state.tab === 'settings') renderSettings(view);
    else if (state.tab === 'search') renderSearch(view);
    else if (state.tab === 'favorites') renderFavorites(view);
    else if (state.tab === 'help') renderHelp(view);
    else if (state.tab === 'azkar') renderAzkar(view);
    else if (state.tab === 'quran') renderQuran(view);
    else if (state.tab === 'quranplan') renderQuranPlan(view);
    else if (state.tab === 'quranbookmarks') renderQuranBookmarks(view);
    else if (state.tab === 'qurannotes') renderQuranNotes(view);
    else if (state.tab === 'qurandownloads') renderQuranDownloads(view);
    else if (state.tab === 'qurankhatm') renderQuranKhatm(view);
    else if (state.tab === 'quranstats') renderQuranStats(view);
    else if (state.tab === 'quransearch') renderQuranSearch(view);
    else if (state.tab === 'qurancards') renderQuranCards(view);
    else if (state.tab === 'quranquiz') renderQuranQuiz(view);
    else if (state.tab === 'names') renderNames(view);
    else if (state.tab === 'namecards') renderNameCards(view);
    else if (state.tab === 'month') renderMonth(view);
    else if (state.tab === 'prayer') renderPrayer(view);
    else if (state.tab === 'qibla') renderQibla(view);
    else if (state.tab === 'hadiths') renderHadiths(view);
    else if (state.tab === 'duas') renderDuas(view);
    else if (state.tab === 'duacards') renderDuaCards(view);
    else if (state.tab === 'myduas') renderMyDuas(view);
    else renderTasbih(view);
  }

  function renderMonth(root) {
    var city = currentCity();
    if (!state.monthYear || !state.monthNumber) {
      var parts = cityParts(city, new Date());
      state.monthYear = parts.y;
      state.monthNumber = parts.m;
    }
    var data = monthData(city, state.monthYear, state.monthNumber);
    var rowsHtml = '';
    for (var i = 0; i < data.days.length; i++) {
      var day = data.days[i];
      var cells = '<span>' + day.day + ' <em>' + day.weekday + '</em></span>';
      for (var t = 0; t < day.times.length; t++) {
        cells += '<span>' + esc(day.times[t]) + '</span>';
      }
      rowsHtml += '<div class="month-row">' + cells + '</div>';
    }
    var headCells = '<span>День</span>';
    for (var p = 0; p < PRAYERS.length; p++) {
      headCells += '<span>' + esc(PRAYERS[p].name) + '</span>';
    }
    root.innerHTML =
      '<div class="view-head">' +
        '<button type="button" class="icon-btn plain" id="monthBackBtn" aria-label="Назад">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</button>' +
        '<h1>Расписание на месяц</h1>' +
      '</div>' +
      '<div class="card">' +
        '<div class="month-nav">' +
          '<button type="button" class="btn small" id="monthPrevBtn" aria-label="Предыдущий месяц">‹</button>' +
          '<div class="month-title">' +
            '<p class="eyebrow" style="margin:0">' + esc(data.title) + '</p>' +
            '<p class="hint" style="margin:2px 0 0">' + esc(city.name) + '</p>' +
          '</div>' +
          '<button type="button" class="btn small" id="monthNextBtn" aria-label="Следующий месяц">›</button>' +
        '</div>' +
        '<div class="month-table">' +
          '<div class="month-row month-row-head">' + headCells + '</div>' +
          rowsHtml +
        '</div>' +
        '<div class="card-actions">' +
          '<button type="button" class="btn small gold" id="monthShareBtn">' + ICONS.share + '<span>Поделиться расписанием</span></button>' +
        '</div>' +
      '</div>';
    var backBtn = document.getElementById('monthBackBtn');
    if (backBtn) {
      backBtn.addEventListener('click', function () {
        state.tab = state.prevTab || 'prayer';
        render();
      });
    }
    var prevBtn = document.getElementById('monthPrevBtn');
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        state.monthNumber -= 1;
        if (state.monthNumber < 1) {
          state.monthNumber = 12;
          state.monthYear -= 1;
        }
        render();
      });
    }
    var nextBtn = document.getElementById('monthNextBtn');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        state.monthNumber += 1;
        if (state.monthNumber > 12) {
          state.monthNumber = 1;
          state.monthYear += 1;
        }
        render();
      });
    }
    var shareBtn = document.getElementById('monthShareBtn');
    if (shareBtn) {
      shareBtn.addEventListener('click', function () {
        shareStory('month', { city: city, year: state.monthYear, month: state.monthNumber });
      });
    }
  }

  function renderPrayer(root) {
    var city = currentCity();
    var now = Date.now();
    var next = null;
    var prev = null;
    for (var i = 0; i < state.schedule.length; i++) {
      var item = state.schedule[i];
      if (item.date > now) {
        if (!next) next = item;
      } else {
        prev = item;
      }
    }
    if (!next) {
      root.innerHTML = '<div class="card empty">Загружаю время намаза…</div>';
      return;
    }
    state.nextAt = next.date;
    var todayKey = cityDayKey(city, new Date(now));
    var rows = '';
    var todayItems = [];
    for (var j = 0; j < state.schedule.length; j++) {
      var prayer = state.schedule[j];
      if (cityDayKey(city, new Date(prayer.date)) !== todayKey) continue;
      todayItems.push(prayer);
      var isNext = prayer.date === next.date;
      var isPast = prayer.date <= now;
      var cls = 'time-row' + (isNext ? ' next' : '') + (isPast && !isNext ? ' past' : '');
      rows += '<div class="' + cls + '"><span class="name">' + esc(prayer.name) +
        '</span><span class="clock">' + cityClock(city, prayer.date) + '</span></div>';
    }
    var hadith = hadithOfDay();
    var hadithIndex = state.hadiths.indexOf(hadith);
    var nameDay = nameOfDay();
    var nameDayCard = '';
    if (nameDay) {
      nameDayCard =
        '<div class="card name-day-card" id="nameOfDayCard" role="button" tabindex="0" aria-label="Имя Аллаха дня — открыть 99 имён Аллаха">' +
          '<p class="eyebrow">Имя Аллаха дня</p>' +
          '<div class="name-head">' +
            '<span class="name-number">' + esc(nameDay.n) + '</span>' +
            '<span class="arabic name-arabic">' + esc(nameDay.arabic || '') + '</span>' +
          '</div>' +
          '<p class="name-title">' + esc(nameDay.name || '') + '</p>' +
          '<p class="card-text muted">' + esc(nameDay.meaning || '') + '</p>' +
          '<div class="card-actions">' +
            (nameDay.audio ? listenButton('name:' + nameDay.n) : '') +
          '</div>' +
        '</div>';
    }
    var favs = getHadithFavs();
    var isFav = favs.indexOf(hadith) !== -1;
    var extra = state.extras[hadithIndex];
    var arabicBlock = '';
    if (extra) {
      arabicBlock = '<p class="arabic">' + esc(extra.arabic) + '</p>' +
        '<p class="transcription">' + esc(extra.transcription) + '</p>' +
        '<p class="eyebrow" style="margin-top:0">' + esc(extra.note) + '</p>';
    }
    var total = next.date - (prev ? prev.date : now);
    var elapsed = prev ? now - prev.date : 0;
    var frac = total > 0 ? Math.max(0, Math.min(1, elapsed / total)) : 0;
    var iftarInfo = iftarSuhurState(now, city);
    var iftarTimer = iftarInfo.iftar
      ? (iftarInfo.iftar.date > now ? formatDelta(iftarInfo.iftar.date - now) : 'Время наступило')
      : '—';
    var iftarSub = iftarInfo.iftar ? cityClock(city, iftarInfo.iftar.date) + ' · ' + city.name : '';
    var suhurTimer = iftarInfo.suhur ? formatDelta(iftarInfo.suhur.date - now) : 'Время наступило';
    var suhurSub = iftarInfo.suhur ? cityClock(city, iftarInfo.suhur.date) + ' · ' + city.name : '';
    root.innerHTML =
      '<div class="card prayer-hero">' +
        '<div class="ring-wrap">' +
          '<svg viewBox="0 0 232 232" aria-hidden="true">' +
            '<circle class="ring-track" cx="116" cy="116" r="' + RING_RADIUS + '"></circle>' +
            '<circle class="ring-progress" id="ringProgress" cx="116" cy="116" r="' + RING_RADIUS + '" stroke-dasharray="' + RING_LENGTH + '" stroke-dashoffset="' + (RING_LENGTH * (1 - frac)) + '"></circle>' +
          '</svg>' +
          '<div class="ring-center">' +
            ICONS.crescent +
            '<span class="countdown" id="countdown">' + formatDelta(next.date - now) + '</span>' +
            '<span class="next-name">до ' + esc(next.name) + '</span>' +
            '<span class="next-time">' + cityClock(city, next.date) + ' · ' + esc(city.name) + '</span>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="card">' +
        '<p class="eyebrow">Ифтар и сухур</p>' +
        '<div class="iftar-grid">' +
          '<div class="iftar-item">' +
            '<span class="iftar-label">Ифтар · Магриб</span>' +
            '<span class="iftar-timer" id="iftarTimer">' + esc(iftarTimer) + '</span>' +
            '<span class="iftar-sub" id="iftarSub">' + esc(iftarSub) + '</span>' +
          '</div>' +
          '<div class="iftar-item">' +
            '<span class="iftar-label">Сухур · Фаджр</span>' +
            '<span class="iftar-timer" id="suhurTimer">' + esc(suhurTimer) + '</span>' +
            '<span class="iftar-sub" id="suhurSub">' + esc(suhurSub) + '</span>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="card">' +
        '<p class="eyebrow">Время намаза сегодня</p>' +
        '<div class="times">' + rows + '</div>' +
        '<div class="card-actions">' +
          '<button type="button" class="btn small" id="shareScheduleBtn">' + ICONS.share + '<span>Отправить расписание</span></button>' +
          '<button type="button" class="btn small" id="monthScheduleBtn"><span>Расписание на месяц</span></button>' +
        '</div>' +
      '</div>' +
      (hadith ?
      '<div class="card">' +
        '<p class="eyebrow">Хадис дня</p>' +
        arabicBlock +
        '<p class="card-text">' + esc(hadith) + '</p>' +
        '<p class="card-source">' + esc(hadithSource(hadith)) + '</p>' +
        '<div class="card-actions">' +
          (hadithHasAudio(hadithIndex) ? listenButton('hadith:' + hadithIndex) : '') +
          '<button type="button" class="btn small" id="homeShare">' + ICONS.story + '<span>Поделиться</span></button>' +
          '<button type="button" class="btn small" id="homeCopy">' + ICONS.copy + '<span>Копировать</span></button>' +
          '<button type="button" class="icon-btn favorite-btn' + (isFav ? ' active' : '') + '" id="homeFav" aria-label="В избранное">' + (isFav ? ICONS.heartFill : ICONS.heart) + '</button>' +
        '</div>' +
      '</div>' : '') +
      nameDayCard;

    bindListenButtons(root);
    var shareScheduleBtn = document.getElementById('shareScheduleBtn');
    if (shareScheduleBtn) {
      shareScheduleBtn.addEventListener('click', function () {
        var clickNow = Date.now();
        var clickCity = currentCity();
        var key = cityDayKey(clickCity, new Date(clickNow));
        var items = [];
        for (var k = 0; k < state.schedule.length; k++) {
          var prayer = state.schedule[k];
          if (cityDayKey(clickCity, new Date(prayer.date)) === key) items.push(prayer);
        }
        if (!items.length) return;
        shareStory('schedule', { city: clickCity, items: items, now: clickNow });
      });
    }
    var monthButton = document.getElementById('monthScheduleBtn');
    if (monthButton) {
      monthButton.addEventListener('click', function () {
        state.prevTab = 'prayer';
        state.tab = 'month';
        render();
      });
    }
    var shareBtn = document.getElementById('homeShare');
    if (shareBtn) {
      shareBtn.addEventListener('click', function () {
        shareStory('hadith', { text: hadith, index: hadithIndex });
      });
    }
    var copyBtn = document.getElementById('homeCopy');
    if (copyBtn && hadith) {
      copyBtn.addEventListener('click', function () {
        copyText(hadithCopyText(hadithIndex, hadith));
      });
    }
    var favBtn = document.getElementById('homeFav');
    if (favBtn) {
      favBtn.addEventListener('click', function () {
        var updated = toggleHadithFav(hadith);
        var active = updated.indexOf(hadith) !== -1;
        favBtn.classList.toggle('active', active);
        favBtn.innerHTML = active ? ICONS.heartFill : ICONS.heart;
      });
    }
    var nameDayEl = document.getElementById('nameOfDayCard');
    if (nameDayEl) {
      var openNamesFromDay = function (event) {
        if (event && event.target && event.target.closest && event.target.closest('[data-listen]')) return;
        state.prevTab = 'prayer';
        state.tab = 'names';
        render();
      };
      nameDayEl.addEventListener('click', openNamesFromDay);
      nameDayEl.addEventListener('keydown', function (event) {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        if (event.target && event.target.closest && event.target.closest('[data-listen]')) return;
        event.preventDefault();
        openNamesFromDay();
      });
    }
  }

  function updateCountdown() {
    if (state.tab !== 'prayer') return;
    var now = Date.now();
    if (state.nextAt && now >= state.nextAt) {
      state.nextAt = 0;
      loadSchedule().then(render).catch(function () {});
      return;
    }
    var next = null;
    var prev = null;
    for (var i = 0; i < state.schedule.length; i++) {
      var item = state.schedule[i];
      if (item.date > now) {
        if (!next) next = item;
      } else {
        prev = item;
      }
    }
    if (!next) return;
    var cd = document.getElementById('countdown');
    if (cd) cd.textContent = formatDelta(next.date - now);
    var ring = document.getElementById('ringProgress');
    if (ring) {
      var total = next.date - (prev ? prev.date : now);
      var elapsed = prev ? now - prev.date : 0;
      var frac = total > 0 ? Math.max(0, Math.min(1, elapsed / total)) : 0;
      ring.style.strokeDashoffset = String(RING_LENGTH * (1 - frac));
    }
    updateIftarSuhur();
  }

  function iftarSuhurState(now, city) {
    var todayKey = cityDayKey(city, new Date(now));
    var iftar = null;
    var suhur = null;
    for (var i = 0; i < state.schedule.length; i++) {
      var prayer = state.schedule[i];
      if (prayer.key === 'Maghrib' && !iftar && cityDayKey(city, new Date(prayer.date)) === todayKey) {
        iftar = prayer;
      }
      if (prayer.key === 'Fajr' && !suhur && prayer.date > now) {
        suhur = prayer;
      }
      if (iftar && suhur) break;
    }
    return { iftar: iftar, suhur: suhur };
  }

  function updateIftarSuhur() {
    if (state.tab !== 'prayer') return;
    var iftarEl = document.getElementById('iftarTimer');
    var suhurEl = document.getElementById('suhurTimer');
    if (!iftarEl && !suhurEl) return;
    var now = Date.now();
    var city = currentCity();
    var info = iftarSuhurState(now, city);
    if (iftarEl) {
      if (info.iftar) {
        iftarEl.textContent = info.iftar.date > now
          ? formatDelta(info.iftar.date - now)
          : 'Время наступило';
        var iftarSub = document.getElementById('iftarSub');
        if (iftarSub) iftarSub.textContent = cityClock(city, info.iftar.date) + ' · ' + city.name;
      } else {
        iftarEl.textContent = '—';
      }
    }
    if (suhurEl) {
      if (info.suhur) {
        suhurEl.textContent = formatDelta(info.suhur.date - now);
        var suhurSub = document.getElementById('suhurSub');
        if (suhurSub) suhurSub.textContent = cityClock(city, info.suhur.date) + ' · ' + city.name;
      } else {
        suhurEl.textContent = 'Время наступило';
      }
    }
  }

  function renderQibla(root) {
    var city = currentCity();
    var bearing = qiblaBearing(city);
    var mosques = allMosques(city);
    var selected = selectedMosque(city, mosques);
    var mosqueBlock = '';
    if (selected) {
      mosqueBlock =
        '<div class="card">' +
          '<p class="eyebrow">Мечеть для маршрута</p>' +
          '<p class="mosque-name">' + esc(selected.name) + '</p>' +
          '<p class="mosque-addr">' + esc((selected.city || city.name) + (selected.address ? ', ' + selected.address : '')) + '</p>' +
          '<div class="card-actions">' +
            '<button type="button" class="btn small gold" id="routeBtn">Маршрут</button>' +
            '<button type="button" class="btn small" id="pickMosqueBtn">Выбрать мечеть</button>' +
          '</div>' +
        '</div>';
    } else {
      mosqueBlock =
        '<div class="card">' +
          '<p class="eyebrow">Мечеть для маршрута</p>' +
          '<p class="muted" style="margin:0">Мечети для города ' + esc(city.name) + ' пока не добавлены.</p>' +
          '<div class="card-actions">' +
            '<button type="button" class="btn small gold" id="pickMosqueBtn">Добавить свою мечеть</button>' +
          '</div>' +
        '</div>';
    }
    root.innerHTML =
      '<div class="card qibla-wrap">' +
        '<div class="compass" id="compass">' +
          '<div class="compass-dial" id="compassDial"></div>' +
          '<div class="compass-arrow" id="compassArrow">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 19 21l-7-4-7 4Z" fill="currentColor"/></svg>' +
          '</div>' +
          '<div class="compass-hub"></div>' +
          '<div class="compass-top-mark"></div>' +
        '</div>' +
        '<div class="compass-readout">' +
          '<span class="compass-readout-label" id="compassReadoutLabel">КИБЛА</span>' +
          '<div class="compass-readout-row">' +
            '<span class="compass-heading-deg" id="compassHeadingDeg">' + Math.round(bearing) + '°</span>' +
            '<span class="compass-heading-dir" id="compassHeadingDir">' + compassDirection(bearing) + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="compass-qibla-line" id="compassQiblaLine" hidden></div>' +
        '<div class="compass-geo" id="compassGeo">' + compassGeoHtml(city) + '</div>' +
        '<p class="muted" style="text-align:center;margin:0">Направление киблы для города ' + esc(city.name) +
        ' — ' + Math.round(bearing) + '° по часовой стрелке от севера. ' +
        'Держите телефон ровно и поворачивайтесь, пока стрелка не совпадёт с меткой сверху.</p>' +
        '<button type="button" class="btn gold" id="compassBtn">Включить компас</button>' +
      '</div>' +
      mosqueBlock;
    drawCompassDial();
    var button = document.getElementById('compassBtn');
    if (button) {
      if (state.compassBound) {
        button.textContent = 'Компас включён';
        button.disabled = true;
      } else {
        button.addEventListener('click', enableCompass);
      }
    }
    var pickButton = document.getElementById('pickMosqueBtn');
    if (pickButton) pickButton.addEventListener('click', openMosqueSheet);
    var routeButton = document.getElementById('routeBtn');
    if (routeButton && selected) {
      routeButton.addEventListener('click', function () {
        openRouteChooser(selected, city);
      });
    }
    applyHeading();
    refreshMosquesShared().then(function (updated) {
      if (updated && state.tab === 'qibla') render();
    });
  }

  function routeQuery(mosque, city) {
    return [mosque.name, mosque.address, mosque.city || city.name]
      .filter(function (part) { return part; })
      .join(', ');
  }

  function openRouteChooser(mosque, city) {
    var query = encodeURIComponent(routeQuery(mosque, city));
    var options = [
      { title: 'Карты Apple', url: 'https://maps.apple.com/?daddr=' + query + '&dirflg=d' },
      { title: 'Яндекс Навигатор', url: 'https://yandex.ru/maps/?rtext=~' + query + '&rtt=auto' },
      { title: 'Google Карты', url: 'https://www.google.com/maps/dir/?api=1&destination=' + query + '&travelmode=driving' }
    ];
    var existing = document.getElementById('routeSheet');
    if (existing && existing.parentNode) existing.parentNode.removeChild(existing);
    var backdrop = document.createElement('div');
    backdrop.className = 'sheet-backdrop';
    backdrop.id = 'routeSheet';
    var html =
      '<div class="sheet" role="dialog" aria-modal="true" aria-label="Открыть маршрут">' +
        '<div class="sheet-head"><h2>Открыть маршрут в…</h2>' +
          '<button type="button" class="icon-btn" id="closeRouteSheet" aria-label="Закрыть">✕</button>' +
        '</div>' +
        '<div class="sheet-body">' +
          '<p class="hint">' + esc(mosque.name) + '</p>';
    for (var i = 0; i < options.length; i++) {
      html += '<button type="button" class="btn' + (i === 0 ? ' gold' : '') + '" data-route-option="' + i + '">' + esc(options[i].title) + '</button>';
    }
    html +=
          '<button type="button" class="btn" id="routeCancelBtn">Отмена</button>' +
        '</div>' +
      '</div>';
    backdrop.innerHTML = html;
    document.body.appendChild(backdrop);
    backdrop.addEventListener('click', function (event) {
      if (event.target === backdrop) closeRouteSheet();
    });
    var closeBtn = document.getElementById('closeRouteSheet');
    if (closeBtn) closeBtn.addEventListener('click', closeRouteSheet);
    var cancelBtn = document.getElementById('routeCancelBtn');
    if (cancelBtn) cancelBtn.addEventListener('click', closeRouteSheet);
    var buttons = backdrop.querySelectorAll('[data-route-option]');
    for (var b = 0; b < buttons.length; b++) {
      buttons[b].addEventListener('click', function (event) {
        var index = Number(event.currentTarget.getAttribute('data-route-option'));
        var option = options[index];
        closeRouteSheet();
        if (option) window.location.href = option.url;
      });
    }
  }

  function closeRouteSheet() {
    var sheet = document.getElementById('routeSheet');
    if (sheet && sheet.parentNode) sheet.parentNode.removeChild(sheet);
  }

  function openMosqueSheet() {
    var sheet = document.getElementById('mosqueSheet');
    if (!sheet) return;
    sheet.hidden = false;
    var form = document.getElementById('mosqueAddForm');
    if (form) form.hidden = true;
    var addBtn = document.getElementById('addMosqueBtn');
    if (addBtn) addBtn.hidden = false;
    renderMosqueList();
  }

  function closeMosqueSheet() {
    var sheet = document.getElementById('mosqueSheet');
    if (sheet) sheet.hidden = true;
  }

  function renderMosqueList() {
    var list = document.getElementById('mosqueList');
    if (!list) return;
    var city = currentCity();
    var mosques = allMosques(city);
    var selected = selectedMosque(city, mosques);
    var selectedKey = selected ? mosqueKey(selected) : '';
    var customKeys = {};
    var custom = customMosques(city.id);
    for (var c = 0; c < custom.length; c++) customKeys[mosqueKey(custom[c])] = true;
    var html = '';
    for (var i = 0; i < mosques.length; i++) {
      var item = mosques[i];
      var key = mosqueKey(item);
      var address = (item.city || city.name) + (item.address ? ', ' + item.address : '');
      html +=
        '<div class="mosque-option' + (key === selectedKey ? ' selected' : '') + '">' +
          '<button type="button" class="mosque-pick" data-pick-mosque="' + i + '">' +
            '<span class="m-name">' + esc(item.name) + '</span>' +
            '<span class="m-addr">' + esc(address) + '</span>' +
          '</button>' +
          (customKeys[key]
            ? '<button type="button" class="mosque-remove" data-remove-mosque="' + i + '" aria-label="Удалить">✕</button>'
            : '') +
        '</div>';
    }
    if (!html) html = '<div class="empty">Мечетей пока нет. Добавьте свою.</div>';
    list.innerHTML = html;

    var picks = list.querySelectorAll('[data-pick-mosque]');
    for (var p = 0; p < picks.length; p++) {
      picks[p].addEventListener('click', function (event) {
        var index = Number(event.currentTarget.getAttribute('data-pick-mosque'));
        var chosen = mosques[index];
        if (!chosen) return;
        storeSet('mosque_' + city.id, mosqueKey(chosen));
        closeMosqueSheet();
        render();
      });
    }
    var removes = list.querySelectorAll('[data-remove-mosque]');
    for (var r = 0; r < removes.length; r++) {
      removes[r].addEventListener('click', function (event) {
        var index = Number(event.currentTarget.getAttribute('data-remove-mosque'));
        var target = mosques[index];
        if (!target) return;
        var current = customMosques(city.id);
        var next = [];
        for (var j = 0; j < current.length; j++) {
          if (mosqueKey(current[j]) !== mosqueKey(target)) next.push(current[j]);
        }
        saveCustomMosques(city.id, next);
        if (storeGet('mosque_' + city.id, '') === mosqueKey(target)) {
          storeSet('mosque_' + city.id, '');
        }
        renderMosqueList();
        render();
      });
    }
  }

  function saveNewMosque() {
    var city = currentCity();
    var cityInput = document.getElementById('mosqueCityInput');
    var nameInput = document.getElementById('mosqueNameInput');
    var addrInput = document.getElementById('mosqueAddressInput');
    var enteredCity = cityInput ? cityInput.value.trim() : '';
    var cityText = enteredCity || city.name;
    var name = nameInput ? nameInput.value.trim() : '';
    var address = addrInput ? addrInput.value.trim() : '';
    if (name.length < 2) {
      toast('Укажите название мечети');
      return;
    }
    var list = customMosques(city.id);
    list.push({ name: name, address: address, city: cityText });
    saveCustomMosques(city.id, list);
    storeSet('mosque_' + city.id, name + '|' + address);
    submitMosque(cityText, name, address);
    closeMosqueSheet();
    render();
    toast('Мечеть добавлена');
  }

  var COMPASS_DIRECTIONS = ['С', 'СВ', 'В', 'ЮВ', 'Ю', 'ЮЗ', 'З', 'СЗ'];

  function compassDirection(deg) {
    var value = ((deg % 360) + 360) % 360;
    return COMPASS_DIRECTIONS[Math.round(value / 45) % 8];
  }

  function formatDms(value, positive, negative) {
    var abs = Math.abs(value);
    var degrees = Math.floor(abs);
    var minutesFull = (abs - degrees) * 60;
    var minutes = Math.floor(minutesFull);
    var seconds = Math.round((minutesFull - minutes) * 60);
    if (seconds === 60) {
      seconds = 0;
      minutes += 1;
    }
    if (minutes === 60) {
      minutes = 0;
      degrees += 1;
    }
    return degrees + '°' + minutes + '′' + seconds + '″ ' + (value >= 0 ? positive : negative);
  }

  function compassGeoHtml(city) {
    var lat = state.geo ? state.geo.lat : city.lat;
    var lon = state.geo ? state.geo.lon : city.lon;
    var html = '<div>' + formatDms(lat, 'с. ш.', 'ю. ш.') + ' ' + formatDms(lon, 'в. д.', 'з. д.') + '</div>';
    if (state.geo && typeof state.geo.alt === 'number' && !isNaN(state.geo.alt)) {
      html += '<div>Высота над уровнем моря ' + Math.round(state.geo.alt) + ' м</div>';
    }
    return html;
  }

  function updateCompassGeo() {
    var geo = document.getElementById('compassGeo');
    if (geo) geo.innerHTML = compassGeoHtml(currentCity());
  }

  function updateCompassReadout() {
    var degEl = document.getElementById('compassHeadingDeg');
    var dirEl = document.getElementById('compassHeadingDir');
    var labelEl = document.getElementById('compassReadoutLabel');
    var qiblaLine = document.getElementById('compassQiblaLine');
    if (!degEl) return;
    var qibla = qiblaBearing(currentCity());
    var qiblaRounded = Math.round(qibla) % 360;
    if (state.heading === null) {
      degEl.textContent = qiblaRounded + '°';
      if (dirEl) dirEl.textContent = compassDirection(qibla);
      if (labelEl) labelEl.textContent = 'КИБЛА';
      if (qiblaLine) qiblaLine.hidden = true;
      return;
    }
    var rounded = Math.round(state.heading) % 360;
    degEl.textContent = rounded + '°';
    if (dirEl) dirEl.textContent = compassDirection(state.heading);
    if (labelEl) labelEl.textContent = 'КУРС КОМПАСА';
    if (qiblaLine) {
      qiblaLine.hidden = false;
      var diff = Math.abs(((state.heading - qibla + 540) % 360) - 180);
      qiblaLine.textContent = 'Кибла: ' + qiblaRounded + '° · ' + compassDirection(qibla) +
        (diff <= 5 ? ' — вы смотрите на киблу' : '');
    }
  }

  function drawCompassDial() {
    var dial = document.getElementById('compassDial');
    if (!dial) return;
    var size = 320;
    var c = size / 2;
    var svg = '<svg class="compass-face" viewBox="0 0 ' + size + ' ' + size + '" aria-hidden="true">';
    svg += '<g class="compass-ticks">';
    for (var deg = 0; deg < 360; deg += 2) {
      var major = deg % 10 === 0;
      var big = deg % 30 === 0;
      var len = big ? 15 : (major ? 9 : 5);
      var outer = 134;
      var rad = (deg - 90) * Math.PI / 180;
      var x1 = c + Math.cos(rad) * outer;
      var y1 = c + Math.sin(rad) * outer;
      var x2 = c + Math.cos(rad) * (outer - len);
      var y2 = c + Math.sin(rad) * (outer - len);
      svg += '<line class="' + (big ? 'tick-big' : (major ? 'tick-major' : 'tick-minor')) + '" x1="' +
        x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '"></line>';
    }
    svg += '</g>';
    svg += '<g class="compass-numbers">';
    for (var n = 0; n < 360; n += 30) {
      var nRad = (n - 90) * Math.PI / 180;
      var nx = c + Math.cos(nRad) * 142;
      var ny = c + Math.sin(nRad) * 142;
      svg += '<text x="' + nx.toFixed(1) + '" y="' + ny.toFixed(1) + '" text-anchor="middle" dominant-baseline="central">' +
        n + '</text>';
    }
    svg += '</g>';
    var cardinals = [{ t: 'С', a: 0 }, { t: 'В', a: 90 }, { t: 'Ю', a: 180 }, { t: 'З', a: 270 }];
    for (var i = 0; i < cardinals.length; i++) {
      var cRad = (cardinals[i].a - 90) * Math.PI / 180;
      var cx = c + Math.cos(cRad) * 68;
      var cy = c + Math.sin(cRad) * 68;
      svg += '<text class="compass-cardinal' + (cardinals[i].t === 'С' ? ' north' : '') + '" x="' +
        cx.toFixed(1) + '" y="' + cy.toFixed(1) + '" text-anchor="middle" dominant-baseline="central">' +
        cardinals[i].t + '</text>';
    }
    svg += '<path class="compass-north-mark" d="M160 40 154 28h12Z"></path>';
    svg += '</svg>';
    dial.innerHTML = svg;
  }

  function enableCompass() {
    var request = null;
    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
      request = DeviceOrientationEvent.requestPermission();
    } else {
      request = Promise.resolve('granted');
    }
    request.then(function (result) {
      if (result !== 'granted') {
        toast('Доступ к компасу не разрешён');
        return;
      }
      if (!state.compassBound) {
        window.addEventListener('deviceorientation', onOrientation, true);
        state.compassBound = true;
      }
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(function (position) {
          state.geo = {
            lat: position.coords.latitude,
            lon: position.coords.longitude,
            alt: position.coords.altitude
          };
          updateCompassGeo();
          applyHeading();
        }, function () {}, { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 });
      }
      var button = document.getElementById('compassBtn');
      if (button) {
        button.textContent = 'Компас включён';
        button.disabled = true;
      }
    }).catch(function () {
      toast('Компас недоступен на этом устройстве');
    });
  }

  function onOrientation(event) {
    var heading = null;
    if (typeof event.webkitCompassHeading === 'number' && !isNaN(event.webkitCompassHeading)) {
      heading = event.webkitCompassHeading;
    } else if (typeof event.alpha === 'number' && event.alpha !== null) {
      heading = (360 - event.alpha) % 360;
    }
    if (heading === null) return;
    state.heading = heading;
    applyHeading();
  }

  function applyHeading() {
    var dial = document.getElementById('compassDial');
    var arrow = document.getElementById('compassArrow');
    if (!dial || !arrow) return;
    var qibla = qiblaBearing(currentCity());
    updateCompassReadout();
    if (state.heading === null) {
      dial.style.transform = 'rotate(0deg)';
      arrow.style.transform = 'rotate(' + qibla + 'deg)';
      return;
    }
    var heading = state.heading;
    dial.style.transform = 'rotate(' + (-heading) + 'deg)';
    arrow.style.transform = 'rotate(' + (qibla - heading) + 'deg)';
  }

  function renderHadiths(root) {
    root.innerHTML =
      '<div class="search-bar">' +
        '<input id="hadithSearch" class="search-input" type="search" placeholder="Поиск по хадисам" value="' + esc(state.hadithQuery) + '" autocomplete="off">' +
        '<button type="button" id="hadithFavFilter" class="icon-btn' + (state.hadithFavOnly ? ' active' : '') + '" aria-label="Только избранные">' + ICONS.heartFill + '</button>' +
      '</div>' +
      '<div id="hadithList" class="list"></div>';
    var input = document.getElementById('hadithSearch');
    input.addEventListener('input', function (event) {
      state.hadithQuery = event.target.value;
      renderHadithList();
    });
    var filter = document.getElementById('hadithFavFilter');
    filter.addEventListener('click', function () {
      state.hadithFavOnly = !state.hadithFavOnly;
      filter.classList.toggle('active', state.hadithFavOnly);
      renderHadithList();
    });
    renderHadithList();
  }

  function renderHadithList() {
    var list = document.getElementById('hadithList');
    if (!list) return;
    var favs = getHadithFavs();
    var query = norm(state.hadithQuery);
    var html = '';
    for (var i = 0; i < state.hadiths.length; i++) {
      var text = state.hadiths[i];
      var fav = favs.indexOf(text) !== -1;
      if (state.hadithFavOnly && !fav) continue;
      if (query && norm(text).indexOf(query) === -1) continue;
      var extra = state.extras[i];
      var extraHtml = '';
      if (extra) {
        extraHtml = '<p class="arabic">' + esc(extra.arabic) + '</p>' +
          '<p class="transcription">' + esc(extra.transcription) + '</p>' +
          '<p class="eyebrow" style="margin-top:0">' + esc(extra.note) + '</p>';
      }
      html +=
        '<div class="card" data-index="' + i + '">' +
          extraHtml +
          '<p class="card-text">' + esc(text) + '</p>' +
          '<p class="card-source">' + esc(hadithSource(text)) + '</p>' +
          '<div class="card-actions">' +
            (hadithHasAudio(i) ? listenButton('hadith:' + i) : '') +
            '<button type="button" class="btn small" data-share="' + i + '">' + ICONS.story + '<span>Поделиться</span></button>' +
            '<button type="button" class="btn small" data-hadith-copy="' + i + '">' + ICONS.copy + '<span>Копировать</span></button>' +
            '<button type="button" class="icon-btn favorite-btn' + (fav ? ' active' : '') + '" data-fav="' + i + '" aria-label="В избранное">' + (fav ? ICONS.heartFill : ICONS.heart) + '</button>' +
          '</div>' +
        '</div>';
    }
    if (!html) {
      html = '<div class="empty">' + (state.hadithFavOnly ? 'В избранном пока пусто. Отметьте хадис сердечком.' : 'Ничего не найдено.') + '</div>';
    }
    list.innerHTML = html;
    bindListenButtons(list);
    var shareButtons = list.querySelectorAll('[data-share]');
    for (var s = 0; s < shareButtons.length; s++) {
      shareButtons[s].addEventListener('click', function (event) {
        var index = Number(event.currentTarget.getAttribute('data-share'));
        var value = state.hadiths[index];
        if (!value) return;
        shareStory('hadith', { text: value, index: index });
      });
    }
    var hadithCopyButtons = list.querySelectorAll('[data-hadith-copy]');
    for (var hc = 0; hc < hadithCopyButtons.length; hc++) {
      hadithCopyButtons[hc].addEventListener('click', function (event) {
        var index = Number(event.currentTarget.getAttribute('data-hadith-copy'));
        var value = state.hadiths[index];
        if (!value) return;
        copyText(hadithCopyText(index, value));
      });
    }
    var favButtons = list.querySelectorAll('[data-fav]');
    for (var f = 0; f < favButtons.length; f++) {
      favButtons[f].addEventListener('click', function (event) {
        var button = event.currentTarget;
        var index = Number(button.getAttribute('data-fav'));
        var value = state.hadiths[index];
        var updated = toggleHadithFav(value);
        var active = updated.indexOf(value) !== -1;
        button.classList.toggle('active', active);
        button.innerHTML = active ? ICONS.heartFill : ICONS.heart;
      });
    }
  }

  function renderDuas(root) {
    root.innerHTML =
      '<div class="dua-top-actions">' +
        '<button type="button" class="btn gold myduas-open-btn" id="myDuasBtn">Мои дуа</button>' +
        '<button type="button" class="btn myduas-open-btn" id="duasLearnBtn">Учить карточками</button>' +
      '</div>' +
      '<div class="search-bar">' +
        '<input id="duaSearch" class="search-input" type="search" placeholder="Поиск по дуа" value="' + esc(state.duaQuery) + '" autocomplete="off">' +
        '<button type="button" id="duaFavFilter" class="icon-btn' + (state.duaFavOnly ? ' active' : '') + '" aria-label="Только избранные">' + ICONS.heartFill + '</button>' +
      '</div>' +
      '<div id="duaList" class="list"></div>';
    var myDuasBtn = document.getElementById('myDuasBtn');
    if (myDuasBtn) {
      myDuasBtn.addEventListener('click', function () {
        state.myDuaFormOpen = false;
        state.myDuaEditingId = null;
        state.tab = 'myduas';
        render();
      });
    }
    var duasLearnBtn = document.getElementById('duasLearnBtn');
    if (duasLearnBtn) {
      duasLearnBtn.addEventListener('click', function () {
        state.duaCardId = null;
        state.duaCardFlipped = false;
        state.tab = 'duacards';
        render();
      });
    }
    var input = document.getElementById('duaSearch');
    input.addEventListener('input', function (event) {
      state.duaQuery = event.target.value;
      renderDuaList();
    });
    var filter = document.getElementById('duaFavFilter');
    filter.addEventListener('click', function () {
      state.duaFavOnly = !state.duaFavOnly;
      filter.classList.toggle('active', state.duaFavOnly);
      renderDuaList();
    });
    renderDuaList();
  }

  function duaToggleHtml(dua) {
    if (!dua.arabic && !dua.transcription) return '';
    var expanded = !!state.expandedDuas[dua.id];
    var hint = '';
    if (dua.transcription) {
      hint = expanded
        ? '<span class="transcription-label">Как читать</span>' +
          '<span class="transcription" style="display:block">' + escBr(dua.transcription) + '</span>'
        : '<span class="transcription-hint">Нажмите, чтобы прочитать транскрипцию</span>';
    }
    return '<button type="button" class="dua-toggle" data-dua-toggle="' + esc(dua.id) + '" aria-expanded="' + (expanded ? 'true' : 'false') + '">' +
      '<span class="arabic">' + escBr(dua.arabic || '') + '</span>' +
      hint +
      '</button>';
  }

  function bindDuaToggles(list, rerender) {
    var toggles = list.querySelectorAll('[data-dua-toggle]');
    for (var i = 0; i < toggles.length; i++) {
      toggles[i].addEventListener('click', function (event) {
        var id = event.currentTarget.getAttribute('data-dua-toggle');
        state.expandedDuas[id] = !state.expandedDuas[id];
        rerender();
      });
    }
  }

  function renderDuaList() {
    var list = document.getElementById('duaList');
    if (!list) return;
    var favs = getDuaFavs();
    var learned = learnedDuaList();
    var query = norm(state.duaQuery);
    var html = '';
    for (var i = 0; i < state.duas.length; i++) {
      var dua = state.duas[i];
      if (!dua || !dua.id) continue;
      var fav = favs.indexOf(dua.id) !== -1;
      var isLearned = learned.indexOf(dua.id) !== -1;
      if (state.duaFavOnly && !fav) continue;
      var haystack = norm([dua.translation, dua.transcription, dua.source].join(' '));
      if (query && haystack.indexOf(query) === -1) continue;
      html +=
        '<div class="card" data-dua="' + esc(dua.id) + '">' +
          (isLearned ? '<p class="dua-learned">✓ Выучено</p>' : '') +
          duaToggleHtml(dua) +
          '<p class="card-text">' + escBr(dua.translation || '') + '</p>' +
          (dua.source ? '<p class="card-source">' + esc(dua.source) + '</p>' : '') +
          '<div class="card-actions">' +
            (duaHasAudio(dua) ? listenButton('dua:' + dua.id) : '') +
            '<button type="button" class="btn small" data-dua-share="' + i + '">' + ICONS.story + '<span>Поделиться</span></button>' +
            '<button type="button" class="btn small" data-dua-copy="' + i + '">' + ICONS.copy + '<span>Копировать</span></button>' +
            '<button type="button" class="icon-btn favorite-btn' + (fav ? ' active' : '') + '" data-dua-fav="' + i + '" aria-label="В избранное">' + (fav ? ICONS.heartFill : ICONS.heart) + '</button>' +
          '</div>' +
        '</div>';
    }
    if (!html) {
      html = '<div class="empty">' + (state.duaFavOnly ? 'В избранном пока пусто. Отметьте дуа сердечком.' : 'Ничего не найдено.') + '</div>';
    }
    list.innerHTML = html;
    bindListenButtons(list);
    bindDuaToggles(list, renderDuaList);
    var shareButtons = list.querySelectorAll('[data-dua-share]');
    for (var s = 0; s < shareButtons.length; s++) {
      shareButtons[s].addEventListener('click', function (event) {
        var index = Number(event.currentTarget.getAttribute('data-dua-share'));
        var dua = state.duas[index];
        if (!dua) return;
        shareStory('dua', dua);
      });
    }
    var duaCopyButtons = list.querySelectorAll('[data-dua-copy]');
    for (var dc = 0; dc < duaCopyButtons.length; dc++) {
      duaCopyButtons[dc].addEventListener('click', function (event) {
        var index = Number(event.currentTarget.getAttribute('data-dua-copy'));
        var dua = state.duas[index];
        if (!dua) return;
        copyText(duaCopyText(dua));
      });
    }
    var favButtons = list.querySelectorAll('[data-dua-fav]');
    for (var f = 0; f < favButtons.length; f++) {
      favButtons[f].addEventListener('click', function (event) {
        var button = event.currentTarget;
        var index = Number(button.getAttribute('data-dua-fav'));
        var id = state.duas[index].id;
        var updated = toggleDuaFav(id);
        var active = updated.indexOf(id) !== -1;
        button.classList.toggle('active', active);
        button.innerHTML = active ? ICONS.heartFill : ICONS.heart;
      });
    }
  }

  // MARK: - Dua trainer

  function duaTrainerItems() {
    var out = [];
    for (var i = 0; i < state.duas.length; i++) {
      var dua = state.duas[i];
      if (dua && dua.id && dua.arabic) out.push(dua);
    }
    return out;
  }

  function learnedDuaList() {
    if (!Array.isArray(state.learnedDuas)) return [];
    var items = duaTrainerItems();
    var out = [];
    for (var i = 0; i < state.learnedDuas.length; i++) {
      var id = String(state.learnedDuas[i] || '');
      if (!id || out.indexOf(id) !== -1) continue;
      for (var j = 0; j < items.length; j++) {
        if (items[j].id === id) {
          out.push(id);
          break;
        }
      }
    }
    return out;
  }

  function duaIsLearned(id) {
    return learnedDuaList().indexOf(String(id)) !== -1;
  }

  function markDuaLearned(id) {
    id = String(id || '');
    if (!id) return;
    var list = learnedDuaList();
    if (list.indexOf(id) === -1) {
      list.push(id);
      state.learnedDuas = list;
      storeSet('learnedDuas', list);
    }
  }

  function firstUnlearnedDua() {
    var items = duaTrainerItems();
    var learned = learnedDuaList();
    for (var i = 0; i < items.length; i++) {
      if (learned.indexOf(items[i].id) === -1) return items[i];
    }
    return null;
  }

  function nextUnlearnedDua(currentId) {
    var items = duaTrainerItems();
    if (!items.length) return null;
    var learned = learnedDuaList();
    var start = -1;
    for (var i = 0; i < items.length; i++) {
      if (items[i].id === String(currentId)) {
        start = i;
        break;
      }
    }
    for (var step = 1; step <= items.length; step++) {
      var idx = (start + step + items.length) % items.length;
      var item = items[idx];
      if (learned.indexOf(item.id) === -1) return item;
    }
    return null;
  }

  function renderDuaCards(root) {
    var items = duaTrainerItems();
    var learned = learnedDuaList();
    var total = items.length;
    var done = learned.length;
    var item = null;
    if (state.duaCardId != null) {
      var found = findDua(String(state.duaCardId));
      if (found && !duaIsLearned(found.id)) item = found;
    }
    if (!item) item = firstUnlearnedDua();
    state.duaCardId = item ? item.id : null;
    var percent = total ? Math.round(done * 100 / total) : 0;
    var cardHtml;
    if (!item) {
      if (!total) {
        cardHtml =
          '<div class="card name-cards-done">' +
            '<p class="name-title">Дуа загружаются…</p>' +
            '<p class="card-text muted">Если долго не появляются — проверьте интернет.</p>' +
          '</div>';
      } else {
        cardHtml =
          '<div class="card name-cards-done">' +
            '<p class="name-title">Все дуа выучены</p>' +
            '<p class="card-text muted">Вы отметили все дуа как выученные.</p>' +
          '</div>';
      }
    } else {
      cardHtml =
        '<div class="name-card-stage">' +
          '<button type="button" class="name-flip dua-flip" id="duaFlipCard" aria-label="Перевернуть карточку">' +
            '<span class="name-flip-inner' + (state.duaCardFlipped ? ' flipped' : '') + '">' +
              '<span class="name-flip-face name-flip-front dua-flip-face">' +
                '<span class="dua-flip-body">' +
                  '<span class="dua-flip-eyebrow">Перевод</span>' +
                  '<span class="dua-flip-translation">' + escBr(item.translation || '') + '</span>' +
                  '<span class="name-flip-hint">Нажмите, чтобы увидеть арабский текст</span>' +
                '</span>' +
              '</span>' +
              '<span class="name-flip-face name-flip-back dua-flip-face">' +
                '<span class="dua-flip-body">' +
                  '<span class="arabic dua-flip-arabic">' + escBr(item.arabic || '') + '</span>' +
                  (item.transcription ? '<span class="transcription dua-flip-transcription">' + escBr(item.transcription) + '</span>' : '') +
                '</span>' +
              '</span>' +
            '</span>' +
          '</button>' +
        '</div>' +
        '<div class="name-cards-actions">' +
          '<button type="button" class="btn" id="duaUnknownBtn">Не знаю</button>' +
          '<button type="button" class="btn gold" id="duaKnownBtn">Знаю</button>' +
        '</div>';
    }
    root.innerHTML =
      '<div class="view-head">' +
        '<button type="button" class="icon-btn plain" id="duaCardsBackBtn" aria-label="Назад">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</button>' +
        '<h1>Учить дуа</h1>' +
      '</div>' +
      '<div class="name-cards-progress">Выучено ' + esc(done) + ' из ' + esc(total) + '</div>' +
      '<div class="name-cards-track"><div class="name-cards-fill" style="width:' + percent + '%"></div></div>' +
      cardHtml;

    var back = document.getElementById('duaCardsBackBtn');
    if (back) {
      back.addEventListener('click', function () {
        state.duaCardFlipped = false;
        state.duaCardId = null;
        state.tab = 'duas';
        render();
      });
    }
    var flip = document.getElementById('duaFlipCard');
    if (flip) {
      flip.addEventListener('click', function () {
        state.duaCardFlipped = !state.duaCardFlipped;
        var inner = flip.querySelector('.name-flip-inner');
        if (inner) inner.classList.toggle('flipped', state.duaCardFlipped);
      });
    }
    var unknown = document.getElementById('duaUnknownBtn');
    if (unknown && item) {
      unknown.addEventListener('click', function () {
        var next = nextUnlearnedDua(item.id);
        state.duaCardId = next ? next.id : null;
        state.duaCardFlipped = false;
        render();
      });
    }
    var known = document.getElementById('duaKnownBtn');
    if (known && item) {
      known.addEventListener('click', function () {
        markDuaLearned(item.id);
        var next = nextUnlearnedDua(item.id);
        state.duaCardId = next ? next.id : null;
        state.duaCardFlipped = false;
        render();
      });
    }
  }

  // MARK: - My duas screen

  function normalizeMyDuas(value) {
    if (!Array.isArray(value)) return [];
    var out = [];
    for (var i = 0; i < value.length; i++) {
      var item = value[i];
      if (!item || typeof item.text !== 'string' || !item.text.trim()) continue;
      out.push({
        id: String(item.id || ('mydua_' + i)),
        text: item.text,
        transcription: typeof item.transcription === 'string' ? item.transcription : '',
        translation: typeof item.translation === 'string' ? item.translation : ''
      });
    }
    return out;
  }

  function loadMyDuas() {
    return normalizeMyDuas(storeGet('myDuas', []));
  }

  function findMyDua(id) {
    for (var i = 0; i < state.myDuas.length; i++) {
      if (state.myDuas[i] && state.myDuas[i].id === id) return state.myDuas[i];
    }
    return null;
  }

  function myDuaCardHtml(item) {
    return '<div class="card mydua-card">' +
      '<p class="card-text">' + escBr(item.text) + '</p>' +
      (item.transcription ? '<p class="transcription" style="margin:10px 0 0">' + escBr(item.transcription) + '</p>' : '') +
      (item.translation ? '<p class="card-text muted" style="margin-top:8px">' + escBr(item.translation) + '</p>' : '') +
      '<div class="card-actions">' +
        '<button type="button" class="btn small" data-mydua-edit="' + esc(item.id) + '">Изменить</button>' +
        '<button type="button" class="btn small mydua-delete-btn" data-mydua-delete="' + esc(item.id) + '">Удалить</button>' +
      '</div>' +
    '</div>';
  }

  function renderMyDuas(root) {
    var editing = state.myDuaFormOpen && state.myDuaEditingId ? findMyDua(state.myDuaEditingId) : null;
    var html =
      '<div class="view-head">' +
        '<button type="button" class="icon-btn plain" id="myDuasBackBtn" aria-label="Назад">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</button>' +
        '<h1>Мои дуа</h1>' +
      '</div>';
    if (state.myDuaFormOpen) {
      html +=
        '<div class="card mydua-form">' +
          '<p class="eyebrow">' + (editing ? 'Изменить дуа' : 'Новое дуа') + '</p>' +
          '<label class="mydua-label" for="myDuaText">Дуа</label>' +
          '<textarea id="myDuaText" class="search-input mydua-input" rows="3" placeholder="Текст дуа">' + esc(editing ? editing.text : '') + '</textarea>' +
          '<label class="mydua-label" for="myDuaTranscription">Как читать</label>' +
          '<textarea id="myDuaTranscription" class="search-input mydua-input" rows="2" placeholder="Необязательно">' + esc(editing ? editing.transcription : '') + '</textarea>' +
          '<label class="mydua-label" for="myDuaTranslation">Перевод</label>' +
          '<textarea id="myDuaTranslation" class="search-input mydua-input" rows="2" placeholder="Необязательно">' + esc(editing ? editing.translation : '') + '</textarea>' +
          '<div class="card-actions">' +
            '<button type="button" class="btn gold" id="myDuaSaveBtn">Сохранить</button>' +
            '<button type="button" class="btn" id="myDuaCancelBtn">Отмена</button>' +
          '</div>' +
        '</div>';
    } else {
      var listHtml = '';
      for (var i = 0; i < state.myDuas.length; i++) {
        listHtml += myDuaCardHtml(state.myDuas[i]);
      }
      if (!listHtml) {
        listHtml = '<div class="empty">Пока нет своих дуа. Нажмите «Добавить дуа», чтобы записать первое.</div>';
      }
      html +=
        '<button type="button" class="btn gold myduas-add-btn" id="myDuasAddBtn">Добавить дуа</button>' +
        '<div id="myDuasList" class="list">' + listHtml + '</div>';
    }
    root.innerHTML = html;

    var back = document.getElementById('myDuasBackBtn');
    if (back) {
      back.addEventListener('click', function () {
        if (state.myDuaFormOpen) {
          state.myDuaFormOpen = false;
          state.myDuaEditingId = null;
        } else {
          state.tab = 'duas';
        }
        render();
      });
    }
    if (state.myDuaFormOpen) {
      var saveBtn = document.getElementById('myDuaSaveBtn');
      if (saveBtn) saveBtn.addEventListener('click', saveMyDuaForm);
      var cancelBtn = document.getElementById('myDuaCancelBtn');
      if (cancelBtn) {
        cancelBtn.addEventListener('click', function () {
          state.myDuaFormOpen = false;
          state.myDuaEditingId = null;
          render();
        });
      }
      var textInput = document.getElementById('myDuaText');
      if (textInput) textInput.focus();
      return;
    }
    var addBtn = document.getElementById('myDuasAddBtn');
    if (addBtn) {
      addBtn.addEventListener('click', function () {
        state.myDuaFormOpen = true;
        state.myDuaEditingId = null;
        render();
      });
    }
    var list = document.getElementById('myDuasList');
    if (!list) return;
    var editButtons = list.querySelectorAll('[data-mydua-edit]');
    for (var e = 0; e < editButtons.length; e++) {
      editButtons[e].addEventListener('click', function (event) {
        state.myDuaFormOpen = true;
        state.myDuaEditingId = event.currentTarget.getAttribute('data-mydua-edit');
        render();
      });
    }
    var deleteButtons = list.querySelectorAll('[data-mydua-delete]');
    for (var d = 0; d < deleteButtons.length; d++) {
      deleteButtons[d].addEventListener('click', function (event) {
        var id = event.currentTarget.getAttribute('data-mydua-delete');
        if (!window.confirm('Удалить это дуа?')) return;
        var next = [];
        for (var j = 0; j < state.myDuas.length; j++) {
          if (state.myDuas[j].id !== id) next.push(state.myDuas[j]);
        }
        state.myDuas = next;
        storeSet('myDuas', next);
        render();
      });
    }
  }

  function saveMyDuaForm() {
    var textEl = document.getElementById('myDuaText');
    var transcriptionEl = document.getElementById('myDuaTranscription');
    var translationEl = document.getElementById('myDuaTranslation');
    var text = textEl ? String(textEl.value || '').trim() : '';
    if (!text) {
      toast('Введите текст дуа');
      if (textEl) textEl.focus();
      return;
    }
    var transcription = transcriptionEl ? String(transcriptionEl.value || '').trim() : '';
    var translation = translationEl ? String(translationEl.value || '').trim() : '';
    var list = state.myDuas.slice();
    var saved = false;
    if (state.myDuaEditingId) {
      for (var i = 0; i < list.length; i++) {
        if (list[i].id === state.myDuaEditingId) {
          list[i] = { id: list[i].id, text: text, transcription: transcription, translation: translation };
          saved = true;
          break;
        }
      }
    }
    if (!saved) {
      list.push({
        id: 'mydua_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
        text: text,
        transcription: transcription,
        translation: translation
      });
    }
    state.myDuas = list;
    storeSet('myDuas', list);
    state.myDuaFormOpen = false;
    state.myDuaEditingId = null;
    render();
    toast('Сохранено');
  }

  function tasbihDefaultState() {
    var phrases = {};
    for (var i = 0; i < TASBIH_PHRASES.length; i++) {
      phrases[TASBIH_PHRASES[i].id] = { count: 0, target: 33 };
    }
    return { phrase: TASBIH_PHRASES[0].id, phrases: phrases, chain: false, chainCount: 0 };
  }

  function normalizeTasbih(value) {
    var result = tasbihDefaultState();
    if (!value || typeof value !== 'object') return result;
    if (!value.phrases && (typeof value.count === 'number' || typeof value.target === 'number')) {
      var legacyTarget = Number(value.target);
      var legacyCount = Math.max(0, Math.floor(Number(value.count) || 0));
      if (legacyTarget === 100) {
        result.chain = true;
        result.chainCount = legacyCount >= 100 ? 0 : legacyCount;
      } else {
        result.phrases[result.phrase] = { count: legacyCount, target: legacyTarget === 99 ? 99 : 33 };
      }
      return result;
    }
    if (typeof value.phrase === 'string' && result.phrases[value.phrase]) {
      result.phrase = value.phrase;
    }
    if (value.phrases && typeof value.phrases === 'object') {
      for (var i = 0; i < TASBIH_PHRASES.length; i++) {
        var id = TASBIH_PHRASES[i].id;
        var src = value.phrases[id];
        if (!src || typeof src !== 'object') continue;
        result.phrases[id] = {
          count: Math.max(0, Math.floor(Number(src.count) || 0)),
          target: Number(src.target) === 99 ? 99 : 33
        };
      }
    }
    result.chain = !!value.chain;
    result.chainCount = Math.max(0, Math.floor(Number(value.chainCount) || 0));
    if (result.chainCount >= 100) result.chainCount = 0;
    return result;
  }

  function tasbihPhraseLabel(id) {
    for (var i = 0; i < TASBIH_PHRASES.length; i++) {
      if (TASBIH_PHRASES[i].id === id) return TASBIH_PHRASES[i].label;
    }
    return TASBIH_PHRASES[0].label;
  }

  function tasbihCurrent() {
    var id = state.tasbih.phrase;
    if (!state.tasbih.phrases || !state.tasbih.phrases[id]) id = TASBIH_PHRASES[0].id;
    var entry = state.tasbih.phrases[id];
    return {
      id: id,
      label: tasbihPhraseLabel(id),
      count: Math.max(0, Number(entry.count) || 0),
      target: Number(entry.target) === 99 ? 99 : 33
    };
  }

  function tasbihChainState(count) {
    var sizes = [33, 33, 34];
    var offsets = [0, 33, 66];
    var ids = [TASBIH_PHRASES[0].id, TASBIH_PHRASES[1].id, TASBIH_PHRASES[2].id];
    var phase = count < 33 ? 0 : (count < 66 ? 1 : 2);
    return {
      phase: phase,
      phraseId: ids[phase],
      shown: count - offsets[phase],
      phrase: tasbihPhraseLabel(ids[phase]),
      total: sizes[phase]
    };
  }

  function updateTasbihDom() {
    var chain = !!state.tasbih.chain;
    var chainCount = Math.max(0, Number(state.tasbih.chainCount) || 0);
    var data = chain ? tasbihChainState(chainCount) : null;
    var current = chain ? null : tasbihCurrent();
    var shown = chain ? data.shown : current.count;
    var phrase = chain ? data.phrase : current.label;
    var frac = chain ? data.shown / data.total : Math.min(1, current.count / current.target);
    var activeId = chain ? data.phraseId : current.id;
    var countEl = document.getElementById('tasbihCount');
    if (countEl) {
      countEl.textContent = String(shown);
      countEl.classList.remove('bump');
      void countEl.offsetWidth;
      countEl.classList.add('bump');
    }
    var phraseEl = document.getElementById('tasbihPhrase');
    if (phraseEl) phraseEl.textContent = phrase;
    var ring = document.getElementById('tasbihRing');
    if (ring) ring.style.strokeDashoffset = String(TASBIH_LENGTH * (1 - Math.max(0, Math.min(1, frac))));
    var chips = document.querySelectorAll('#tasbihChips [data-tasbih-phrase]');
    for (var c = 0; c < chips.length; c++) {
      chips[c].classList.toggle('active', chips[c].getAttribute('data-tasbih-phrase') === activeId);
    }
    if (chain) {
      var phases = document.querySelectorAll('#tasbihPhases [data-phase]');
      for (var i = 0; i < phases.length; i++) {
        phases[i].classList.toggle('active', Number(phases[i].getAttribute('data-phase')) === data.phase);
      }
    }
  }

  function renderTasbih(root) {
    state.tasbih = normalizeTasbih(state.tasbih);
    var chain = !!state.tasbih.chain;
    var chainCount = Math.max(0, Number(state.tasbih.chainCount) || 0);
    if (chain && chainCount >= 100) chainCount = 0;
    state.tasbih.chainCount = chainCount;
    var current = tasbihCurrent();
    var target = current.target;
    var count = current.count;
    var data = chain ? tasbihChainState(chainCount) : null;
    var shown = chain ? data.shown : count;
    var phrase = chain ? data.phrase : current.label;
    var frac = chain ? data.shown / data.total : Math.min(1, count / target);
    var activeId = chain ? data.phraseId : current.id;
    var segmentTarget = chain ? 0 : target;
    var chipsHtml = '';
    for (var t = 0; t < TASBIH_PHRASES.length; t++) {
      var chip = TASBIH_PHRASES[t];
      chipsHtml += '<button type="button" class="tasbih-chip' + (chip.id === activeId ? ' active' : '') + '" data-tasbih-phrase="' + esc(chip.id) + '">' + esc(chip.label) + '</button>';
    }
    var phasesHtml = '';
    if (chain) {
      var sizes = [33, 33, 34];
      phasesHtml = '<span class="tasbih-phases" id="tasbihPhases">';
      for (var p = 0; p < sizes.length; p++) {
        phasesHtml += '<span class="tasbih-phase' + (p === data.phase ? ' active' : '') +
          '" data-phase="' + p + '">×' + sizes[p] + '</span>';
      }
      phasesHtml += '</span>';
    }
    root.innerHTML =
      '<div class="tasbih-wrap">' +
        '<div class="tasbih-chips" id="tasbihChips">' + chipsHtml + '</div>' +
        '<div class="segmented">' +
          '<button type="button" data-target="33" class="' + (segmentTarget === 33 ? 'active' : '') + '">33</button>' +
          '<button type="button" data-target="99" class="' + (segmentTarget === 99 ? 'active' : '') + '">99</button>' +
        '</div>' +
        '<button type="button" class="tasbih-circle" id="tasbihTap" aria-label="Увеличить счёт">' +
          '<svg class="tasbih-ring" viewBox="0 0 260 260" aria-hidden="true">' +
            '<circle cx="130" cy="130" r="' + TASBIH_RADIUS + '" fill="none" stroke="rgba(233,195,117,0.14)" stroke-width="7"></circle>' +
            '<circle class="tasbih-progress" id="tasbihRing" cx="130" cy="130" r="' + TASBIH_RADIUS + '" stroke-dasharray="' + TASBIH_LENGTH + '" stroke-dashoffset="' + (TASBIH_LENGTH * (1 - Math.max(0, Math.min(1, frac)))) + '"></circle>' +
          '</svg>' +
          '<span class="tasbih-inner">' +
            '<span class="tasbih-count" id="tasbihCount">' + shown + '</span>' +
            '<span class="tasbih-label" id="tasbihPhrase">' + esc(phrase) + '</span>' +
            phasesHtml +
          '</span>' +
        '</button>' +
        '<button type="button" class="btn' + (chain ? ' gold' : '') + '" id="tasbihAfterBtn" style="width:100%">После намаза · 33 / 33 / 34</button>' +
        '<button type="button" class="btn" id="tasbihReset">Сбросить</button>' +
      '</div>';

    var tap = document.getElementById('tasbihTap');
    tap.addEventListener('click', function () {
      if (state.tasbih.chain) {
        var next = state.tasbih.chainCount + 1;
        if (next >= 100) next = 0;
        state.tasbih.chainCount = next;
        if (next === 0 || next === 33 || next === 66) {
          if (navigator.vibrate) navigator.vibrate(60);
        }
      } else {
        var cur = tasbihCurrent();
        var entry = state.tasbih.phrases[cur.id];
        entry.count += 1;
        if (entry.count === entry.target) {
          if (navigator.vibrate) navigator.vibrate(60);
        }
      }
      storeSet('tasbih', state.tasbih);
      updateTasbihDom();
    });

    var reset = document.getElementById('tasbihReset');
    reset.addEventListener('click', function () {
      if (state.tasbih.chain) {
        state.tasbih.chainCount = 0;
      } else {
        var cur = tasbihCurrent();
        state.tasbih.phrases[cur.id].count = 0;
      }
      storeSet('tasbih', state.tasbih);
      render();
    });

    var afterBtn = document.getElementById('tasbihAfterBtn');
    if (afterBtn) {
      afterBtn.addEventListener('click', function () {
        state.tasbih.chain = true;
        state.tasbih.chainCount = 0;
        storeSet('tasbih', state.tasbih);
        render();
      });
    }

    var phraseButtons = root.querySelectorAll('[data-tasbih-phrase]');
    for (var b = 0; b < phraseButtons.length; b++) {
      phraseButtons[b].addEventListener('click', function (event) {
        var id = event.currentTarget.getAttribute('data-tasbih-phrase');
        if (!id || !state.tasbih.phrases[id]) return;
        state.tasbih.phrase = id;
        state.tasbih.chain = false;
        storeSet('tasbih', state.tasbih);
        render();
      });
    }

    var choices = root.querySelectorAll('[data-target]');
    for (var i = 0; i < choices.length; i++) {
      choices[i].addEventListener('click', function (event) {
        var value = Number(event.currentTarget.getAttribute('data-target'));
        var cur = tasbihCurrent();
        state.tasbih.phrases[cur.id].target = value === 99 ? 99 : 33;
        state.tasbih.chain = false;
        storeSet('tasbih', state.tasbih);
        render();
      });
    }
  }

  // MARK: - Favorites screen

  function renderFavorites(root) {
    root.innerHTML =
      '<div class="view-head">' +
        '<button type="button" class="icon-btn plain" id="favBackBtn" aria-label="Назад">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</button>' +
        '<h1>Избранное</h1>' +
      '</div>' +
      '<input id="favSearch" class="search-input" type="search" placeholder="Поиск по избранному" value="' + esc(state.favQuery) + '" autocomplete="off">' +
      '<div class="segmented" style="align-self:center">' +
        '<button type="button" data-fav-mode="hadiths" class="' + (state.favMode === 'hadiths' ? 'active' : '') + '">Хадисы</button>' +
        '<button type="button" data-fav-mode="duas" class="' + (state.favMode === 'duas' ? 'active' : '') + '">Дуа</button>' +
        '<button type="button" data-fav-mode="names" class="' + (state.favMode === 'names' ? 'active' : '') + '">Имена</button>' +
      '</div>' +
      '<div id="favList" class="list"></div>';

    var back = document.getElementById('favBackBtn');
    if (back) {
      back.addEventListener('click', function () {
        state.tab = state.prevTab || 'prayer';
        render();
      });
    }
    var search = document.getElementById('favSearch');
    if (search) {
      search.addEventListener('input', function (event) {
        state.favQuery = event.target.value;
        renderFavoritesList();
      });
    }
    var modes = root.querySelectorAll('[data-fav-mode]');
    for (var i = 0; i < modes.length; i++) {
      modes[i].addEventListener('click', function (event) {
        var mode = event.currentTarget.getAttribute('data-fav-mode');
        if (mode === state.favMode) return;
        state.favMode = mode === 'duas' ? 'duas' : (mode === 'names' ? 'names' : 'hadiths');
        render();
      });
    }
    renderFavoritesList();
  }

  function renderFavoritesList() {
    var list = document.getElementById('favList');
    if (!list) return;
    var query = norm(state.favQuery);
    var html = '';
    if (state.favMode === 'names') {
      var nameFavs = getNameFavs();
      for (var nf = 0; nf < nameFavs.length; nf++) {
        var nameItem = findName(nameFavs[nf]);
        if (!nameItem) continue;
        var nameHaystack = norm([nameItem.name, nameItem.meaning, nameItem.arabic, String(nameItem.n)].join(' '));
        if (query && nameHaystack.indexOf(query) === -1) continue;
        html +=
          '<div class="card name-card">' +
            '<div class="name-head">' +
              '<span class="name-number">' + esc(nameItem.n) + '</span>' +
              '<span class="arabic name-arabic">' + esc(nameItem.arabic || '') + '</span>' +
            '</div>' +
            '<p class="name-title">' + esc(nameItem.name || '') + '</p>' +
            '<p class="card-text muted">' + esc(nameItem.meaning || '') + '</p>' +
            '<div class="card-actions">' +
              (nameItem.audio ? listenButton('name:' + nameItem.n) : '') +
              '<button type="button" class="btn small" data-fav-name-share="' + esc(nameItem.n) + '">' + ICONS.story + '<span>Поделиться</span></button>' +
              '<button type="button" class="icon-btn favorite-btn active" data-fav-name-remove="' + esc(nameItem.n) + '" aria-label="Убрать из избранного">' + ICONS.heartFill + '</button>' +
            '</div>' +
          '</div>';
      }
      if (!html) {
        html = '<div class="empty">' + (query
          ? 'Ничего не найдено.'
          : 'Здесь появятся имена Аллаха, отмеченные сердечком. Отмечайте их на экране «99 имён Аллаха».') + '</div>';
      }
    } else if (state.favMode === 'duas') {
      var favIds = getDuaFavs();
      for (var f = 0; f < favIds.length; f++) {
        var dua = findDua(favIds[f]);
        if (!dua) continue;
        var haystack = norm([dua.translation, dua.transcription, dua.source].join(' '));
        if (query && haystack.indexOf(query) === -1) continue;
        html +=
          '<div class="card">' +
            duaToggleHtml(dua) +
            '<p class="card-text">' + esc(dua.translation || '') + '</p>' +
            (dua.source ? '<p class="card-source">' + esc(dua.source) + '</p>' : '') +
            '<div class="card-actions">' +
              (duaHasAudio(dua) ? listenButton('dua:' + dua.id) : '') +
              '<button type="button" class="btn small" data-fav-dua-share="' + esc(dua.id) + '">' + ICONS.story + '<span>Поделиться</span></button>' +
              '<button type="button" class="btn small" data-fav-dua-copy="' + esc(dua.id) + '">' + ICONS.copy + '<span>Копировать</span></button>' +
              '<button type="button" class="icon-btn favorite-btn active" data-fav-dua-remove="' + esc(dua.id) + '" aria-label="Убрать из избранного">' + ICONS.heartFill + '</button>' +
            '</div>' +
          '</div>';
      }
      if (!html) {
        html = '<div class="empty">' + (query
          ? 'Ничего не найдено.'
          : 'Здесь появятся дуа, отмеченные сердечком. Отмечайте их на экране «Дуа».') + '</div>';
      }
    } else {
      var favs = getHadithFavs();
      for (var i = 0; i < favs.length; i++) {
        var text = favs[i];
        var index = state.hadiths.indexOf(text);
        if (index === -1) continue;
        if (query && norm(text).indexOf(query) === -1) continue;
        var extra = state.extras[index];
        var extraHtml = '';
        if (extra) {
          extraHtml = '<p class="arabic">' + esc(extra.arabic) + '</p>' +
            '<p class="transcription">' + esc(extra.transcription) + '</p>' +
            '<p class="eyebrow" style="margin-top:0">' + esc(extra.note) + '</p>';
        }
        html +=
          '<div class="card">' +
            extraHtml +
            '<p class="card-text">' + esc(text) + '</p>' +
            '<p class="card-source">' + esc(hadithSource(text)) + '</p>' +
            '<div class="card-actions">' +
              (hadithHasAudio(index) ? listenButton('hadith:' + index) : '') +
              '<button type="button" class="btn small" data-fav-share="' + index + '">' + ICONS.story + '<span>Поделиться</span></button>' +
              '<button type="button" class="btn small" data-fav-hadith-copy="' + index + '">' + ICONS.copy + '<span>Копировать</span></button>' +
              '<button type="button" class="icon-btn favorite-btn active" data-fav-remove="' + index + '" aria-label="Убрать из избранного">' + ICONS.heartFill + '</button>' +
            '</div>' +
          '</div>';
      }
      if (!html) {
        html = '<div class="empty">' + (query
          ? 'Ничего не найдено.'
          : 'Здесь появятся хадисы, отмеченные сердечком. Отмечайте их на экране «Хадисы».') + '</div>';
      }
    }
    list.innerHTML = html;
    bindListenButtons(list);
    bindDuaToggles(list, renderFavoritesList);

    var hadithShares = list.querySelectorAll('[data-fav-share]');
    for (var s = 0; s < hadithShares.length; s++) {
      hadithShares[s].addEventListener('click', function (event) {
        var index = Number(event.currentTarget.getAttribute('data-fav-share'));
        var value = state.hadiths[index];
        if (!value) return;
        shareStory('hadith', { text: value, index: index });
      });
    }
    var hadithCopies = list.querySelectorAll('[data-fav-hadith-copy]');
    for (var hcp = 0; hcp < hadithCopies.length; hcp++) {
      hadithCopies[hcp].addEventListener('click', function (event) {
        var index = Number(event.currentTarget.getAttribute('data-fav-hadith-copy'));
        var value = state.hadiths[index];
        if (!value) return;
        copyText(hadithCopyText(index, value));
      });
    }
    var hadithRemoves = list.querySelectorAll('[data-fav-remove]');
    for (var r = 0; r < hadithRemoves.length; r++) {
      hadithRemoves[r].addEventListener('click', function (event) {
        var index = Number(event.currentTarget.getAttribute('data-fav-remove'));
        var value = state.hadiths[index];
        if (!value) return;
        toggleHadithFav(value);
        renderFavoritesList();
      });
    }
    var duaShares = list.querySelectorAll('[data-fav-dua-share]');
    for (var ds = 0; ds < duaShares.length; ds++) {
      duaShares[ds].addEventListener('click', function (event) {
        var dua = findDua(event.currentTarget.getAttribute('data-fav-dua-share'));
        if (!dua) return;
        shareStory('dua', dua);
      });
    }
    var duaCopies = list.querySelectorAll('[data-fav-dua-copy]');
    for (var dcp = 0; dcp < duaCopies.length; dcp++) {
      duaCopies[dcp].addEventListener('click', function (event) {
        var dua = findDua(event.currentTarget.getAttribute('data-fav-dua-copy'));
        if (!dua) return;
        copyText(duaCopyText(dua));
      });
    }
    var duaRemoves = list.querySelectorAll('[data-fav-dua-remove]');
    for (var dr = 0; dr < duaRemoves.length; dr++) {
      duaRemoves[dr].addEventListener('click', function (event) {
        var id = event.currentTarget.getAttribute('data-fav-dua-remove');
        var favs = getDuaFavs();
        var index = favs.indexOf(id);
        if (index !== -1) {
          favs.splice(index, 1);
          storeSet('duaFavs', favs);
        }
        renderFavoritesList();
      });
    }
    var nameShares = list.querySelectorAll('[data-fav-name-share]');
    for (var nsh = 0; nsh < nameShares.length; nsh++) {
      nameShares[nsh].addEventListener('click', function (event) {
        var name = findName(Number(event.currentTarget.getAttribute('data-fav-name-share')));
        if (!name) return;
        shareStory('name', name);
      });
    }
    var nameRemoves = list.querySelectorAll('[data-fav-name-remove]');
    for (var nr = 0; nr < nameRemoves.length; nr++) {
      nameRemoves[nr].addEventListener('click', function (event) {
        var n = Number(event.currentTarget.getAttribute('data-fav-name-remove'));
        if (!n) return;
        toggleNameFav(n);
        renderFavoritesList();
      });
    }
  }

  // MARK: - Quran screen

  var QURAN_RECITERS = [
    { id: 'Alafasy_128kbps', name: 'Мишари Рашид аль-Афаси' },
    { id: 'Abdul_Basit_Murattal_64kbps', name: 'Абдул-Басит Абдус-Самад' },
    { id: 'Husary_128kbps', name: 'Махмуд Халиль аль-Хусари' },
    { id: 'Minshawy_Murattal_128kbps', name: 'Мухаммад Сиддик аль-Миншави' },
    { id: 'Abdurrahmaan_As-Sudais_64kbps', name: 'Абдуррахман ас-Судейс' },
    { id: 'Saood_ash-Shuraym_128kbps', name: 'Сауд аш-Шурайм' }
  ];

  var QURAN_BASMALA = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';

  var QURAN_TRANSLIT_MAP = {
    'kh': 'х', 'gh': 'г', 'sh': 'ш', 'ch': 'ч', 'th': 'с', 'dh': 'з', 'zh': 'ж', 'wh': 'в', 'ts': 'ц',
    'aa': 'а', 'ee': 'и', 'oo': 'у', 'ii': 'и', 'ay': 'ай', 'aw': 'ау',
    'a': 'а', 'b': 'б', 'c': 'к', 'd': 'д', 'e': 'и', 'f': 'ф', 'g': 'г', 'h': 'х', 'i': 'и',
    'j': 'дж', 'k': 'к', 'l': 'л', 'm': 'м', 'n': 'н', 'o': 'о', 'p': 'п', 'q': 'к', 'r': 'р',
    's': 'с', 't': 'т', 'u': 'у', 'v': 'в', 'w': 'в', 'x': 'кс', 'y': 'й', 'z': 'з',
    '`': '‘', "'": "'"
  };

  var quranIndexPromise = null;
  var quranTextPromise = null;
  var QURAN_AUDIO_CACHE = 'yahya-quran-audio-v1';
  var quranAudioState = { active: false, surah: 0, ayah: 0, el: null, repeat: false, surahRepeat: false, surahRepeatLimit: 0, surahRepeatRemaining: 0, objectUrl: '', token: 0 };
  var quranSleepState = { endsAt: 0, endTimer: 0, tickTimer: 0, fadeInterval: 0, fading: false, fadeStep: 0, fadeSteps: 25, fadeStartVol: 1 };
  var quranDownloadJob = null;
  var quranDownloaded = {};
  var quranSurahSearch = { open: false, surah: 0, query: '', matches: [], index: -1 };
  var quranScrollHandler = null;
  var quranScrollTimer = 0;

  function quranCyrillic(text) {
    var input = String(text || '');
    var out = '';
    var i = 0;
    while (i < input.length) {
      var pair = input.substr(i, 2).toLowerCase();
      var key = '';
      if (pair.length === 2 && QURAN_TRANSLIT_MAP[pair]) key = pair;
      else {
        var single = input.charAt(i).toLowerCase();
        if (QURAN_TRANSLIT_MAP[single]) key = single;
      }
      if (!key) {
        out += input.charAt(i);
        i += 1;
        continue;
      }
      var value = QURAN_TRANSLIT_MAP[key];
      if (/[A-Z]/.test(input.charAt(i))) {
        value = value.charAt(0).toUpperCase() + value.slice(1);
      }
      out += value;
      i += key.length;
    }
    return out;
  }

  function getQuranLastRead() {
    var value = state.quranLastRead;
    if (!value || typeof value !== 'object') return null;
    var surah = Number(value.surah);
    var ayah = Number(value.ayah);
    if (!(surah >= 1 && surah <= 114)) return null;
    if (!(ayah >= 1 && ayah <= 286)) ayah = 1;
    return { surah: Math.floor(surah), ayah: Math.floor(ayah) };
  }

  function saveQuranLastRead(surah, ayah) {
    surah = Number(surah);
    ayah = Math.floor(Number(ayah));
    if (!(surah >= 1 && surah <= 114) || !(ayah >= 1)) return;
    var current = getQuranLastRead();
    if (current && current.surah === surah && current.ayah === ayah) return;
    state.quranLastRead = { surah: surah, ayah: ayah };
    storeSet('quranLastRead', state.quranLastRead);
  }

  function ayahCountLabel(count) {
    var num = Math.abs(Number(count) || 0);
    var mod100 = num % 100;
    var mod10 = num % 10;
    if (mod100 > 10 && mod100 < 20) return num + ' аятов';
    if (mod10 === 1) return num + ' аят';
    if (mod10 >= 2 && mod10 <= 4) return num + ' аята';
    return num + ' аятов';
  }

  function currentQuranReciter() {
    for (var i = 0; i < QURAN_RECITERS.length; i++) {
      if (QURAN_RECITERS[i].id === state.quranReciter) return state.quranReciter;
    }
    return QURAN_RECITERS[0].id;
  }

  function currentQuranFontSize() {
    var size = Number(state.quranFontSize);
    if (!isFinite(size)) size = 30;
    if (size < 22) size = 22;
    if (size > 44) size = 44;
    return Math.round(size);
  }

  function normalizeQuranSpeed(value) {
    var speed = Number(value);
    for (var i = 0; i < QURAN_SPEEDS.length; i++) {
      if (Math.abs(QURAN_SPEEDS[i] - speed) < 0.001) return QURAN_SPEEDS[i];
    }
    return 1;
  }

  function currentQuranSpeed() {
    return normalizeQuranSpeed(state.quranSpeed);
  }

  function setQuranSpeed(value) {
    var speed = normalizeQuranSpeed(value);
    state.quranSpeed = speed;
    storeSet('quranSpeed', speed);
    if (quranAudioState.el) {
      try { quranAudioState.el.playbackRate = speed; } catch (e) {}
    }
    var options = document.querySelectorAll('[data-quran-speed]');
    for (var i = 0; i < options.length; i++) {
      var selected = Number(options[i].getAttribute('data-quran-speed')) === speed;
      options[i].classList.toggle('active', selected);
      options[i].setAttribute('aria-pressed', selected ? 'true' : 'false');
    }
  }

  function findQuranSurahMeta(n) {
    n = Number(n);
    for (var i = 0; i < state.quranSurahs.length; i++) {
      if (Number(state.quranSurahs[i].n) === n) return state.quranSurahs[i];
    }
    return null;
  }

  function normalizeArabicDigits(value) {
    return String(value == null ? '' : value)
      .replace(/[٠-٩]/g, function (d) { return String(d.charCodeAt(0) - 1632); })
      .replace(/[۰-۹]/g, function (d) { return String(d.charCodeAt(0) - 1776); });
  }

  function parseQuranRef(value) {
    var text = normalizeArabicDigits(value).trim();
    var match = text.match(/^(\d{1,3})\s*[:：]\s*(\d{1,3})$/);
    if (!match) return null;
    var surah = Number(match[1]);
    var ayah = Number(match[2]);
    if (!(surah >= 1 && surah <= 114) || !(ayah >= 1)) return null;
    return { surah: surah, ayah: ayah };
  }

  function quranAyahCount(surah) {
    var meta = findQuranSurahMeta(surah);
    if (meta && Number(meta.ayahs) > 0) return Number(meta.ayahs);
    var chapter = state.quranData && state.quranData.chapters ? state.quranData.chapters[surah] : null;
    if (chapter && Number(chapter.count) > 0) return Number(chapter.count);
    return 0;
  }

  function openQuranRef(ref) {
    if (!ref) return;
    var count = quranAyahCount(ref.surah);
    if (count && ref.ayah > count) return;
    state.tab = 'quran';
    state.quranSurah = null;
    state.quranAyah = null;
    openQuranSurah(ref.surah, ref.ayah);
  }

  function defaultQuranReadingPlan() {
    return { surah: 1, perDay: 5, day: 1, completed: [], configured: false };
  }

  function normalizeQuranReadingPlan(value) {
    var plan = defaultQuranReadingPlan();
    if (value && typeof value === 'object') {
      var surah = Number(value.surah);
      if (surah >= 1 && surah <= 114) plan.surah = Math.floor(surah);
      var perDay = Number(value.perDay);
      if (perDay === 5 || perDay === 10 || perDay === 20) plan.perDay = perDay;
      var day = Number(value.day);
      if (day >= 1) plan.day = Math.floor(day);
      if (Array.isArray(value.completed)) {
        var list = [];
        for (var i = 0; i < value.completed.length; i++) {
          var d = Math.floor(Number(value.completed[i]));
          if (d >= 1 && list.indexOf(d) === -1) list.push(d);
        }
        list.sort(function (a, b) { return a - b; });
        plan.completed = list;
      }
      if (value.configured === true) plan.configured = true;
      else if (value.configured === false) plan.configured = false;
      else plan.configured = plan.surah !== 1 || plan.perDay !== 5 || plan.day !== 1 || plan.completed.length > 0;
    }
    return plan;
  }

  function saveQuranReadingPlan() {
    storeSet('quranReadingPlan', state.quranReadingPlan);
  }

  function quranPlanDayWord(num) {
    var n = Math.abs(Number(num) || 0);
    var mod100 = n % 100;
    var mod10 = n % 10;
    if (mod100 > 10 && mod100 < 20) return 'дней';
    if (mod10 === 1) return 'день';
    if (mod10 >= 2 && mod10 <= 4) return 'дня';
    return 'дней';
  }

  function quranPlanTotalDays(meta, perDay) {
    var ayahs = Number(meta && meta.ayahs) || 0;
    if (!(ayahs > 0) || !(perDay > 0)) return 0;
    return Math.ceil(ayahs / perDay);
  }

  function quranPlanRange(meta, perDay, day) {
    var total = Number(meta && meta.ayahs) || 0;
    var from = (day - 1) * perDay + 1;
    var to = Math.min(day * perDay, total);
    return { from: from, to: to };
  }

  function quranPlanRangeLabel(range) {
    if (!range || !(range.from > 0)) return '';
    return range.from === range.to ? ('Аят ' + range.from) : ('Аяты ' + range.from + '–' + range.to);
  }

  function syncQuranReadingPlan(meta) {
    var plan = state.quranReadingPlan;
    var totalDays = quranPlanTotalDays(meta, plan.perDay);
    var changed = false;
    if (Number(plan.surah) !== Number(meta.n)) {
      plan.surah = Number(meta.n);
      changed = true;
    }
    var clean = [];
    for (var i = 0; i < plan.completed.length; i++) {
      var d = Number(plan.completed[i]);
      if (d >= 1 && d <= totalDays && clean.indexOf(d) === -1) clean.push(d);
      else changed = true;
    }
    clean.sort(function (a, b) { return a - b; });
    if (clean.length !== plan.completed.length) changed = true;
    plan.completed = clean;
    if (!(plan.day >= 1 && plan.day <= totalDays)) {
      plan.day = 1;
      changed = true;
    }
    if (plan.completed.indexOf(plan.day) !== -1) {
      var next = 0;
      for (var day = 1; day <= totalDays; day++) {
        if (plan.completed.indexOf(day) === -1) { next = day; break; }
      }
      if (next && next !== plan.day) {
        plan.day = next;
        changed = true;
      }
    }
    if (changed) saveQuranReadingPlan();
    return totalDays;
  }

  function normalizeQuranNotes(value) {
    var notes = {};
    if (!value || typeof value !== 'object' || Array.isArray(value)) return notes;
    for (var key in value) {
      if (!Object.prototype.hasOwnProperty.call(value, key)) continue;
      if (!/^\d{1,3}:\d{1,3}$/.test(key)) continue;
      var text = String(value[key] == null ? '' : value[key]).trim().slice(0, 500);
      if (text) notes[key] = text;
    }
    return notes;
  }

  function quranNoteKey(surah, ayah) {
    return Number(surah) + ':' + Number(ayah);
  }

  function normalizeQuranBookmarks(value) {
    var out = [];
    if (!Array.isArray(value)) return out;
    for (var i = 0; i < value.length; i++) {
      var raw = String(value[i] == null ? '' : value[i]).trim();
      if (!/^\d{1,3}:\d{1,3}$/.test(raw)) continue;
      var parts = raw.split(':');
      var surah = Number(parts[0]);
      var ayah = Number(parts[1]);
      if (surah < 1 || surah > 114 || ayah < 1 || ayah > 286) continue;
      var key = surah + ':' + ayah;
      if (out.indexOf(key) === -1) out.push(key);
    }
    return out;
  }

  function normalizeQuranKhatm(value) {
    var out = [];
    if (!Array.isArray(value)) return out;
    for (var i = 0; i < value.length; i++) {
      var n = Math.floor(Number(value[i]));
      if (n >= 1 && n <= 114 && out.indexOf(n) === -1) out.push(n);
    }
    out.sort(function (a, b) { return a - b; });
    return out;
  }

  function saveQuranKhatm() {
    storeSet('quranKhatm', state.quranKhatm);
  }

  function normalizeQuranLearnedAyahs(value) {
    var out = [];
    if (!Array.isArray(value)) return out;
    for (var i = 0; i < value.length; i++) {
      var raw = String(value[i] == null ? '' : value[i]).trim();
      if (!/^\d{1,3}:\d{1,3}$/.test(raw)) continue;
      var parts = raw.split(':');
      var surah = Number(parts[0]);
      var ayah = Number(parts[1]);
      if (surah < 1 || surah > 114 || ayah < 1 || ayah > 286) continue;
      var key = surah + ':' + ayah;
      if (out.indexOf(key) === -1) out.push(key);
    }
    return out;
  }

  function isQuranAyahLearned(surah, ayah) {
    return state.quranLearnedAyahs.indexOf(quranBookmarkKey(surah, ayah)) !== -1;
  }

  function markQuranAyahLearned(surah, ayah) {
    var key = quranBookmarkKey(surah, ayah);
    if (state.quranLearnedAyahs.indexOf(key) === -1) {
      state.quranLearnedAyahs.push(key);
      storeSet('quranLearnedAyahs', state.quranLearnedAyahs);
    }
  }

  function quranSurahLearnedCount(surah, count) {
    var done = 0;
    for (var a = 1; a <= count; a++) {
      if (isQuranAyahLearned(surah, a)) done += 1;
    }
    return done;
  }

  function firstUnlearnedQuranAyah(surah, count) {
    for (var a = 1; a <= count; a++) {
      if (!isQuranAyahLearned(surah, a)) return a;
    }
    return 0;
  }

  function nextUnlearnedQuranAyah(surah, count, currentAyah) {
    if (!(count > 0)) return 0;
    for (var step = 1; step <= count; step++) {
      var a = ((Number(currentAyah) - 1 + step) % count) + 1;
      if (!isQuranAyahLearned(surah, a)) return a;
    }
    return 0;
  }

  function quranBookmarkKey(surah, ayah) {
    return Number(surah) + ':' + Number(ayah);
  }

  function isQuranBookmarked(surah, ayah) {
    return state.quranBookmarks.indexOf(quranBookmarkKey(surah, ayah)) !== -1;
  }

  function saveQuranBookmarks() {
    storeSet('quranBookmarks', state.quranBookmarks);
  }

  function toggleQuranBookmark(surah, ayah) {
    var key = quranBookmarkKey(surah, ayah);
    var index = state.quranBookmarks.indexOf(key);
    if (index === -1) state.quranBookmarks.push(key);
    else state.quranBookmarks.splice(index, 1);
    saveQuranBookmarks();
    return index === -1;
  }

  function updateQuranBookmarkDom(surah, ayah) {
    if (state.tab !== 'quran' || Number(state.quranSurah) !== Number(surah)) return;
    var card = document.getElementById('quran-ayah-' + ayah);
    if (!card) return;
    var marked = isQuranBookmarked(surah, ayah);
    card.classList.toggle('bookmarked', marked);
    var btn = card.querySelector('[data-quran-bookmark]');
    if (btn) {
      btn.classList.toggle('active', marked);
      btn.setAttribute('aria-pressed', marked ? 'true' : 'false');
      btn.setAttribute('aria-label', (marked ? 'Убрать из закладок аят ' : 'Добавить в закладки аят ') + surah + ':' + ayah);
    }
  }

  function quranNoteFor(surah, ayah) {
    var text = state.quranNotes[quranNoteKey(surah, ayah)];
    return typeof text === 'string' ? text : '';
  }

  function saveQuranNote(surah, ayah, text) {
    var key = quranNoteKey(surah, ayah);
    var value = String(text == null ? '' : text).slice(0, 500).trim();
    if (value) state.quranNotes[key] = value;
    else delete state.quranNotes[key];
    storeSet('quranNotes', state.quranNotes);
  }

  function closeQuranNoteSheet() {
    var sheet = document.getElementById('quranNoteSheet');
    if (sheet && sheet.parentNode) sheet.parentNode.removeChild(sheet);
  }

  function bindQuranNoteFrameButtons(container, surah) {
    if (!container) return;
    var edits = container.querySelectorAll('[data-quran-note-edit]');
    for (var i = 0; i < edits.length; i++) {
      edits[i].addEventListener('click', function (event) {
        var ayah = Number(event.currentTarget.getAttribute('data-quran-note-edit'));
        if (ayah >= 1) openQuranNoteSheet(surah, ayah);
      });
    }
    var dels = container.querySelectorAll('[data-quran-note-delete]');
    for (var j = 0; j < dels.length; j++) {
      dels[j].addEventListener('click', function (event) {
        var ayah = Number(event.currentTarget.getAttribute('data-quran-note-delete'));
        if (!(ayah >= 1)) return;
        saveQuranNote(surah, ayah, '');
        updateQuranNoteDom(surah, ayah);
      });
    }
  }

  function updateQuranNoteDom(surah, ayah) {
    if (state.tab !== 'quran' || Number(state.quranSurah) !== Number(surah)) return;
    var card = document.getElementById('quran-ayah-' + ayah);
    if (!card) return;
    var text = quranNoteFor(surah, ayah);
    var btn = card.querySelector('[data-quran-note]');
    if (btn) {
      btn.classList.toggle('active', !!text);
      btn.setAttribute('aria-pressed', text ? 'true' : 'false');
      btn.setAttribute('aria-label', (text ? 'Изменить заметку к аяту ' : 'Заметка к аяту ') + surah + ':' + ayah);
    }
    var old = card.querySelector('.quran-note');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    if (!text) return;
    var noteEl = document.createElement('div');
    noteEl.className = 'quran-note';
    noteEl.innerHTML =
      '<p class="quran-note-text">' + escBr(text) + '</p>' +
      '<div class="quran-note-actions">' +
        '<button type="button" class="btn small" data-quran-note-edit="' + ayah + '">Изменить</button>' +
        '<button type="button" class="btn small quran-note-delete" data-quran-note-delete="' + ayah + '">Удалить</button>' +
      '</div>';
    card.appendChild(noteEl);
    bindQuranNoteFrameButtons(noteEl, surah);
  }

  function openQuranNoteSheet(surah, ayah) {
    closeQuranNoteSheet();
    var existing = quranNoteFor(surah, ayah);
    var backdrop = document.createElement('div');
    backdrop.className = 'sheet-backdrop';
    backdrop.id = 'quranNoteSheet';
    backdrop.innerHTML =
      '<div class="sheet" role="dialog" aria-modal="true" aria-label="Заметка к аяту">' +
        '<div class="sheet-head"><h2>Заметка к аяту ' + esc(surah + ':' + ayah) + '</h2>' +
          '<button type="button" class="icon-btn" id="closeQuranNoteSheet" aria-label="Закрыть">✕</button>' +
        '</div>' +
        '<div class="sheet-body">' +
          '<textarea class="search-input quran-note-input" id="quranNoteText" maxlength="500" rows="5" placeholder="Ваша заметка к аяту">' + esc(existing) + '</textarea>' +
          '<p class="hint" style="padding:0">До 500 символов. Заметка сохраняется на этом устройстве.</p>' +
          '<button type="button" class="btn gold" id="quranNoteSaveBtn" style="width:100%">Сохранить</button>' +
          '<button type="button" class="btn" id="quranNoteCancelBtn" style="width:100%">Отмена</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(backdrop);
    backdrop.addEventListener('click', function (event) {
      if (event.target === backdrop) closeQuranNoteSheet();
    });
    var closeBtn = document.getElementById('closeQuranNoteSheet');
    if (closeBtn) closeBtn.addEventListener('click', closeQuranNoteSheet);
    var cancelBtn = document.getElementById('quranNoteCancelBtn');
    if (cancelBtn) cancelBtn.addEventListener('click', closeQuranNoteSheet);
    var textarea = document.getElementById('quranNoteText');
    if (textarea) {
      textarea.addEventListener('input', function () {
        if (textarea.value.length > 500) textarea.value = textarea.value.slice(0, 500);
      });
      textarea.focus();
    }
    var saveBtn = document.getElementById('quranNoteSaveBtn');
    if (saveBtn) {
      saveBtn.addEventListener('click', function () {
        saveQuranNote(surah, ayah, textarea ? textarea.value : '');
        closeQuranNoteSheet();
        updateQuranNoteDom(surah, ayah);
      });
    }
  }

  function quranAudioUrl(surah, ayah, reciterId) {
    return 'https://everyayah.com/data/' + (reciterId || currentQuranReciter()) + '/' + pad3(surah) + pad3(ayah) + '.mp3';
  }

  function quranAudioCacheSupported() {
    return typeof caches !== 'undefined' && caches && typeof caches.open === 'function';
  }

  function quranDownloadKey(surah, reciterId) {
    return Number(surah) + ':' + (reciterId || currentQuranReciter());
  }

  function checkQuranSurahCached(surah, count, reciterId) {
    if (!quranAudioCacheSupported()) return Promise.resolve(false);
    var id = reciterId || currentQuranReciter();
    return caches.open(QURAN_AUDIO_CACHE).then(function (cache) {
      return cache.keys();
    }).then(function (requests) {
      var present = {};
      for (var i = 0; i < requests.length; i++) present[requests[i].url] = true;
      for (var a = 1; a <= count; a++) {
        if (!present[quranAudioUrl(surah, a, id)]) return false;
      }
      return true;
    }).catch(function () {
      return false;
    });
  }

  function updateQuranDownloadButton() {
    var btn = document.getElementById('quranDownloadBtn');
    if (!btn) return;
    var label = btn.querySelector('span');
    if (!label) return;
    var removeBtn = document.getElementById('quranDownloadRemoveBtn');
    var surah = Number(state.quranSurah);
    var reciterId = currentQuranReciter();
    var job = quranDownloadJob;
    if (job && !job.cancelled && job.surah === surah && job.reciter === reciterId) {
      btn.disabled = true;
      btn.classList.remove('cached');
      label.textContent = 'аят ' + job.current + ' из ' + job.total;
      if (removeBtn) removeBtn.hidden = true;
      return;
    }
    var cached = !!quranDownloaded[quranDownloadKey(surah, reciterId)];
    btn.disabled = cached;
    btn.classList.toggle('cached', cached);
    label.textContent = cached ? 'Скачано' : 'Скачать озвучку';
    if (removeBtn) removeBtn.hidden = !cached;
  }

  function refreshQuranDownloadState(surah, count) {
    var reciterId = currentQuranReciter();
    var job = quranDownloadJob;
    if (job && !job.cancelled && job.surah === surah && job.reciter === reciterId) {
      updateQuranDownloadButton();
      return;
    }
    if (!quranAudioCacheSupported()) {
      quranDownloaded[quranDownloadKey(surah, reciterId)] = false;
      updateQuranDownloadButton();
      return;
    }
    checkQuranSurahCached(surah, count, reciterId).then(function (cached) {
      quranDownloaded[quranDownloadKey(surah, reciterId)] = cached;
      if (state.tab === 'quran' && Number(state.quranSurah) === Number(surah) && currentQuranReciter() === reciterId) {
        updateQuranDownloadButton();
      }
    });
  }

  function downloadQuranSurahAudio(surah, count) {
    var reciterId = currentQuranReciter();
    if (quranDownloadJob && !quranDownloadJob.cancelled) {
      if (quranDownloadJob.surah === surah && quranDownloadJob.reciter === reciterId) return;
      quranDownloadJob.cancelled = true;
      quranDownloadJob = null;
    }
    if (!quranAudioCacheSupported()) {
      toast('Скачивание не поддерживается этим браузером');
      return;
    }
    var job = { surah: surah, reciter: reciterId, total: count, current: 1, cancelled: false };
    quranDownloadJob = job;
    updateQuranDownloadButton();
    caches.open(QURAN_AUDIO_CACHE).then(function (cache) {
      var chain = Promise.resolve();
      for (var a = 1; a <= count; a++) {
        (function (ayah) {
          chain = chain.then(function () {
            if (job.cancelled) return;
            job.current = ayah;
            updateQuranDownloadButton();
            var url = quranAudioUrl(surah, ayah, reciterId);
            return fetch(url).then(function (res) {
              if (!res.ok) throw new Error('bad status');
              if (job.cancelled) return;
              return cache.put(url, res);
            });
          });
        })(a);
      }
      return chain;
    }).then(function () {
      if (job.cancelled) return;
      quranDownloadJob = null;
      quranDownloaded[quranDownloadKey(surah, reciterId)] = true;
      if (state.tab === 'quran' && Number(state.quranSurah) === Number(surah) && currentQuranReciter() === reciterId) {
        updateQuranDownloadButton();
      }
      toast('Озвучка суры скачана');
    }).catch(function () {
      if (job.cancelled) return;
      quranDownloadJob = null;
      if (state.tab === 'quran' && Number(state.quranSurah) === Number(surah) && currentQuranReciter() === reciterId) {
        updateQuranDownloadButton();
      }
      toast('Не удалось скачать озвучку');
    });
  }

  function removeQuranSurahAudio(surah, count, reciterOverride) {
    var reciterId = reciterOverride || currentQuranReciter();
    if (!quranAudioCacheSupported()) return;
    var job = quranDownloadJob;
    if (job && !job.cancelled && job.surah === surah && job.reciter === reciterId) {
      job.cancelled = true;
      quranDownloadJob = null;
    }
    caches.open(QURAN_AUDIO_CACHE).then(function (cache) {
      var ops = [];
      for (var a = 1; a <= count; a++) {
        ops.push(cache.delete(quranAudioUrl(surah, a, reciterId)));
      }
      return Promise.all(ops);
    }).then(function () {
      quranDownloaded[quranDownloadKey(surah, reciterId)] = false;
      if (state.tab === 'quran' && Number(state.quranSurah) === Number(surah) && currentQuranReciter() === reciterId) {
        updateQuranDownloadButton();
      }
      if (state.tab === 'qurandownloads') renderQuranDownloadsList();
      toast('Загрузка удалена');
    }).catch(function () {
      toast('Не удалось удалить загрузку');
    });
  }

  function quranReciterName(reciterId) {
    for (var i = 0; i < QURAN_RECITERS.length; i++) {
      if (QURAN_RECITERS[i].id === reciterId) return QURAN_RECITERS[i].name;
    }
    return reciterId || '';
  }

  function parseQuranAudioCacheUrl(url) {
    var match = String(url || '').match(/\/data\/([^/]+)\/(\d{3})(\d{3})\.mp3(?:$|\?)/);
    if (!match) return null;
    var reciter = match[1];
    var surah = Number(match[2]);
    var ayah = Number(match[3]);
    if (!(surah >= 1 && surah <= 114) || !(ayah >= 1)) return null;
    var known = false;
    for (var i = 0; i < QURAN_RECITERS.length; i++) {
      if (QURAN_RECITERS[i].id === reciter) {
        known = true;
        break;
      }
    }
    if (!known) return null;
    return { reciter: reciter, surah: surah, ayah: ayah };
  }

  function scanQuranDownloads() {
    if (!quranAudioCacheSupported()) return Promise.resolve([]);
    return caches.open(QURAN_AUDIO_CACHE).then(function (cache) {
      return cache.keys();
    }).then(function (requests) {
      var groups = {};
      for (var i = 0; i < requests.length; i++) {
        var parsed = parseQuranAudioCacheUrl(requests[i].url);
        if (!parsed) continue;
        var key = parsed.surah + ':' + parsed.reciter;
        if (!groups[key]) groups[key] = { surah: parsed.surah, reciter: parsed.reciter, ayahs: {} };
        groups[key].ayahs[parsed.ayah] = true;
      }
      var out = [];
      for (var k in groups) {
        if (!Object.prototype.hasOwnProperty.call(groups, k)) continue;
        var group = groups[k];
        var meta = findQuranSurahMeta(group.surah);
        if (!meta) continue;
        var count = Number(meta.ayahs) || 0;
        if (!(count > 0)) continue;
        var complete = true;
        for (var a = 1; a <= count; a++) {
          if (!group.ayahs[a]) {
            complete = false;
            break;
          }
        }
        if (!complete) continue;
        quranDownloaded[quranDownloadKey(group.surah, group.reciter)] = true;
        out.push({ surah: group.surah, reciter: group.reciter, count: count });
      }
      out.sort(function (a, b) {
        if (a.surah !== b.surah) return a.surah - b.surah;
        return a.reciter < b.reciter ? -1 : (a.reciter > b.reciter ? 1 : 0);
      });
      return out;
    }).catch(function () {
      return [];
    });
  }

  function openQuranSurahAndPlay(n) {
    n = Number(n);
    openQuranSurah(n);
    loadQuranText().then(function () {
      if (state.tab !== 'quran' || Number(state.quranSurah) !== n) return;
      if (quranAudioState.active && quranAudioState.surah === n) return;
      toggleQuranSurahAudio(n);
    }).catch(function () {});
  }

  function changeQuranReciter(value) {
    var surah = Number(state.quranSurah);
    var chapter = state.quranData && state.quranData.chapters ? state.quranData.chapters[surah] : null;
    var count = chapter ? chapter.count : 0;
    var prevReciter = currentQuranReciter();
    if (value === prevReciter) return;
    var job = quranDownloadJob;
    var hadJob = !!(job && !job.cancelled && job.surah === surah && job.reciter === prevReciter);
    if (hadJob) {
      job.cancelled = true;
      quranDownloadJob = null;
    }
    state.quranReciter = value;
    storeSet('quranReciter', value);
    if (quranAudioState.active) stopQuranAudio();
    updateQuranDownloadButton();
    if (!(surah && count)) return;
    var prevKey = quranDownloadKey(surah, prevReciter);
    var newKey = quranDownloadKey(surah, value);
    var checks = quranAudioCacheSupported()
      ? Promise.all([checkQuranSurahCached(surah, count, prevReciter), checkQuranSurahCached(surah, count, value)])
      : Promise.resolve([hadJob || !!quranDownloaded[prevKey], !!quranDownloaded[newKey]]);
    checks.then(function (results) {
      var prevCached = hadJob || results[0];
      var newCached = results[1];
      quranDownloaded[prevKey] = prevCached;
      quranDownloaded[newKey] = newCached;
      if (currentQuranReciter() !== value || state.tab !== 'quran' || Number(state.quranSurah) !== surah) return;
      updateQuranDownloadButton();
      if (prevCached && !newCached && window.confirm('Скачать озвучку суры заново для выбранного чтеца?')) {
        downloadQuranSurahAudio(surah, count);
      }
    });
  }

  function quranAudioSource(url) {
    if (!quranAudioCacheSupported()) return Promise.resolve({ url: url, blob: false });
    return caches.open(QURAN_AUDIO_CACHE).then(function (cache) {
      return cache.match(url);
    }).then(function (cached) {
      if (!cached) return { url: url, blob: false };
      return cached.blob().then(function (blob) {
        return { url: URL.createObjectURL(blob), blob: true };
      });
    }).catch(function () {
      return { url: url, blob: false };
    });
  }

  function formatQuranSleepRemaining(ms) {
    var total = Math.max(0, Math.ceil(ms / 1000));
    var mins = Math.floor(total / 60);
    var secs = total % 60;
    return mins + ':' + (secs < 10 ? '0' : '') + secs;
  }

  function updateQuranSleepButton() {
    var btn = document.getElementById('quranSleepBtn');
    if (!btn) return;
    var label = btn.querySelector('span');
    var active = quranSleepState.endsAt > 0 || quranSleepState.fading;
    btn.classList.toggle('active', active);
    if (quranSleepState.endsAt > 0) {
      var text = formatQuranSleepRemaining(quranSleepState.endsAt - Date.now());
      if (label) label.textContent = text;
      btn.setAttribute('aria-label', 'Таймер сна: осталось ' + text);
    } else if (quranSleepState.fading) {
      if (label) label.textContent = '0:00';
      btn.setAttribute('aria-label', 'Таймер сна: осталось 0:00');
    } else {
      if (label) label.textContent = 'Таймер сна';
      btn.setAttribute('aria-label', 'Таймер сна');
    }
  }

  function clearQuranSleepFade() {
    if (quranSleepState.fadeInterval) {
      clearInterval(quranSleepState.fadeInterval);
      quranSleepState.fadeInterval = 0;
    }
    quranSleepState.fading = false;
    quranSleepState.fadeStep = 0;
  }

  function cancelQuranSleepTimer() {
    if (quranSleepState.endTimer) {
      clearTimeout(quranSleepState.endTimer);
      quranSleepState.endTimer = 0;
    }
    if (quranSleepState.tickTimer) {
      clearInterval(quranSleepState.tickTimer);
      quranSleepState.tickTimer = 0;
    }
    quranSleepState.endsAt = 0;
    clearQuranSleepFade();
    updateQuranSleepButton();
  }

  function fadeOutQuranAudio() {
    clearQuranSleepFade();
    if (!quranAudioState.active) {
      stopQuranAudio();
      return;
    }
    quranSleepState.fading = true;
    quranSleepState.fadeStep = 0;
    quranSleepState.fadeSteps = 25;
    var startVol = 1;
    if (quranAudioState.el) {
      try {
        if (typeof quranAudioState.el.volume === 'number' && quranAudioState.el.volume > 0) startVol = quranAudioState.el.volume;
      } catch (e) {}
    }
    quranSleepState.fadeStartVol = startVol;
    updateQuranSleepButton();
    quranSleepState.fadeInterval = setInterval(function () {
      quranSleepState.fadeStep += 1;
      var vol = quranSleepState.fadeStartVol * (1 - quranSleepState.fadeStep / quranSleepState.fadeSteps);
      if (vol < 0) vol = 0;
      var el = quranAudioState.el;
      if (el) {
        try { el.volume = vol; } catch (e) {}
      }
      if (quranSleepState.fadeStep >= quranSleepState.fadeSteps) {
        clearQuranSleepFade();
        stopQuranAudio();
      }
    }, 100);
  }

  function expireQuranSleepTimer() {
    quranSleepState.endTimer = 0;
    if (quranSleepState.tickTimer) {
      clearInterval(quranSleepState.tickTimer);
      quranSleepState.tickTimer = 0;
    }
    quranSleepState.endsAt = 0;
    if (quranAudioState.active) {
      fadeOutQuranAudio();
    } else {
      stopQuranAudio();
    }
  }

  function setQuranSleepTimer(minutes) {
    cancelQuranSleepTimer();
    if (!(minutes > 0)) return;
    var ms = minutes * 60000;
    quranSleepState.endsAt = Date.now() + ms;
    quranSleepState.endTimer = setTimeout(expireQuranSleepTimer, ms);
    quranSleepState.tickTimer = setInterval(updateQuranSleepButton, 1000);
    updateQuranSleepButton();
  }

  function closeQuranSleepSheet() {
    var sheet = document.getElementById('quranSleepSheet');
    if (sheet && sheet.parentNode) sheet.parentNode.removeChild(sheet);
  }

  function openQuranSleepSheet() {
    closeQuranSleepSheet();
    var backdrop = document.createElement('div');
    backdrop.className = 'sheet-backdrop';
    backdrop.id = 'quranSleepSheet';
    backdrop.innerHTML =
      '<div class="sheet" role="dialog" aria-modal="true" aria-label="Таймер сна">' +
        '<div class="sheet-head"><h2>Таймер сна</h2>' +
          '<button type="button" class="icon-btn" id="closeQuranSleepSheet" aria-label="Закрыть">✕</button>' +
        '</div>' +
        '<div class="sheet-body">' +
          '<button type="button" class="btn" style="width:100%" data-quran-sleep="5">5 минут</button>' +
          '<button type="button" class="btn" style="width:100%" data-quran-sleep="15">15 минут</button>' +
          '<button type="button" class="btn" style="width:100%" data-quran-sleep="30">30 минут</button>' +
          '<button type="button" class="btn" style="width:100%" data-quran-sleep="0">Отключить</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(backdrop);
    backdrop.addEventListener('click', function (event) {
      if (event.target === backdrop) closeQuranSleepSheet();
    });
    var closeBtn = document.getElementById('closeQuranSleepSheet');
    if (closeBtn) closeBtn.addEventListener('click', closeQuranSleepSheet);
    var options = backdrop.querySelectorAll('[data-quran-sleep]');
    for (var i = 0; i < options.length; i++) {
      options[i].addEventListener('click', function (event) {
        var minutes = Number(event.currentTarget.getAttribute('data-quran-sleep'));
        closeQuranSleepSheet();
        setQuranSleepTimer(minutes);
      });
    }
  }

  function fetchQuranJson(path) {
    return fetch(path).then(function (res) {
      if (!res.ok) throw new Error('bad status');
      return res.json();
    });
  }

  function loadQuranIndex() {
    if (state.quranSurahs && state.quranSurahs.length) return Promise.resolve(state.quranSurahs);
    if (quranIndexPromise) return quranIndexPromise;
    state.quranIndexError = false;
    quranIndexPromise = fetchQuranJson('data/quran/surahs.json').then(function (list) {
      state.quranSurahs = Array.isArray(list) ? list : [];
      return state.quranSurahs;
    }).catch(function (err) {
      quranIndexPromise = null;
      state.quranIndexError = true;
      throw err;
    });
    return quranIndexPromise;
  }

  function loadQuranText() {
    if (state.quranData) return Promise.resolve(state.quranData);
    if (quranTextPromise) return quranTextPromise;
    quranTextPromise = Promise.all([
      fetchQuranJson('data/quran/uthmani.json'),
      fetchQuranJson('data/quran/aboadel.json'),
      fetchQuranJson('data/quran/translit.json')
    ]).then(function (results) {
      var uthmani = Array.isArray(results[0]) ? results[0] : [];
      var translations = Array.isArray(results[1]) ? results[1] : [];
      var translits = Array.isArray(results[2]) ? results[2] : [];
      var uthById = {};
      var trById = {};
      var tlById = {};
      var i;
      for (i = 0; i < uthmani.length; i++) {
        if (uthmani[i] && uthmani[i].id) uthById[uthmani[i].id] = uthmani[i];
      }
      for (i = 0; i < translations.length; i++) {
        if (translations[i] && translations[i].id) trById[translations[i].id] = translations[i];
      }
      for (i = 0; i < translits.length; i++) {
        if (translits[i] && translits[i].id) tlById[translits[i].id] = translits[i];
      }
      var chapters = {};
      for (var n = 1; n <= 114; n++) {
        var u = uthById[n];
        if (!u || !Array.isArray(u.verses)) continue;
        var t = trById[n] || { verses: [] };
        var tl = tlById[n] || { verses: [] };
        var trMap = {};
        var tlMap = {};
        var fnMap = {};
        for (i = 0; i < t.verses.length; i++) {
          var tv = t.verses[i];
          if (!tv) continue;
          trMap[Number(tv.id)] = tv.translation || '';
          if (tv.footnotes) fnMap[Number(tv.id)] = tv.footnotes;
        }
        for (i = 0; i < tl.verses.length; i++) {
          var lv = tl.verses[i];
          if (!lv) continue;
          tlMap[Number(lv.id)] = lv.transliteration || '';
        }
        var arabic = [];
        var cyr = [];
        var translation = [];
        var footnotes = [];
        var hay = [];
        var count = 0;
        for (i = 0; i < u.verses.length; i++) {
          var verse = u.verses[i];
          if (!verse) continue;
          var vid = Number(verse.id);
          if (!(vid >= 1)) continue;
          var verseText = String(verse.text || '');
          if (n !== 1 && n !== 9 && vid === 1) {
            if (verseText.indexOf(QURAN_BASMALA) === 0) {
              verseText = verseText.slice(QURAN_BASMALA.length).replace(/^\s+/, '');
            } else if (verseText.indexOf('بِسْمِ') === 0) {
              var bismEnd = verseText.indexOf('ٱلرَّحِيمِ');
              if (bismEnd > 0 && bismEnd < 80) {
                verseText = verseText.slice(bismEnd + 'ٱلرَّحِيمِ'.length).replace(/^\s+/, '');
              }
            }
          }
          arabic[vid] = verseText;
          cyr[vid] = quranCyrillic(tlMap[vid] || '');
          translation[vid] = trMap[vid] || '';
          footnotes[vid] = fnMap[vid] || '';
          hay[vid] = norm([translation[vid], cyr[vid], arabic[vid]].join(' '));
          if (vid > count) count = vid;
        }
        chapters[n] = {
          arabic: arabic,
          translit: cyr,
          translation: translation,
          footnotes: footnotes,
          hay: hay,
          count: count
        };
      }
      state.quranData = { chapters: chapters };
      return state.quranData;
    }).catch(function (err) {
      quranTextPromise = null;
      throw err;
    });
    return quranTextPromise;
  }

  function updateQuranAudioButtons() {
    var rowButtons = document.querySelectorAll('[data-quran-listen]');
    for (var i = 0; i < rowButtons.length; i++) {
      var btn = rowButtons[i];
      var key = btn.getAttribute('data-quran-listen');
      var active = quranAudioState.active && key === quranAudioState.surah + ':' + quranAudioState.ayah;
      var icon = btn.querySelector('svg');
      if (icon) icon.outerHTML = active ? ICONS.stop : ICONS.play;
      btn.classList.toggle('active', active);
      var keyParts = String(key || '').split(':');
      btn.setAttribute('aria-label', (active ? 'Остановить аят ' : 'Слушать аят ') + keyParts[0] + ':' + keyParts[1]);
      var card = btn.parentNode;
      while (card && card !== document && !(card.classList && card.classList.contains('quran-ayah'))) {
        card = card.parentNode;
      }
      if (card && card.classList && card.classList.contains('quran-ayah')) {
        card.classList.toggle('playing', active);
      }
    }
    var repeatButtons = document.querySelectorAll('[data-quran-repeat]');
    for (var j = 0; j < repeatButtons.length; j++) {
      var rbtn = repeatButtons[j];
      var rkey = rbtn.getAttribute('data-quran-repeat');
      var repeating = quranAudioState.active && quranAudioState.repeat && rkey === quranAudioState.surah + ':' + quranAudioState.ayah;
      rbtn.classList.toggle('active', repeating);
      rbtn.setAttribute('aria-pressed', repeating ? 'true' : 'false');
      var rparts = String(rkey || '').split(':');
      rbtn.setAttribute('aria-label', (repeating ? 'Остановить повтор аята ' : 'Повторять аят ') + rparts[0] + ':' + rparts[1]);
    }
    var mainBtn = document.getElementById('quranListenSurahBtn');
    if (mainBtn) {
      var mainActive = quranAudioState.active && quranAudioState.surah === Number(state.quranSurah);
      mainBtn.classList.toggle('active', mainActive);
      mainBtn.innerHTML = (mainActive ? ICONS.stop : ICONS.play) + '<span>' + (mainActive ? 'Стоп' : 'Слушать суру') + '</span>';
    }
    var repeatSurahBtn = document.getElementById('quranRepeatSurahBtn');
    if (repeatSurahBtn) {
      var repeatSurahActive = quranAudioState.active && quranAudioState.surahRepeat && quranAudioState.surah === Number(state.quranSurah);
      repeatSurahBtn.classList.toggle('active', repeatSurahActive);
      repeatSurahBtn.setAttribute('aria-pressed', repeatSurahActive ? 'true' : 'false');
      var repeatLeft = repeatSurahBtn.querySelector('#quranRepeatLeft');
      var repeatRemaining = Math.max(0, quranAudioState.surahRepeatRemaining);
      if (repeatLeft) {
        repeatLeft.textContent = repeatSurahActive && quranAudioState.surahRepeatLimit > 0 ? '· осталось ' + repeatRemaining : '';
      }
      repeatSurahBtn.setAttribute('aria-label', repeatSurahActive
        ? (quranAudioState.surahRepeatLimit > 0 ? 'Остановить повтор суры, осталось ' + repeatRemaining : 'Остановить повтор суры')
        : 'Повторять суру');
    }
  }

  function highlightQuranAyah(surah, ayah, scroll) {
    var cards = document.querySelectorAll('#quranAyahList .quran-ayah');
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      var match = Number(state.quranSurah) === Number(surah) && Number(card.getAttribute('data-quran-ayah')) === Number(ayah);
      card.classList.toggle('playing', match);
      if (match && scroll && card.scrollIntoView) {
        try {
          card.scrollIntoView({ block: 'center', behavior: 'smooth' });
        } catch (e) {
          try { card.scrollIntoView(); } catch (e2) {}
        }
      }
    }
  }

  function stopQuranAudio(keepSleepTimer) {
    quranAudioState.token += 1;
    clearQuranSleepFade();
    if (quranAudioState.el) {
      try { quranAudioState.el.pause(); } catch (e) {}
      quranAudioState.el.onended = null;
      quranAudioState.el.onerror = null;
      quranAudioState.el = null;
    }
    if (quranAudioState.objectUrl) {
      try { URL.revokeObjectURL(quranAudioState.objectUrl); } catch (e) {}
      quranAudioState.objectUrl = '';
    }
    quranAudioState.active = false;
    quranAudioState.surah = 0;
    quranAudioState.ayah = 0;
    quranAudioState.repeat = false;
    quranAudioState.surahRepeat = false;
    quranAudioState.surahRepeatLimit = 0;
    quranAudioState.surahRepeatRemaining = 0;
    if (!keepSleepTimer) cancelQuranSleepTimer();
    var cards = document.querySelectorAll('#quranAyahList .quran-ayah.playing');
    for (var i = 0; i < cards.length; i++) cards[i].classList.remove('playing');
    updateQuranAudioButtons();
    updateQuranSleepButton();
  }

  function startQuranAyahAudio(surah, ayah, autoNext, chapter, source, token) {
    if (quranAudioState.objectUrl) {
      try { URL.revokeObjectURL(quranAudioState.objectUrl); } catch (e) {}
      quranAudioState.objectUrl = '';
    }
    if (source.blob) quranAudioState.objectUrl = source.url;
    var audio = new Audio(source.url);
    try {
      var speed = currentQuranSpeed();
      audio.defaultPlaybackRate = speed;
      audio.playbackRate = speed;
    } catch (e) {}
    audio.onplaying = function () {
      if (quranAudioState.el !== audio || quranAudioState.token !== token) return;
      var wanted = currentQuranSpeed();
      if (Math.abs(audio.playbackRate - wanted) > 0.001) {
        try { audio.playbackRate = wanted; } catch (e) {}
      }
    };
    if (quranSleepState.fading && quranSleepState.fadeInterval) {
      var fadeVol = quranSleepState.fadeStartVol * (1 - quranSleepState.fadeStep / quranSleepState.fadeSteps);
      try { audio.volume = Math.max(0, fadeVol); } catch (e) {}
    }
    audio.loop = !!quranAudioState.repeat;
    quranAudioState.el = audio;
    audio.onended = function () {
      if (quranAudioState.el !== audio || quranAudioState.token !== token) return;
      if (quranAudioState.repeat && quranAudioState.surah === surah && quranAudioState.ayah === ayah) {
        playQuranAyah(surah, ayah, false, true);
        return;
      }
      if (quranAudioState.surahRepeat && quranAudioState.surah === surah) {
        if (ayah < chapter.count) {
          playQuranAyah(surah, ayah + 1, true);
          return;
        }
        if (quranAudioState.surahRepeatLimit > 0) {
          quranAudioState.surahRepeatRemaining -= 1;
          if (quranAudioState.surahRepeatRemaining <= 0) {
            stopQuranAudio();
            return;
          }
        }
        playQuranAyah(surah, 1, true);
        return;
      }
      if (autoNext && ayah < chapter.count) playQuranAyah(surah, ayah + 1, true);
      else stopQuranAudio();
    };
    function failed() {
      if (quranAudioState.el !== audio || quranAudioState.token !== token) return;
      stopQuranAudio();
      toast('Не удалось включить аудио');
    }
    audio.onerror = failed;
    audio.play().catch(failed);
  }

  function playQuranAyah(surah, ayah, autoNext, keepScroll) {
    var chapter = state.quranData && state.quranData.chapters ? state.quranData.chapters[surah] : null;
    if (!chapter || ayah < 1 || ayah > chapter.count) {
      stopQuranAudio();
      return;
    }
    quranAudioState.active = true;
    quranAudioState.surah = surah;
    quranAudioState.ayah = ayah;
    saveQuranLastRead(surah, ayah);
    highlightQuranAyah(surah, ayah, !keepScroll);
    updateQuranAudioButtons();
    var token = ++quranAudioState.token;
    var url = quranAudioUrl(surah, ayah);
    quranAudioSource(url).then(function (source) {
      if (quranAudioState.token !== token) {
        if (source.blob) {
          try { URL.revokeObjectURL(source.url); } catch (e) {}
        }
        return;
      }
      startQuranAyahAudio(surah, ayah, autoNext, chapter, source, token);
    });
  }

  function toggleQuranAyahAudio(surah, ayah) {
    if (quranAudioState.active && quranAudioState.surah === surah && quranAudioState.ayah === ayah) {
      stopQuranAudio();
      return;
    }
    stopAudio();
    stopNameQueue();
    stopQuranAudio(true);
    playQuranAyah(surah, ayah, false);
  }

  function toggleQuranAyahRepeat(surah, ayah) {
    if (quranAudioState.active && quranAudioState.repeat && quranAudioState.surah === surah && quranAudioState.ayah === ayah) {
      stopQuranAudio();
      return;
    }
    if (quranAudioState.active && quranAudioState.surah === surah && quranAudioState.ayah === ayah) {
      quranAudioState.repeat = true;
      if (quranAudioState.el) quranAudioState.el.loop = true;
      updateQuranAudioButtons();
      return;
    }
    stopAudio();
    stopNameQueue();
    stopQuranAudio(true);
    quranAudioState.repeat = true;
    playQuranAyah(surah, ayah, false);
  }

  function toggleQuranSurahAudio(surah) {
    if (quranAudioState.active && quranAudioState.surah === surah) {
      stopQuranAudio();
      return;
    }
    stopAudio();
    stopNameQueue();
    stopQuranAudio(true);
    playQuranAyah(surah, 1, true);
  }

  function toggleQuranSurahRepeat(surah) {
    var limit = state.quranRepeatCount > 0 ? state.quranRepeatCount : 0;
    if (quranAudioState.active && quranAudioState.surah === surah) {
      if (quranAudioState.surahRepeat) {
        stopQuranAudio();
        return;
      }
      quranAudioState.surahRepeat = true;
      quranAudioState.surahRepeatLimit = limit;
      quranAudioState.surahRepeatRemaining = limit;
      quranAudioState.repeat = false;
      if (quranAudioState.el) quranAudioState.el.loop = false;
      updateQuranAudioButtons();
      return;
    }
    stopAudio();
    stopNameQueue();
    stopQuranAudio(true);
    quranAudioState.surahRepeat = true;
    quranAudioState.surahRepeatLimit = limit;
    quranAudioState.surahRepeatRemaining = limit;
    playQuranAyah(surah, 1, true);
  }

  function clearQuranScrollTracking() {
    if (quranScrollHandler) {
      window.removeEventListener('scroll', quranScrollHandler);
      quranScrollHandler = null;
    }
    if (quranScrollTimer) {
      clearTimeout(quranScrollTimer);
      quranScrollTimer = 0;
    }
  }

  function bindQuranScrollTracking(surah) {
    clearQuranScrollTracking();
    quranScrollHandler = function () {
      if (quranScrollTimer) return;
      quranScrollTimer = setTimeout(function () {
        quranScrollTimer = 0;
        if (state.tab !== 'quran' || Number(state.quranSurah) !== Number(surah)) return;
        var cards = document.querySelectorAll('#quranAyahList .quran-ayah');
        if (!cards.length) return;
        var anchor = Math.min(window.innerHeight * 0.35, 240);
        var best = null;
        var bestDist = Infinity;
        for (var i = 0; i < cards.length; i++) {
          var rect = cards[i].getBoundingClientRect();
          if (rect.bottom < 0) continue;
          var dist = Math.abs(rect.top - anchor);
          if (dist < bestDist) {
            bestDist = dist;
            best = cards[i];
          }
        }
        if (best) saveQuranLastRead(surah, Number(best.getAttribute('data-quran-ayah')));
      }, 400);
    };
    window.addEventListener('scroll', quranScrollHandler, { passive: true });
  }

  function setQuranFontSize(delta) {
    var next = currentQuranFontSize() + Number(delta || 0);
    if (next < 22) next = 22;
    if (next > 44) next = 44;
    state.quranFontSize = next;
    storeSet('quranFontSize', next);
    var list = document.getElementById('quranAyahList');
    if (list) list.style.setProperty('--quran-arabic', next + 'px');
    var value = document.getElementById('quranFontValue');
    if (value) value.textContent = String(next);
  }

  function renderQuran(root) {
    if (state.quranSurah != null) renderQuranSurah(root);
    else renderQuranList(root);
  }

  function renderQuranList(root) {
    clearQuranScrollTracking();
    var last = getQuranLastRead();
    var lastMeta = last ? findQuranSurahMeta(last.surah) : null;
    var needsContinueRefresh = !!(last && !lastMeta);
    var continueHtml = '';
    if (last && lastMeta) {
      continueHtml =
        '<button type="button" class="quran-bookmark" id="quranContinueBtn">' +
          '<span class="quran-bookmark-icon" aria-hidden="true">' +
            '<svg viewBox="0 0 24 24"><path d="M7 4.5h10a1 1 0 0 1 1 1V20l-6-3.2L6 20V5.5a1 1 0 0 1 1-1Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>' +
          '</span>' +
          '<span class="quran-bookmark-text">' +
            '<span class="quran-bookmark-label">Последнее чтение</span>' +
            '<span class="quran-bookmark-title">' + esc(lastMeta.name) + ' · ' + esc(last.surah + ':' + last.ayah) + '</span>' +
          '</span>' +
          '<span class="quran-bookmark-go">Продолжить ›</span>' +
        '</button>';
    }
    root.innerHTML =
      '<div class="view-head">' +
        '<button type="button" class="icon-btn plain" id="quranBackBtn" aria-label="Назад">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</button>' +
        '<h1>Коран</h1>' +
      '</div>' +
      continueHtml +
      '<div class="quran-section-links">' +
        '<button type="button" class="btn" id="quranTextSearchBtn"><span>Поиск по Корану</span></button>' +
        '<button type="button" class="btn" id="quranPlanBtn"><span>План чтения</span></button>' +
        '<button type="button" class="btn" id="quranBookmarksBtn"><span>Закладки</span></button>' +
        '<button type="button" class="btn" id="quranNotesBtn"><span>Заметки</span></button>' +
        '<button type="button" class="btn" id="quranDownloadsBtn"><span>Скачанные суры</span></button>' +
        '<button type="button" class="btn" id="quranKhatmBtn"><span>Хатм</span></button>' +
        '<button type="button" class="btn" id="quranStatsBtn"><span>Статистика</span></button>' +
        '<button type="button" class="btn" id="quranQuizBtn"><span>Проверить знания</span></button>' +
      '</div>' +
      '<input id="quranSearch" class="search-input quran-search" type="search" placeholder="Сура: название, номер или 78:8" value="' + esc(state.quranQuery) + '" autocomplete="off">' +
      '<div id="quranSurahList" class="quran-surah-grid"></div>' +
      '<p class="hint quran-source-note">Арабский текст: Tanzil.net · Перевод: Абу Адель (QuranEnc.com) · Транскрипция: quran-json (CC BY-SA 4.0) · Аудио: EveryAyah.com</p>';

    var back = document.getElementById('quranBackBtn');
    if (back) {
      back.addEventListener('click', function () {
        state.tab = state.prevTab || 'settings';
        render();
      });
    }
    var continueBtn = document.getElementById('quranContinueBtn');
    if (continueBtn && last) {
      continueBtn.addEventListener('click', function () {
        openQuranSurah(last.surah, last.ayah);
      });
    }
    var textSearchBtn = document.getElementById('quranTextSearchBtn');
    if (textSearchBtn) {
      textSearchBtn.addEventListener('click', function () {
        state.tab = 'quransearch';
        render();
      });
    }
    var planBtn = document.getElementById('quranPlanBtn');
    if (planBtn) {
      planBtn.addEventListener('click', function () {
        state.tab = 'quranplan';
        render();
      });
    }
    var bookmarksBtn = document.getElementById('quranBookmarksBtn');
    if (bookmarksBtn) {
      bookmarksBtn.addEventListener('click', function () {
        state.tab = 'quranbookmarks';
        render();
      });
    }
    var notesBtn = document.getElementById('quranNotesBtn');
    if (notesBtn) {
      notesBtn.addEventListener('click', function () {
        state.tab = 'qurannotes';
        render();
      });
    }
    var downloadsBtn = document.getElementById('quranDownloadsBtn');
    if (downloadsBtn) {
      downloadsBtn.addEventListener('click', function () {
        state.tab = 'qurandownloads';
        render();
      });
    }
    var khatmBtn = document.getElementById('quranKhatmBtn');
    if (khatmBtn) {
      khatmBtn.addEventListener('click', function () {
        state.tab = 'qurankhatm';
        render();
      });
    }
    var statsBtn = document.getElementById('quranStatsBtn');
    if (statsBtn) {
      statsBtn.addEventListener('click', function () {
        state.tab = 'quranstats';
        render();
      });
    }
    var quizBtn = document.getElementById('quranQuizBtn');
    if (quizBtn) {
      quizBtn.addEventListener('click', function () {
        quranQuiz = null;
        quranQuizFrom = 'quran';
        state.quranSurah = null;
        state.quranAyah = null;
        state.tab = 'quranquiz';
        render();
      });
    }
    var search = document.getElementById('quranSearch');
    if (search) {
      search.addEventListener('input', function (event) {
        state.quranQuery = event.target.value;
        renderQuranListItems();
      });
      search.addEventListener('keydown', function (event) {
        if (event.key !== 'Enter') return;
        var value = event.target.value;
        var ref = parseQuranRef(value);
        if (ref) {
          var count = quranAyahCount(ref.surah);
          if (!count || ref.ayah <= count) {
            event.preventDefault();
            openQuranSurah(ref.surah, ref.ayah);
          }
          return;
        }
        var digits = normalizeArabicDigits(value).trim();
        if (/^\d{1,3}$/.test(digits)) {
          var n = Number(digits);
          if (n >= 1 && n <= 114 && findQuranSurahMeta(n)) {
            event.preventDefault();
            openQuranSurah(n);
          }
        }
      });
    }
    renderQuranListItems();
    loadQuranIndex().then(function () {
      if (state.tab !== 'quran' || state.quranSurah != null) return;
      if (needsContinueRefresh && last && findQuranSurahMeta(last.surah)) render();
      else renderQuranListItems();
    }).catch(function () {
      if (state.tab === 'quran' && state.quranSurah == null) renderQuranListItems();
    });
    loadQuranText().catch(function () {});
  }

  function renderQuranListItems() {
    var list = document.getElementById('quranSurahList');
    if (!list) return;
    if (!state.quranSurahs.length) {
      if (state.quranIndexError) {
        list.innerHTML = '<div class="empty quran-grid-full">Не удалось загрузить список сур. Проверьте интернет.</div>' +
          '<button type="button" class="btn small gold quran-grid-full" id="quranRetryBtn">Повторить</button>';
        var retry = document.getElementById('quranRetryBtn');
        if (retry) {
          retry.addEventListener('click', function () {
            quranIndexPromise = null;
            state.quranIndexError = false;
            renderQuranListItems();
            loadQuranIndex().then(function () {
              if (state.tab === 'quran' && state.quranSurah == null) renderQuranListItems();
            }).catch(function () {
              if (state.tab === 'quran' && state.quranSurah == null) renderQuranListItems();
            });
          });
        }
      } else {
        list.innerHTML = '<div class="empty quran-grid-full">Загрузка списка сур…</div>';
      }
      return;
    }
    var rawQuery = String(state.quranQuery || '').trim();
    var ref = parseQuranRef(rawQuery);
    if (ref) {
      var refMeta = findQuranSurahMeta(ref.surah);
      var refCount = quranAyahCount(ref.surah);
      if (refMeta && refCount && ref.ayah > refCount) {
        list.innerHTML = '<div class="empty quran-grid-full quran-ref-error">В суре «' + esc(refMeta.name) + '» ' + esc(ayahCountLabel(refCount)) +
          ' — аята ' + esc(ref.ayah) + ' нет.</div>';
        return;
      }
      list.innerHTML =
        '<button type="button" class="quran-text-search-card quran-grid-full" data-quran-ref-open="' + ref.surah + ':' + ref.ayah + '">' +
          '<span class="quran-text-search-surah">' + esc(refMeta ? refMeta.name : ('Сура ' + ref.surah)) + '</span>' +
          '<span class="quran-text-search-ref">Аят ' + esc(ref.surah + ':' + ref.ayah) + '</span>' +
          '<span class="quran-text-search-fragment">Нажмите, чтобы открыть аят</span>' +
        '</button>';
      var refBtn = list.querySelector('[data-quran-ref-open]');
      if (refBtn) {
        refBtn.addEventListener('click', function () {
          openQuranSurah(ref.surah, ref.ayah);
        });
      }
      return;
    }
    var digitsQuery = normalizeArabicDigits(rawQuery).trim();
    var exactSurah = /^\d{1,3}$/.test(digitsQuery) ? Number(digitsQuery) : 0;
    if (exactSurah && !findQuranSurahMeta(exactSurah)) exactSurah = 0;
    var query = norm(rawQuery);
    var html = '';
    for (var i = 0; i < state.quranSurahs.length; i++) {
      var surah = state.quranSurahs[i];
      if (!surah || !surah.n) continue;
      if (exactSurah) {
        if (Number(surah.n) !== exactSurah) continue;
      } else {
        var haystack = norm([surah.n, surah.name, surah.meaning].join(' '));
        if (query && haystack.indexOf(query) === -1) continue;
      }
      html +=
        '<button type="button" class="quran-surah-tile" data-quran-surah="' + esc(surah.n) + '">' +
          '<span class="quran-surah-medallion" aria-hidden="true"><span>' + esc(surah.n) + '</span></span>' +
          '<span class="quran-surah-tile-arabic" lang="ar" dir="rtl">' + esc(surah.arabic) + '</span>' +
          '<span class="quran-surah-tile-name">' + esc(surah.name) + '</span>' +
          '<span class="quran-surah-tile-sub">' + esc(surah.meaning) + ' · ' + esc(ayahCountLabel(surah.ayahs)) + '</span>' +
        '</button>';
    }
    if (!html) html = '<div class="empty quran-grid-full">Ничего не найдено.</div>';
    list.innerHTML = html;
    var buttons = list.querySelectorAll('[data-quran-surah]');
    for (var b = 0; b < buttons.length; b++) {
      buttons[b].addEventListener('click', function (event) {
        openQuranSurah(Number(event.currentTarget.getAttribute('data-quran-surah')));
      });
    }
  }

  function openQuranSurah(n, ayah) {
    n = Number(n);
    if (!(n >= 1 && n <= 114)) return;
    stopQuranAudio();
    resetQuranSurahSearch();
    state.quranSurah = n;
    state.quranAyah = ayah ? Number(ayah) : null;
    render();
  }

  function renderQuranPlan(root) {
    var plan = state.quranReadingPlan;
    if (!state.quranSurahs.length) {
      root.innerHTML =
        '<div class="view-head">' +
          '<button type="button" class="icon-btn plain" id="quranPlanBackBtn" aria-label="Назад">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
          '</button>' +
          '<h1>План чтения Корана</h1>' +
        '</div>' +
        '<div class="empty" id="quranPlanLoading">Загрузка плана…</div>';
      var loadingBack = document.getElementById('quranPlanBackBtn');
      if (loadingBack) {
        loadingBack.addEventListener('click', function () {
          state.tab = 'quran';
          state.quranSurah = null;
          state.quranAyah = null;
          render();
        });
      }
      loadQuranIndex().then(function () {
        if (state.tab === 'quranplan') render();
      }).catch(function () {
        if (state.tab !== 'quranplan') return;
        var loading = document.getElementById('quranPlanLoading');
        if (!loading) return;
        loading.innerHTML = 'Не удалось загрузить список сур. Проверьте интернет.<br><br>' +
          '<button type="button" class="btn small gold" id="quranPlanRetryBtn">Повторить</button>';
        var retry = document.getElementById('quranPlanRetryBtn');
        if (retry) {
          retry.addEventListener('click', function () {
            quranIndexPromise = null;
            state.quranIndexError = false;
            render();
          });
        }
      });
      return;
    }
    var meta = findQuranSurahMeta(plan.surah);
    if (!meta) {
      meta = state.quranSurahs[0];
      plan = { surah: Number(meta.n), perDay: plan.perDay, day: 1, completed: [], configured: plan.configured };
      state.quranReadingPlan = plan;
      saveQuranReadingPlan();
    }
    var totalDays = syncQuranReadingPlan(meta);
    if (!(totalDays > 0)) return;
    var doneCount = plan.completed.length;
    var percent = Math.min(100, Math.round(doneCount * 100 / totalDays));
    var complete = doneCount >= totalDays;
    var currentDay = plan.day;
    var currentRange = quranPlanRange(meta, plan.perDay, currentDay);
    var currentRangeText = quranPlanRangeLabel(currentRange);
    var surahOptions = '';
    for (var i = 0; i < state.quranSurahs.length; i++) {
      var surah = state.quranSurahs[i];
      if (!surah || !surah.n) continue;
      surahOptions += '<option value="' + esc(surah.n) + '"' + (Number(surah.n) === Number(plan.surah) ? ' selected' : '') + '>' +
        esc(surah.n + '. ' + surah.name + ' · ' + ayahCountLabel(surah.ayahs)) + '</option>';
    }
    var daysHtml = '';
    for (var d = 1; d <= totalDays; d++) {
      var dayRange = quranPlanRange(meta, plan.perDay, d);
      var isDone = plan.completed.indexOf(d) !== -1;
      var isCurrent = d === currentDay && !complete;
      daysHtml +=
        '<div class="quran-plan-day' + (isDone ? ' done' : '') + (isCurrent ? ' current' : '') + '">' +
          '<span class="quran-plan-day-num">День ' + d + '</span>' +
          '<span class="quran-plan-day-range">' + esc(quranPlanRangeLabel(dayRange)) + '</span>' +
          '<span class="quran-plan-day-mark" aria-label="' + (isDone ? 'Выполнено' : 'Не выполнено') + '">' + (isDone ? '✓' : '') + '</span>' +
        '</div>';
    }
    root.innerHTML =
      '<div class="view-head">' +
        '<button type="button" class="icon-btn plain" id="quranPlanBackBtn" aria-label="Назад">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</button>' +
        '<h1>План чтения Корана</h1>' +
      '</div>' +
      '<div class="card quran-plan-settings">' +
        '<p class="eyebrow">Настройка плана</p>' +
        '<label class="quran-plan-label" for="quranPlanSurah">Сура</label>' +
        '<select id="quranPlanSurah" class="quran-select quran-plan-select">' + surahOptions + '</select>' +
        '<p class="quran-plan-label" style="margin-top:12px">Аятов в день</p>' +
        '<div class="segmented quran-plan-perday">' +
          '<button type="button" data-quran-plan-per="5" class="' + (plan.perDay === 5 ? 'active' : '') + '">5</button>' +
          '<button type="button" data-quran-plan-per="10" class="' + (plan.perDay === 10 ? 'active' : '') + '">10</button>' +
          '<button type="button" data-quran-plan-per="20" class="' + (plan.perDay === 20 ? 'active' : '') + '">20</button>' +
        '</div>' +
        '<p class="hint" style="padding:10px 0 0">' + esc(meta.name) + ' · ' + esc(ayahCountLabel(meta.ayahs)) + ' · ' + esc(totalDays) + ' ' + esc(quranPlanDayWord(totalDays)) + '</p>' +
        '<p class="hint" style="padding:4px 0 0">При смене суры или нормы прогресс начнётся заново.</p>' +
      '</div>' +
      '<div class="card quran-plan-today">' +
        '<p class="eyebrow">Сегодня</p>' +
        '<p class="quran-plan-today-title">День ' + esc(currentDay) + ' из ' + esc(totalDays) + ' · ' + esc(meta.name) + '</p>' +
        '<p class="quran-plan-range">' + esc(currentRangeText) + '</p>' +
        '<div class="card-actions">' +
          '<button type="button" class="btn gold" id="quranPlanReadBtn">Читать</button>' +
          '<button type="button" class="btn quran-plan-done-btn" id="quranPlanDoneBtn"' + (complete ? ' disabled' : '') + '>Отметить выполненным</button>' +
        '</div>' +
        '<div class="quran-plan-track"><div class="quran-plan-fill" style="width:' + percent + '%"></div></div>' +
        '<p class="quran-plan-progress-text">' + (complete ? 'План выполнен · ' : '') + 'Пройдено дней: ' + esc(doneCount) + ' из ' + esc(totalDays) + '</p>' +
      '</div>' +
      '<div class="card">' +
        '<p class="eyebrow">Дни плана</p>' +
        '<div class="quran-plan-days">' + daysHtml + '</div>' +
      '</div>';

    var back = document.getElementById('quranPlanBackBtn');
    if (back) {
      back.addEventListener('click', function () {
        state.tab = 'quran';
        state.quranSurah = null;
        state.quranAyah = null;
        render();
      });
    }
    var surahSelect = document.getElementById('quranPlanSurah');
    if (surahSelect) {
      surahSelect.addEventListener('change', function (event) {
        var value = Number(event.target.value);
        if (!(value >= 1 && value <= 114)) return;
        if (Number(state.quranReadingPlan.surah) === value) return;
        state.quranReadingPlan = { surah: value, perDay: state.quranReadingPlan.perDay, day: 1, completed: [], configured: true };
        saveQuranReadingPlan();
        scheduleNotifications();
        render();
      });
    }
    var perButtons = root.querySelectorAll('[data-quran-plan-per]');
    for (var p = 0; p < perButtons.length; p++) {
      perButtons[p].addEventListener('click', function (event) {
        var value = Number(event.currentTarget.getAttribute('data-quran-plan-per'));
        if (value !== 5 && value !== 10 && value !== 20) return;
        if (Number(state.quranReadingPlan.perDay) === value) return;
        state.quranReadingPlan = { surah: state.quranReadingPlan.surah, perDay: value, day: 1, completed: [], configured: true };
        saveQuranReadingPlan();
        scheduleNotifications();
        render();
      });
    }
    var readBtn = document.getElementById('quranPlanReadBtn');
    if (readBtn) {
      readBtn.addEventListener('click', function () {
        var planNow = state.quranReadingPlan;
        var metaNow = findQuranSurahMeta(planNow.surah);
        if (!metaNow) return;
        if (!planNow.configured) {
          planNow.configured = true;
          saveQuranReadingPlan();
          scheduleNotifications();
        }
        var range = quranPlanRange(metaNow, planNow.perDay, planNow.day);
        state.tab = 'quran';
        state.quranSurah = null;
        state.quranAyah = null;
        openQuranSurah(planNow.surah, range.from);
      });
    }
    var doneBtn = document.getElementById('quranPlanDoneBtn');
    if (doneBtn) {
      doneBtn.addEventListener('click', function () {
        var planNow = state.quranReadingPlan;
        var metaNow = findQuranSurahMeta(planNow.surah);
        if (!metaNow) return;
        var total = quranPlanTotalDays(metaNow, planNow.perDay);
        if (!(total > 0)) return;
        if (planNow.completed.indexOf(planNow.day) === -1) {
          planNow.completed.push(planNow.day);
          planNow.completed.sort(function (a, b) { return a - b; });
        }
        var next = 0;
        for (var day = 1; day <= total; day++) {
          if (planNow.completed.indexOf(day) === -1) { next = day; break; }
        }
        if (next) planNow.day = next;
        planNow.configured = true;
        saveQuranReadingPlan();
        scheduleNotifications();
        render();
      });
    }
  }

  function renderQuranBookmarks(root) {
    var ready = !!(state.quranSurahs.length && state.quranData && state.quranData.chapters);
    if (!ready) {
      root.innerHTML =
        '<div class="view-head">' +
          '<button type="button" class="icon-btn plain" id="quranBookmarksBackBtn" aria-label="Назад">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
          '</button>' +
          '<h1>Закладки</h1>' +
        '</div>' +
        '<div class="empty" id="quranBookmarksLoading">Загрузка закладок…</div>';
      var loadingBack = document.getElementById('quranBookmarksBackBtn');
      if (loadingBack) {
        loadingBack.addEventListener('click', function () {
          state.tab = 'quran';
          state.quranSurah = null;
          state.quranAyah = null;
          render();
        });
      }
      Promise.all([
        state.quranSurahs.length ? Promise.resolve() : loadQuranIndex(),
        state.quranData && state.quranData.chapters ? Promise.resolve() : loadQuranText()
      ]).then(function () {
        if (state.tab === 'quranbookmarks') render();
      }).catch(function () {
        if (state.tab !== 'quranbookmarks') return;
        var loading = document.getElementById('quranBookmarksLoading');
        if (loading) loading.textContent = 'Не удалось загрузить закладки. Проверьте интернет и попробуйте снова.';
      });
      return;
    }
    var html = '';
    for (var i = 0; i < state.quranBookmarks.length; i++) {
      var key = String(state.quranBookmarks[i] || '');
      var parts = key.split(':');
      var surah = Number(parts[0]);
      var ayah = Number(parts[1]);
      if (!(surah >= 1 && surah <= 114) || !(ayah >= 1)) continue;
      var meta = findQuranSurahMeta(surah);
      var chapter = state.quranData.chapters[surah];
      var translation = chapter && chapter.translation ? (chapter.translation[ayah] || '') : '';
      if (!translation && !meta) continue;
      var surahName = meta ? meta.name : ('Сура ' + surah);
      html +=
        '<div class="card quran-bmark-card" data-quran-bmark-open="' + esc(key) + '">' +
          '<div class="quran-bmark-head">' +
            '<div class="quran-bmark-title-wrap">' +
              '<p class="eyebrow quran-bmark-surah">' + esc(surahName) + '</p>' +
              '<p class="quran-bmark-ref">Аят ' + esc(surah + ':' + ayah) + '</p>' +
            '</div>' +
            '<button type="button" class="quran-ayah-btn active" data-quran-bmark-remove="' + esc(key) + '" aria-label="Убрать из закладок" title="Убрать из закладок">' + ICONS.bookmarkFill + '</button>' +
          '</div>' +
          (translation ? '<p class="card-text muted quran-bmark-text">' + escBr(translation) + '</p>' : '') +
        '</div>';
    }
    if (!html) {
      html = '<div class="empty">Закладок пока нет. Откройте суру, нажмите на значок закладки в карточке аята — он появится здесь.</div>';
    }
    root.innerHTML =
      '<div class="view-head">' +
        '<button type="button" class="icon-btn plain" id="quranBookmarksBackBtn" aria-label="Назад">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</button>' +
        '<h1>Закладки</h1>' +
      '</div>' +
      '<div class="list quran-bmark-list">' + html + '</div>';

    var back = document.getElementById('quranBookmarksBackBtn');
    if (back) {
      back.addEventListener('click', function () {
        state.tab = 'quran';
        state.quranSurah = null;
        state.quranAyah = null;
        render();
      });
    }
    var cards = root.querySelectorAll('[data-quran-bmark-open]');
    for (var c = 0; c < cards.length; c++) {
      cards[c].addEventListener('click', function (event) {
        if (event.target && event.target.closest && event.target.closest('[data-quran-bmark-remove]')) return;
        var key = event.currentTarget.getAttribute('data-quran-bmark-open');
        var parts = String(key || '').split(':');
        var s = Number(parts[0]);
        var ay = Number(parts[1]);
        if (!(s >= 1 && s <= 114) || !(ay >= 1)) return;
        state.tab = 'quran';
        state.quranSurah = null;
        state.quranAyah = null;
        openQuranSurah(s, ay);
      });
    }
    var removeButtons = root.querySelectorAll('[data-quran-bmark-remove]');
    for (var r = 0; r < removeButtons.length; r++) {
      removeButtons[r].addEventListener('click', function (event) {
        event.stopPropagation();
        var key = event.currentTarget.getAttribute('data-quran-bmark-remove');
        var parts = String(key || '').split(':');
        var s = Number(parts[0]);
        var ay = Number(parts[1]);
        if (!(s >= 1 && s <= 114) || !(ay >= 1)) return;
        var index = state.quranBookmarks.indexOf(quranBookmarkKey(s, ay));
        if (index !== -1) {
          state.quranBookmarks.splice(index, 1);
          saveQuranBookmarks();
        }
        render();
      });
    }
  }

  function renderQuranDownloads(root) {
    if (!state.quranSurahs.length) {
      root.innerHTML =
        '<div class="view-head">' +
          '<button type="button" class="icon-btn plain" id="quranDownloadsBackBtn" aria-label="Назад">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
          '</button>' +
          '<h1>Скачанные суры</h1>' +
        '</div>' +
        '<div class="empty" id="quranDownloadsLoading">Загрузка…</div>';
      var loadingBack = document.getElementById('quranDownloadsBackBtn');
      if (loadingBack) {
        loadingBack.addEventListener('click', function () {
          state.tab = 'quran';
          state.quranSurah = null;
          state.quranAyah = null;
          render();
        });
      }
      loadQuranIndex().then(function () {
        if (state.tab === 'qurandownloads') render();
      }).catch(function () {
        if (state.tab !== 'qurandownloads') return;
        var loading = document.getElementById('quranDownloadsLoading');
        if (loading) loading.textContent = 'Не удалось загрузить список сур. Проверьте интернет.';
      });
      return;
    }
    root.innerHTML =
      '<div class="view-head">' +
        '<button type="button" class="icon-btn plain" id="quranDownloadsBackBtn" aria-label="Назад">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</button>' +
        '<h1>Скачанные суры</h1>' +
      '</div>' +
      '<div id="quranDownloadsList" class="list"><div class="empty">Загрузка…</div></div>';

    var back = document.getElementById('quranDownloadsBackBtn');
    if (back) {
      back.addEventListener('click', function () {
        state.tab = 'quran';
        state.quranSurah = null;
        state.quranAyah = null;
        render();
      });
    }
    renderQuranDownloadsList();
  }

  function renderQuranDownloadsList() {
    var list = document.getElementById('quranDownloadsList');
    if (!list) return;
    scanQuranDownloads().then(function (items) {
      if (state.tab !== 'qurandownloads') return;
      var currentList = document.getElementById('quranDownloadsList');
      if (!currentList) return;
      if (!items.length) {
        currentList.innerHTML = '<div class="empty">Скачанных сур пока нет. Откройте суру, нажмите «Скачать озвучку» — после загрузки она появится здесь и её можно будет слушать без интернета.</div>';
        return;
      }
      var html = '';
      for (var i = 0; i < items.length; i++) {
        var item = items[i];
        var meta = findQuranSurahMeta(item.surah);
        if (!meta) continue;
        var key = item.surah + ':' + item.reciter;
        html +=
          '<div class="card quran-dl-card">' +
            '<div class="quran-dl-main">' +
              '<p class="eyebrow quran-dl-surah">' + esc(meta.name) + '</p>' +
              '<p class="quran-dl-reciter">' + esc(quranReciterName(item.reciter)) + '</p>' +
              '<p class="quran-dl-count">' + esc(ayahCountLabel(item.count)) + '</p>' +
            '</div>' +
            '<div class="quran-dl-actions">' +
              '<button type="button" class="btn small gold quran-dl-listen" data-quran-dl-listen="' + esc(key) + '" aria-label="Слушать суру ' + esc(meta.name) + '">' + ICONS.play + '<span>Слушать</span></button>' +
              '<button type="button" class="btn small quran-dl-remove" data-quran-dl-remove="' + esc(key) + '" aria-label="Удалить озвучку суры ' + esc(meta.name) + '">Удалить</button>' +
            '</div>' +
          '</div>';
      }
      if (!html) {
        currentList.innerHTML = '<div class="empty">Скачанных сур пока нет. Откройте суру, нажмите «Скачать озвучку» — после загрузки она появится здесь и её можно будет слушать без интернета.</div>';
        return;
      }
      currentList.innerHTML = html;
      var listenButtons = currentList.querySelectorAll('[data-quran-dl-listen]');
      for (var lb = 0; lb < listenButtons.length; lb++) {
        listenButtons[lb].addEventListener('click', function (event) {
          var key = String(event.currentTarget.getAttribute('data-quran-dl-listen') || '');
          var parts = key.split(':');
          var surah = Number(parts[0]);
          var reciter = parts.slice(1).join(':');
          if (!(surah >= 1 && surah <= 114) || !reciter) return;
          if (currentQuranReciter() !== reciter) {
            state.quranReciter = reciter;
            storeSet('quranReciter', reciter);
          }
          state.tab = 'quran';
          state.quranSurah = null;
          state.quranAyah = null;
          openQuranSurahAndPlay(surah);
        });
      }
      var removeButtons = currentList.querySelectorAll('[data-quran-dl-remove]');
      for (var rb = 0; rb < removeButtons.length; rb++) {
        removeButtons[rb].addEventListener('click', function (event) {
          var key = String(event.currentTarget.getAttribute('data-quran-dl-remove') || '');
          var parts = key.split(':');
          var surah = Number(parts[0]);
          var reciter = parts.slice(1).join(':');
          if (!(surah >= 1 && surah <= 114) || !reciter) return;
          var meta = findQuranSurahMeta(surah);
          if (!meta) return;
          removeQuranSurahAudio(surah, Number(meta.ayahs) || 0, reciter);
        });
      }
    });
  }

  function renderQuranNotes(root) {
    var ready = !!(state.quranSurahs.length && state.quranData && state.quranData.chapters);
    if (!ready) {
      root.innerHTML =
        '<div class="view-head">' +
          '<button type="button" class="icon-btn plain" id="quranNotesBackBtn" aria-label="Назад">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
          '</button>' +
          '<h1>Заметки</h1>' +
        '</div>' +
        '<div class="empty" id="quranNotesLoading">Загрузка заметок…</div>';
      var loadingBack = document.getElementById('quranNotesBackBtn');
      if (loadingBack) {
        loadingBack.addEventListener('click', function () {
          state.tab = 'quran';
          state.quranSurah = null;
          state.quranAyah = null;
          render();
        });
      }
      Promise.all([
        state.quranSurahs.length ? Promise.resolve() : loadQuranIndex(),
        state.quranData && state.quranData.chapters ? Promise.resolve() : loadQuranText()
      ]).then(function () {
        if (state.tab === 'qurannotes') render();
      }).catch(function () {
        if (state.tab !== 'qurannotes') return;
        var loading = document.getElementById('quranNotesLoading');
        if (loading) loading.textContent = 'Не удалось загрузить заметки. Проверьте интернет и попробуйте снова.';
      });
      return;
    }
    var entries = [];
    for (var key in state.quranNotes) {
      if (!Object.prototype.hasOwnProperty.call(state.quranNotes, key)) continue;
      if (!/^\d{1,3}:\d{1,3}$/.test(key)) continue;
      var parts = key.split(':');
      var surah = Number(parts[0]);
      var ayah = Number(parts[1]);
      if (surah < 1 || surah > 114 || ayah < 1) continue;
      var text = String(state.quranNotes[key] == null ? '' : state.quranNotes[key]).trim();
      if (!text) continue;
      entries.push({ key: key, surah: surah, ayah: ayah, text: text });
    }
    entries.sort(function (a, b) {
      if (a.surah !== b.surah) return a.surah - b.surah;
      return a.ayah - b.ayah;
    });
    function renderQuranNotesList() {
      var list = document.getElementById('quranNotesList');
      if (!list) return;
      var query = norm(state.quranNotesQuery);
      var html = '';
      for (var i = 0; i < entries.length; i++) {
        var entry = entries[i];
        var meta = findQuranSurahMeta(entry.surah);
        var surahName = meta ? meta.name : ('Сура ' + entry.surah);
        var chapter = state.quranData.chapters[entry.surah];
        var translation = chapter && chapter.translation ? (chapter.translation[entry.ayah] || '') : '';
        if (translation.length > 160) translation = translation.slice(0, 160).trim() + '…';
        var ref = entry.surah + ':' + entry.ayah;
        if (query && norm([surahName, ref, translation, entry.text].join(' ')).indexOf(query) === -1) continue;
        html +=
          '<div class="card quran-note-card" data-quran-note-open="' + esc(entry.key) + '">' +
            '<div class="quran-note-card-head">' +
              '<div class="quran-note-card-title">' +
                '<p class="eyebrow quran-note-surah">' + esc(surahName) + '</p>' +
                '<p class="quran-note-ref">Аят ' + esc(ref) + '</p>' +
              '</div>' +
              '<button type="button" class="btn small quran-note-delete-btn" data-quran-note-remove="' + esc(entry.key) + '" aria-label="Удалить заметку к аяту ' + esc(ref) + '">Удалить</button>' +
            '</div>' +
            '<p class="quran-note-card-text">' + escBr(entry.text) + '</p>' +
            (translation ? '<p class="card-text muted quran-note-translation">' + escBr(translation) + '</p>' : '') +
          '</div>';
      }
      if (!html) {
        html = query
          ? '<div class="empty">Ничего не найдено.</div>'
          : '<div class="empty">Заметок пока нет. Откройте суру, нажмите на значок карандаша в карточке аята и сохраните заметку — она появится здесь.</div>';
      }
      list.innerHTML = html;
      var cards = list.querySelectorAll('[data-quran-note-open]');
      for (var c = 0; c < cards.length; c++) {
        cards[c].addEventListener('click', function (event) {
          if (event.target && event.target.closest && event.target.closest('[data-quran-note-remove]')) return;
          var key = String(event.currentTarget.getAttribute('data-quran-note-open') || '');
          var parts = key.split(':');
          var s = Number(parts[0]);
          var ay = Number(parts[1]);
          if (!(s >= 1 && s <= 114) || !(ay >= 1)) return;
          state.tab = 'quran';
          state.quranSurah = null;
          state.quranAyah = null;
          openQuranSurah(s, ay);
        });
      }
      var removeButtons = list.querySelectorAll('[data-quran-note-remove]');
      for (var r = 0; r < removeButtons.length; r++) {
        removeButtons[r].addEventListener('click', function (event) {
          event.stopPropagation();
          var key = String(event.currentTarget.getAttribute('data-quran-note-remove') || '');
          var parts = key.split(':');
          var s = Number(parts[0]);
          var ay = Number(parts[1]);
          if (!(s >= 1 && s <= 114) || !(ay >= 1)) return;
          if (!window.confirm('Удалить заметку к аяту ' + s + ':' + ay + '?')) return;
          saveQuranNote(s, ay, '');
          render();
        });
      }
    }
    root.innerHTML =
      '<div class="view-head">' +
        '<button type="button" class="icon-btn plain" id="quranNotesBackBtn" aria-label="Назад">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</button>' +
        '<h1>Заметки</h1>' +
      '</div>' +
      '<input id="quranNotesSearch" class="search-input" type="search" placeholder="Поиск по заметкам" value="' + esc(state.quranNotesQuery) + '" autocomplete="off">' +
      '<button type="button" class="btn quran-notes-save" id="quranNotesSaveBtn">Сохранить в файл</button>' +
      '<div id="quranNotesList" class="list quran-bmark-list"></div>';

    var saveNotesBtn = document.getElementById('quranNotesSaveBtn');
    if (saveNotesBtn) {
      saveNotesBtn.addEventListener('click', function () {
        if (!entries.length) {
          toast('Заметок пока нет — добавьте заметку к аяту, и её можно будет сохранить в файл');
          return;
        }
        var lines = ['Яхья — заметки к аятам Корана', ''];
        for (var n = 0; n < entries.length; n++) {
          var noteEntry = entries[n];
          var noteMeta = findQuranSurahMeta(noteEntry.surah);
          var noteSurahName = noteMeta ? noteMeta.name : ('Сура ' + noteEntry.surah);
          var noteChapter = state.quranData && state.quranData.chapters ? state.quranData.chapters[noteEntry.surah] : null;
          var noteTranslation = noteChapter && noteChapter.translation ? String(noteChapter.translation[noteEntry.ayah] || '').trim() : '';
          lines.push('Сура «' + noteSurahName + '» · аят ' + noteEntry.surah + ':' + noteEntry.ayah);
          if (noteTranslation) lines.push('Перевод: ' + noteTranslation);
          lines.push('Заметка: ' + noteEntry.text);
          lines.push('');
        }
        try {
          var blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
          var url = URL.createObjectURL(blob);
          var link = document.createElement('a');
          link.href = url;
          link.download = 'yahya-quran-notes.txt';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
          toast('Файл сохранён');
        } catch (e) {
          toast('Не удалось сохранить файл');
        }
      });
    }

    var back = document.getElementById('quranNotesBackBtn');
    if (back) {
      back.addEventListener('click', function () {
        state.tab = 'quran';
        state.quranSurah = null;
        state.quranAyah = null;
        render();
      });
    }
    var notesSearch = document.getElementById('quranNotesSearch');
    if (notesSearch) {
      notesSearch.addEventListener('input', function (event) {
        state.quranNotesQuery = event.target.value;
        renderQuranNotesList();
      });
    }
    renderQuranNotesList();
  }

  function renderQuranSearch(root) {
    var ready = !!(state.quranSurahs.length && state.quranData && state.quranData.chapters);
    var backSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    if (!ready) {
      root.innerHTML =
        '<div class="view-head">' +
          '<button type="button" class="icon-btn plain" id="quranTextSearchBackBtn" aria-label="Назад">' + backSvg + '</button>' +
          '<h1>Поиск по Корану</h1>' +
        '</div>' +
        '<div class="empty" id="quranTextSearchLoading">Загрузка текста Корана…</div>';
      var loadingBack = document.getElementById('quranTextSearchBackBtn');
      if (loadingBack) {
        loadingBack.addEventListener('click', function () {
          state.tab = 'quran';
          state.quranSurah = null;
          state.quranAyah = null;
          render();
        });
      }
      Promise.all([
        state.quranSurahs.length ? Promise.resolve() : loadQuranIndex(),
        state.quranData && state.quranData.chapters ? Promise.resolve() : loadQuranText()
      ]).then(function () {
        if (state.tab === 'quransearch') render();
      }).catch(function () {
        if (state.tab !== 'quransearch') return;
        var loading = document.getElementById('quranTextSearchLoading');
        if (loading) loading.textContent = 'Не удалось загрузить текст Корана. Проверьте интернет и попробуйте снова.';
      });
      return;
    }
    root.innerHTML =
      '<div class="view-head">' +
        '<button type="button" class="icon-btn plain" id="quranTextSearchBackBtn" aria-label="Назад">' + backSvg + '</button>' +
        '<h1>Поиск по Корану</h1>' +
      '</div>' +
      '<input id="quranTextSearchInput" class="search-input quran-search" type="search" placeholder="Слово, фраза или 78:8" value="' + esc(state.quranAyahQuery) + '" autocomplete="off">' +
      '<p class="quran-text-search-count" id="quranTextSearchCount"></p>' +
      '<div id="quranTextSearchResults" class="list"></div>';

    var back = document.getElementById('quranTextSearchBackBtn');
    if (back) {
      back.addEventListener('click', function () {
        state.tab = 'quran';
        state.quranSurah = null;
        state.quranAyah = null;
        render();
      });
    }
    var input = document.getElementById('quranTextSearchInput');
    if (input) {
      input.addEventListener('input', function (event) {
        state.quranAyahQuery = event.target.value;
        renderQuranSearchResults();
      });
      input.addEventListener('keydown', function (event) {
        if (event.key !== 'Enter') return;
        var ref = parseQuranRef(event.target.value);
        if (!ref) return;
        var count = quranAyahCount(ref.surah);
        if (count && ref.ayah > count) return;
        event.preventDefault();
        openQuranRef(ref);
      });
    }
    renderQuranSearchResults();
  }

  function renderQuranSearchResults() {
    var list = document.getElementById('quranTextSearchResults');
    var countEl = document.getElementById('quranTextSearchCount');
    if (!list) return;
    var rawQuery = String(state.quranAyahQuery || '');
    var query = norm(rawQuery);
    if (countEl) countEl.textContent = '';
    if (!query) {
      list.innerHTML = '<div class="empty">Введите слово, фразу или ссылку вида 78:8 — поищем по переводу, транскрипции и арабскому тексту всех сур Корана.</div>';
      return;
    }
    var ref = parseQuranRef(rawQuery);
    var limit = 80;
    var matches = [];
    var total = 0;
    if (ref) {
      var refChapter = state.quranData && state.quranData.chapters ? state.quranData.chapters[ref.surah] : null;
      var refMeta = findQuranSurahMeta(ref.surah);
      var refCount = refChapter ? Number(refChapter.count) : quranAyahCount(ref.surah);
      if (refCount && ref.ayah > refCount) {
        list.innerHTML = '<div class="empty quran-ref-error">В суре «' + esc(refMeta ? refMeta.name : ('№ ' + ref.surah)) + '» ' + esc(ayahCountLabel(refCount)) +
          ' — аята ' + esc(ref.ayah) + ' нет.</div>';
        return;
      }
      matches.push({ surah: ref.surah, ayah: ref.ayah });
      total = 1;
    } else {
      for (var s = 1; s <= 114; s++) {
        var chapter = state.quranData && state.quranData.chapters ? state.quranData.chapters[s] : null;
        if (!chapter) continue;
        for (var a = 1; a <= chapter.count; a++) {
          if ((chapter.hay[a] || '').indexOf(query) === -1) continue;
          total += 1;
          if (matches.length < limit) matches.push({ surah: s, ayah: a });
        }
      }
    }
    if (!total) {
      list.innerHTML = '<div class="empty">Ничего не найдено.</div>';
      return;
    }
    if (countEl) countEl.textContent = total === 1 ? 'Найден 1 аят' : 'Найдено аятов: ' + total;
    var html = '';
    for (var i = 0; i < matches.length; i++) {
      var m = matches[i];
      var meta = findQuranSurahMeta(m.surah);
      var surahName = meta ? meta.name : ('Сура ' + m.surah);
      var ch = state.quranData.chapters[m.surah];
      var translation = ch && ch.translation ? String(ch.translation[m.ayah] || '') : '';
      var fragment = ref ? translation : searchFragment(translation, query);
      html +=
        '<button type="button" class="quran-text-search-card" data-quran-search-open="' + m.surah + ':' + m.ayah + '">' +
          '<span class="quran-text-search-surah">' + esc(surahName) + '</span>' +
          '<span class="quran-text-search-ref">Аят ' + esc(m.surah + ':' + m.ayah) + '</span>' +
          (fragment ? '<span class="quran-text-search-fragment">' + esc(fragment) + '</span>' : '') +
        '</button>';
    }
    if (total > matches.length) {
      html += '<p class="hint" style="margin:4px">Показаны первые ' + matches.length + ' из ' + total + ' — уточните запрос.</p>';
    }
    list.innerHTML = html;
    var buttons = list.querySelectorAll('[data-quran-search-open]');
    for (var b = 0; b < buttons.length; b++) {
      buttons[b].addEventListener('click', function (event) {
        var parts = String(event.currentTarget.getAttribute('data-quran-search-open') || '').split(':');
        var s = Number(parts[0]);
        var ay = Number(parts[1]);
        if (!(s >= 1 && s <= 114) || !(ay >= 1)) return;
        state.tab = 'quran';
        state.quranSurah = null;
        state.quranAyah = null;
        openQuranSurah(s, ay);
      });
    }
  }

  function renderQuranStats(root) {
    if (!state.quranSurahs.length) {
      root.innerHTML =
        '<div class="view-head">' +
          '<button type="button" class="icon-btn plain" id="quranStatsBackBtn" aria-label="Назад">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
          '</button>' +
          '<h1>Статистика</h1>' +
        '</div>' +
        '<div class="empty" id="quranStatsLoading">Загрузка…</div>';
      var loadingBack = document.getElementById('quranStatsBackBtn');
      if (loadingBack) {
        loadingBack.addEventListener('click', function () {
          state.tab = 'quran';
          state.quranSurah = null;
          state.quranAyah = null;
          render();
        });
      }
      loadQuranIndex().then(function () {
        if (state.tab === 'quranstats') render();
      }).catch(function () {
        if (state.tab !== 'quranstats') return;
        var loading = document.getElementById('quranStatsLoading');
        if (loading) loading.textContent = 'Не удалось загрузить статистику. Проверьте интернет.';
      });
      return;
    }
    var khatmCount = state.quranKhatm.length;
    var learnedCount = state.quranLearnedAyahs.length;
    var notesCount = Object.keys(state.quranNotes).length;
    var bookmarksCount = state.quranBookmarks.length;
    var plan = state.quranReadingPlan;
    var planMeta = findQuranSurahMeta(plan.surah);
    var planTotal = planMeta ? quranPlanTotalDays(planMeta, plan.perDay) : 0;
    var planDone = 0;
    if (planTotal > 0) {
      for (var d = 0; d < plan.completed.length; d++) {
        var dayNum = Number(plan.completed[d]);
        if (dayNum >= 1 && dayNum <= planTotal) planDone += 1;
      }
    }
    var planPercent = planTotal > 0 ? Math.min(100, Math.round(planDone * 100 / planTotal)) : 0;
    root.innerHTML =
      '<div class="view-head">' +
        '<button type="button" class="icon-btn plain" id="quranStatsBackBtn" aria-label="Назад">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</button>' +
        '<h1>Статистика</h1>' +
      '</div>' +
      '<div class="quran-stats-grid">' +
        '<div class="card quran-stat-card">' +
          '<span class="quran-stat-value">' + esc(khatmCount) + '</span>' +
          '<span class="quran-stat-label">Прочитано сур</span>' +
        '</div>' +
        '<div class="card quran-stat-card">' +
          '<span class="quran-stat-value">' + esc(learnedCount) + '</span>' +
          '<span class="quran-stat-label">Выучено аятов</span>' +
        '</div>' +
        '<div class="card quran-stat-card">' +
          '<span class="quran-stat-value">' + esc(notesCount) + '</span>' +
          '<span class="quran-stat-label">Заметки</span>' +
        '</div>' +
        '<div class="card quran-stat-card">' +
          '<span class="quran-stat-value">' + esc(bookmarksCount) + '</span>' +
          '<span class="quran-stat-label">Закладки</span>' +
        '</div>' +
      '</div>' +
      '<div class="card quran-stats-plan">' +
        '<p class="eyebrow">План чтения Корана</p>' +
        (planTotal > 0 && planMeta
          ? '<p class="quran-stats-plan-title">' + esc(planMeta.name) + ' · ' + esc(plan.perDay) + ' аятов в день</p>' +
            '<div class="quran-plan-track"><div class="quran-plan-fill" style="width:' + planPercent + '%"></div></div>' +
            '<p class="quran-plan-progress-text">' + (planDone >= planTotal ? 'План выполнен · ' : '') + 'Пройдено дней: ' + esc(planDone) + ' из ' + esc(planTotal) + '</p>'
          : '<p class="card-text muted">План чтения пока не настроен.</p>') +
      '</div>';

    var back = document.getElementById('quranStatsBackBtn');
    if (back) {
      back.addEventListener('click', function () {
        state.tab = 'quran';
        state.quranSurah = null;
        state.quranAyah = null;
        render();
      });
    }
  }

  var QURAN_KHATM_TOTAL = 114;
  var QURAN_KHATM_RADIUS = 54;
  var QURAN_KHATM_LENGTH = 2 * Math.PI * QURAN_KHATM_RADIUS;

  function quranKhatmCountLabel(done) {
    return 'Прочитано ' + done + ' из ' + QURAN_KHATM_TOTAL;
  }

  function updateQuranKhatmUi() {
    var done = state.quranKhatm.length;
    var frac = Math.max(0, Math.min(1, done / QURAN_KHATM_TOTAL));
    var count = document.getElementById('quranKhatmCount');
    if (count) count.textContent = quranKhatmCountLabel(done);
    var percent = document.getElementById('quranKhatmPercent');
    if (percent) percent.textContent = Math.round(frac * 100) + '%';
    var ring = document.getElementById('quranKhatmRing');
    if (ring) ring.setAttribute('stroke-dashoffset', String(QURAN_KHATM_LENGTH * (1 - frac)));
    var rows = document.querySelectorAll('[data-quran-khatm]');
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      var n = Number(row.getAttribute('data-quran-khatm'));
      var read = state.quranKhatm.indexOf(n) !== -1;
      row.classList.toggle('read', read);
      row.setAttribute('aria-pressed', read ? 'true' : 'false');
      var mark = row.querySelector('.quran-khatm-mark');
      if (mark) mark.textContent = read ? '✓' : '';
    }
  }

  function renderQuranKhatm(root) {
    if (!state.quranSurahs.length) {
      root.innerHTML =
        '<div class="view-head">' +
          '<button type="button" class="icon-btn plain" id="quranKhatmBackBtn" aria-label="Назад">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
          '</button>' +
          '<h1>Хатм</h1>' +
        '</div>' +
        '<div class="empty" id="quranKhatmLoading">Загрузка…</div>';
      var loadingBack = document.getElementById('quranKhatmBackBtn');
      if (loadingBack) {
        loadingBack.addEventListener('click', function () {
          state.tab = 'quran';
          state.quranSurah = null;
          state.quranAyah = null;
          render();
        });
      }
      loadQuranIndex().then(function () {
        if (state.tab === 'qurankhatm') render();
      }).catch(function () {
        if (state.tab !== 'qurankhatm') return;
        var loading = document.getElementById('quranKhatmLoading');
        if (loading) loading.textContent = 'Не удалось загрузить список сур. Проверьте интернет.';
      });
      return;
    }
    var done = state.quranKhatm.length;
    var frac = Math.max(0, Math.min(1, done / QURAN_KHATM_TOTAL));
    var rowsHtml = '';
    for (var i = 0; i < state.quranSurahs.length; i++) {
      var surah = state.quranSurahs[i];
      if (!surah || !surah.n) continue;
      var n = Number(surah.n);
      var read = state.quranKhatm.indexOf(n) !== -1;
      rowsHtml +=
        '<button type="button" class="quran-khatm-row' + (read ? ' read' : '') + '" data-quran-khatm="' + esc(n) + '" aria-pressed="' + (read ? 'true' : 'false') + '">' +
          '<span class="quran-khatm-num">' + esc(n) + '</span>' +
          '<span class="quran-khatm-name">' + esc(surah.name) + '</span>' +
          '<span class="quran-khatm-mark" aria-hidden="true">' + (read ? '✓' : '') + '</span>' +
        '</button>';
    }
    root.innerHTML =
      '<div class="view-head">' +
        '<button type="button" class="icon-btn plain" id="quranKhatmBackBtn" aria-label="Назад">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</button>' +
        '<h1>Хатм</h1>' +
      '</div>' +
      '<div class="card quran-khatm-progress">' +
        '<div class="quran-khatm-ring">' +
          '<svg viewBox="0 0 140 140" aria-hidden="true">' +
            '<circle class="ring-track" cx="70" cy="70" r="' + QURAN_KHATM_RADIUS + '"></circle>' +
            '<circle class="ring-progress" id="quranKhatmRing" cx="70" cy="70" r="' + QURAN_KHATM_RADIUS + '" stroke-dasharray="' + QURAN_KHATM_LENGTH + '" stroke-dashoffset="' + (QURAN_KHATM_LENGTH * (1 - frac)) + '"></circle>' +
          '</svg>' +
          '<div class="quran-khatm-ring-center">' +
            '<span class="quran-khatm-percent" id="quranKhatmPercent">' + Math.round(frac * 100) + '%</span>' +
          '</div>' +
        '</div>' +
        '<p class="quran-khatm-count" id="quranKhatmCount">' + esc(quranKhatmCountLabel(done)) + '</p>' +
      '</div>' +
      '<div class="card quran-khatm-list">' + rowsHtml + '</div>' +
      '<button type="button" class="btn quran-khatm-reset" id="quranKhatmResetBtn">Сбросить прогресс</button>';

    var back = document.getElementById('quranKhatmBackBtn');
    if (back) {
      back.addEventListener('click', function () {
        state.tab = 'quran';
        state.quranSurah = null;
        state.quranAyah = null;
        render();
      });
    }
    var rows = root.querySelectorAll('[data-quran-khatm]');
    for (var r = 0; r < rows.length; r++) {
      rows[r].addEventListener('click', function (event) {
        var surahNumber = Number(event.currentTarget.getAttribute('data-quran-khatm'));
        if (!(surahNumber >= 1 && surahNumber <= 114)) return;
        var index = state.quranKhatm.indexOf(surahNumber);
        if (index === -1) state.quranKhatm.push(surahNumber);
        else state.quranKhatm.splice(index, 1);
        state.quranKhatm.sort(function (a, b) { return a - b; });
        saveQuranKhatm();
        updateQuranKhatmUi();
      });
    }
    var resetBtn = document.getElementById('quranKhatmResetBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (!state.quranKhatm.length) return;
        if (!window.confirm('Сбросить отметки прочитанных сур?')) return;
        state.quranKhatm = [];
        saveQuranKhatm();
        render();
      });
    }
  }

  function renderQuranCards(root) {
    var surah = Number(state.quranSurah);
    if (!(surah >= 1 && surah <= 114)) {
      state.tab = 'quran';
      render();
      return;
    }
    var meta = findQuranSurahMeta(surah);
    var chapter = state.quranData && state.quranData.chapters ? state.quranData.chapters[surah] : null;
    if (!chapter) {
      root.innerHTML =
        '<div class="view-head">' +
          '<button type="button" class="icon-btn plain" id="quranCardsBackBtn" aria-label="Назад">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
          '</button>' +
          '<h1>Учить суру</h1>' +
        '</div>' +
        '<div class="empty" id="quranCardsLoading">Загрузка…</div>';
      var loadingBack = document.getElementById('quranCardsBackBtn');
      if (loadingBack) {
        loadingBack.addEventListener('click', function () {
          state.quranCardAyah = null;
          state.quranCardFlipped = false;
          state.tab = 'quran';
          render();
        });
      }
      Promise.all([
        state.quranSurahs.length ? Promise.resolve(state.quranSurahs) : loadQuranIndex().catch(function () { return []; }),
        loadQuranText()
      ]).then(function () {
        if (state.tab === 'qurancards' && Number(state.quranSurah) === surah) render();
      }).catch(function () {
        if (state.tab !== 'qurancards' || Number(state.quranSurah) !== surah) return;
        var loading = document.getElementById('quranCardsLoading');
        if (loading) loading.textContent = 'Не удалось загрузить суру. Проверьте интернет.';
      });
      return;
    }
    var total = chapter.count;
    var done = quranSurahLearnedCount(surah, total);
    var percent = total ? Math.round(done * 100 / total) : 0;
    var itemAyah = 0;
    if (state.quranCardAyah != null) {
      var candidate = Number(state.quranCardAyah);
      if (candidate >= 1 && candidate <= total && !isQuranAyahLearned(surah, candidate)) itemAyah = candidate;
    }
    if (!itemAyah) itemAyah = firstUnlearnedQuranAyah(surah, total);
    state.quranCardAyah = itemAyah || null;
    var cardHtml;
    if (!itemAyah) {
      cardHtml =
        '<div class="card name-cards-done">' +
          '<p class="name-title">Все аяты суры выучены</p>' +
          '<p class="card-text muted">' + (meta ? 'Сура «' + esc(meta.name) + '» · ' : '') + 'вы отметили все аяты как выученные.</p>' +
        '</div>';
    } else {
      var translation = chapter.translation[itemAyah] || '';
      var arabic = chapter.arabic[itemAyah] || '';
      var translit = chapter.translit[itemAyah] || '';
      cardHtml =
        '<div class="name-card-stage">' +
          '<button type="button" class="name-flip dua-flip" id="quranCardFlip" aria-label="Перевернуть карточку">' +
            '<span class="name-flip-inner' + (state.quranCardFlipped ? ' flipped' : '') + '">' +
              '<span class="name-flip-face name-flip-front dua-flip-face">' +
                '<span class="dua-flip-body">' +
                  '<span class="dua-flip-eyebrow">Аят ' + esc(itemAyah) + ' · Перевод</span>' +
                  '<span class="dua-flip-translation">' + escBr(translation) + '</span>' +
                  '<span class="name-flip-hint">Нажмите, чтобы увидеть арабский текст</span>' +
                '</span>' +
              '</span>' +
              '<span class="name-flip-face name-flip-back dua-flip-face">' +
                '<span class="dua-flip-body">' +
                  '<span class="dua-flip-eyebrow">Аят ' + esc(itemAyah) + '</span>' +
                  '<span class="arabic dua-flip-arabic" lang="ar" dir="rtl">' + esc(arabic) + '</span>' +
                  (translit ? '<span class="transcription dua-flip-transcription">' + escBr(translit) + '</span>' : '') +
                '</span>' +
              '</span>' +
            '</span>' +
          '</button>' +
        '</div>' +
        '<div class="name-cards-actions">' +
          '<button type="button" class="btn" id="quranCardUnknownBtn">Не знаю</button>' +
          '<button type="button" class="btn gold" id="quranCardKnownBtn">Знаю</button>' +
        '</div>';
    }
    root.innerHTML =
      '<div class="view-head">' +
        '<button type="button" class="icon-btn plain" id="quranCardsBackBtn" aria-label="Назад">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</button>' +
        '<h1>Учить суру</h1>' +
      '</div>' +
      '<div class="name-cards-progress">Выучено ' + esc(done) + ' из ' + esc(total) + '</div>' +
      '<div class="name-cards-track"><div class="name-cards-fill" style="width:' + percent + '%"></div></div>' +
      cardHtml +
      '<button type="button" class="btn quran-quiz-open" id="quranCardsQuizBtn">Проверить знания</button>';

    var cardsQuizBtn = document.getElementById('quranCardsQuizBtn');
    if (cardsQuizBtn) {
      cardsQuizBtn.addEventListener('click', function () {
        quranQuiz = null;
        quranQuizFrom = 'qurancards';
        state.quranCardFlipped = false;
        state.tab = 'quranquiz';
        render();
      });
    }
    var back = document.getElementById('quranCardsBackBtn');
    if (back) {
      back.addEventListener('click', function () {
        state.quranCardAyah = null;
        state.quranCardFlipped = false;
        state.tab = 'quran';
        render();
      });
    }
    var flip = document.getElementById('quranCardFlip');
    if (flip) {
      flip.addEventListener('click', function () {
        state.quranCardFlipped = !state.quranCardFlipped;
        var inner = flip.querySelector('.name-flip-inner');
        if (inner) inner.classList.toggle('flipped', state.quranCardFlipped);
      });
    }
    var unknown = document.getElementById('quranCardUnknownBtn');
    if (unknown && itemAyah) {
      unknown.addEventListener('click', function () {
        var next = nextUnlearnedQuranAyah(surah, total, itemAyah);
        state.quranCardAyah = next || null;
        state.quranCardFlipped = false;
        render();
      });
    }
    var known = document.getElementById('quranCardKnownBtn');
    if (known && itemAyah) {
      known.addEventListener('click', function () {
        markQuranAyahLearned(surah, itemAyah);
        var next = nextUnlearnedQuranAyah(surah, total, itemAyah);
        state.quranCardAyah = next || null;
        state.quranCardFlipped = false;
        render();
      });
    }
  }

  // MARK: - Quran knowledge quiz

  var quranQuiz = null;
  var quranQuizFrom = 'quran';

  function quranLearnedAyahEntries() {
    var out = [];
    var list = normalizeQuranLearnedAyahs(state.quranLearnedAyahs);
    for (var i = 0; i < list.length; i++) {
      var parts = list[i].split(':');
      var surah = Number(parts[0]);
      var ayah = Number(parts[1]);
      var chapter = state.quranData && state.quranData.chapters ? state.quranData.chapters[surah] : null;
      if (!chapter) continue;
      var arabic = chapter.arabic && chapter.arabic[ayah] ? String(chapter.arabic[ayah]).trim() : '';
      var translation = chapter.translation && chapter.translation[ayah] ? String(chapter.translation[ayah]).trim() : '';
      if (!arabic || !translation) continue;
      out.push({ surah: surah, ayah: ayah, arabic: arabic, translation: translation });
    }
    return out;
  }

  function buildQuranQuiz() {
    var learned = quranLearnedAyahEntries();
    if (learned.length < 4) return null;
    var chapters = state.quranData && state.quranData.chapters ? state.quranData.chapters : null;
    if (!chapters) return null;
    var items = [];
    for (var i = 0; i < learned.length; i++) {
      var entry = learned[i];
      var options = [entry.arabic];
      var guard = 0;
      while (options.length < 4 && guard < 200) {
        guard += 1;
        var s = 1 + Math.floor(Math.random() * 114);
        var chapter = chapters[s];
        if (!chapter || !(chapter.count > 0)) continue;
        var a = 1 + Math.floor(Math.random() * chapter.count);
        var text = chapter.arabic && chapter.arabic[a] ? String(chapter.arabic[a]).trim() : '';
        if (!text || options.indexOf(text) !== -1) continue;
        options.push(text);
      }
      if (options.length < 4) continue;
      for (var j = options.length - 1; j > 0; j--) {
        var k = Math.floor(Math.random() * (j + 1));
        var tmp = options[j];
        options[j] = options[k];
        options[k] = tmp;
      }
      items.push({
        surah: entry.surah,
        ayah: entry.ayah,
        translation: entry.translation,
        options: options,
        correctIndex: options.indexOf(entry.arabic)
      });
    }
    if (!items.length) return null;
    for (var q = items.length - 1; q > 0; q--) {
      var r = Math.floor(Math.random() * (q + 1));
      var t = items[q];
      items[q] = items[r];
      items[r] = t;
    }
    return { items: items, index: 0, correct: 0, answered: false, chosen: -1, done: false };
  }

  function renderQuranQuiz(root) {
    var ready = !!(state.quranSurahs.length && state.quranData && state.quranData.chapters);
    var backSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    function bindQuizBack() {
      var back = document.getElementById('quranQuizBackBtn');
      if (!back) return;
      back.addEventListener('click', function () {
        if (quranQuizFrom === 'qurancards' && Number(state.quranSurah) >= 1) {
          state.tab = 'qurancards';
        } else {
          state.tab = 'quran';
          state.quranSurah = null;
          state.quranAyah = null;
        }
        render();
      });
    }
    if (!ready) {
      root.innerHTML =
        '<div class="view-head">' +
          '<button type="button" class="icon-btn plain" id="quranQuizBackBtn" aria-label="Назад">' + backSvg + '</button>' +
          '<h1>Проверка знаний</h1>' +
        '</div>' +
        '<div class="empty" id="quranQuizLoading">Загрузка аятов…</div>';
      bindQuizBack();
      Promise.all([
        state.quranSurahs.length ? Promise.resolve() : loadQuranIndex(),
        state.quranData && state.quranData.chapters ? Promise.resolve() : loadQuranText()
      ]).then(function () {
        if (state.tab === 'quranquiz') render();
      }).catch(function () {
        if (state.tab !== 'quranquiz') return;
        var loading = document.getElementById('quranQuizLoading');
        if (loading) loading.textContent = 'Не удалось загрузить аяты. Проверьте интернет и попробуйте снова.';
      });
      return;
    }
    if (!quranQuiz) quranQuiz = buildQuranQuiz();
    if (!quranQuiz) {
      root.innerHTML =
        '<div class="view-head">' +
          '<button type="button" class="icon-btn plain" id="quranQuizBackBtn" aria-label="Назад">' + backSvg + '</button>' +
          '<h1>Проверка знаний</h1>' +
        '</div>' +
        '<div class="empty">Чтобы пройти проверку знаний, выучите хотя бы четыре аята в тренажёре «Учить карточками» — они появятся здесь.</div>';
      bindQuizBack();
      return;
    }
    var total = quranQuiz.items.length;
    var done = quranQuiz.done;
    var questionNumber = done ? total : quranQuiz.index + 1;
    var percent = total ? Math.round(questionNumber * 100 / total) : 0;
    var body = '';
    if (done) {
      body =
        '<div class="card quran-quiz-result">' +
          '<p class="eyebrow">Результат</p>' +
          '<p class="quran-quiz-score">Правильно ' + esc(quranQuiz.correct) + ' из ' + esc(total) + '</p>' +
        '</div>' +
        '<button type="button" class="btn gold quran-quiz-again" id="quranQuizAgainBtn">Ещё раз</button>';
    } else {
      var item = quranQuiz.items[quranQuiz.index];
      var optionsHtml = '';
      for (var i = 0; i < item.options.length; i++) {
        var cls = 'quran-quiz-option';
        if (quranQuiz.answered) {
          if (i === item.correctIndex) cls += ' correct';
          else if (i === quranQuiz.chosen) cls += ' wrong';
        }
        optionsHtml +=
          '<button type="button" class="' + cls + '" data-quran-quiz-option="' + i + '"' + (quranQuiz.answered ? ' disabled' : '') + '>' +
            '<span class="quran-quiz-option-text" lang="ar" dir="rtl">' + esc(item.options[i]) + '</span>' +
          '</button>';
      }
      var isLast = quranQuiz.index + 1 >= total;
      body =
        '<div class="card quran-quiz-card">' +
          '<p class="eyebrow">Перевод аята</p>' +
          '<p class="quran-quiz-translation">' + escBr(item.translation) + '</p>' +
        '</div>' +
        '<div class="quran-quiz-options">' + optionsHtml + '</div>' +
        '<button type="button" class="btn gold quran-quiz-next" id="quranQuizNextBtn"' + (quranQuiz.answered ? '' : ' hidden') + '>' + (isLast ? 'Результат' : 'Дальше') + '</button>';
    }
    root.innerHTML =
      '<div class="view-head">' +
        '<button type="button" class="icon-btn plain" id="quranQuizBackBtn" aria-label="Назад">' + backSvg + '</button>' +
        '<h1>Проверка знаний</h1>' +
      '</div>' +
      '<div class="name-cards-progress">Вопрос ' + esc(questionNumber) + ' из ' + esc(total) + '</div>' +
      '<div class="name-cards-track"><div class="name-cards-fill" style="width:' + percent + '%"></div></div>' +
      body;
    bindQuizBack();
    if (done) {
      var againBtn = document.getElementById('quranQuizAgainBtn');
      if (againBtn) {
        againBtn.addEventListener('click', function () {
          quranQuiz = buildQuranQuiz();
          render();
        });
      }
      return;
    }
    function applyQuizAnswerDom() {
      var current = quranQuiz.items[quranQuiz.index];
      var optionButtons = root.querySelectorAll('[data-quran-quiz-option]');
      for (var b = 0; b < optionButtons.length; b++) {
        var idx = Number(optionButtons[b].getAttribute('data-quran-quiz-option'));
        optionButtons[b].disabled = true;
        optionButtons[b].classList.toggle('correct', idx === current.correctIndex);
        optionButtons[b].classList.toggle('wrong', idx === quranQuiz.chosen && idx !== current.correctIndex);
      }
      var nextBtn = document.getElementById('quranQuizNextBtn');
      if (nextBtn) nextBtn.hidden = false;
    }
    var optionButtons = root.querySelectorAll('[data-quran-quiz-option]');
    for (var o = 0; o < optionButtons.length; o++) {
      optionButtons[o].addEventListener('click', function (event) {
        if (!quranQuiz || quranQuiz.done || quranQuiz.answered) return;
        var chosen = Number(event.currentTarget.getAttribute('data-quran-quiz-option'));
        var current = quranQuiz.items[quranQuiz.index];
        if (!current || !(chosen >= 0 && chosen < current.options.length)) return;
        quranQuiz.answered = true;
        quranQuiz.chosen = chosen;
        if (chosen === current.correctIndex) quranQuiz.correct += 1;
        applyQuizAnswerDom();
      });
    }
    var nextBtn = document.getElementById('quranQuizNextBtn');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        if (!quranQuiz || quranQuiz.done || !quranQuiz.answered) return;
        if (quranQuiz.index + 1 >= quranQuiz.items.length) {
          quranQuiz.done = true;
        } else {
          quranQuiz.index += 1;
          quranQuiz.answered = false;
          quranQuiz.chosen = -1;
        }
        render();
      });
    }
  }

  // MARK: - Quran video

  var QURAN_VIDEO_W = 1080;
  var QURAN_VIDEO_H = 1920;
  var QURAN_VIDEO_FPS = 10;
  var quranVideoBusy = false;
  var quranVideoAbort = false;
  var quranVideoAbortController = null;

  function quranVideoCaption(meta, surahNumber, from, to, count) {
    var title = meta && meta.name ? 'Сура «' + meta.name + '»' : 'Сура ' + surahNumber;
    if (from !== 1 || to !== count) title += ' · аяты ' + from + '–' + to;
    return title + '\n\n' + SHARE_CAPTION;
  }

  function fetchQuranAudioArrayBuffer(url) {
    function attempt() {
      var opts = {};
      if (quranVideoAbortController && typeof AbortController !== 'undefined') {
        opts.signal = quranVideoAbortController.signal;
      }
      return fetch(url, opts).then(function (response) {
        if (!response.ok) throw new Error('audio');
        return response.arrayBuffer();
      });
    }
    return attempt().catch(function (err) {
      if (quranVideoAbort) throw err;
      return new Promise(function (resolve) { setTimeout(resolve, 450); }).then(attempt);
    });
  }

  function decodeQuranAudio(audioCtx, arrayBuffer) {
    return new Promise(function (resolve, reject) {
      var settled = false;
      function ok(buffer) {
        if (settled) return;
        settled = true;
        resolve(buffer);
      }
      function bad(err) {
        if (settled) return;
        settled = true;
        reject(err || new Error('audio'));
      }
      try {
        var result = audioCtx.decodeAudioData(arrayBuffer, ok, bad);
        if (result && typeof result.then === 'function') result.then(ok, bad);
      } catch (e) {
        bad(e);
      }
    });
  }

  function createQuranVideoBase(meta, surahNumber, logo) {
    var canvas = document.createElement('canvas');
    canvas.width = QURAN_VIDEO_W;
    canvas.height = QURAN_VIDEO_H;
    var ctx = canvas.getContext('2d');
    var gradient = ctx.createLinearGradient(0, 0, 0, QURAN_VIDEO_H);
    gradient.addColorStop(0, '#184a36');
    gradient.addColorStop(1, '#051510');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, QURAN_VIDEO_W, QURAN_VIDEO_H);

    try {
      var noiseCanvas = document.createElement('canvas');
      noiseCanvas.width = 540;
      noiseCanvas.height = 960;
      var noiseCtx = noiseCanvas.getContext('2d');
      var noiseData = noiseCtx.createImageData(540, 960);
      var nd = noiseData.data;
      for (var ni = 0; ni < nd.length; ni += 4) {
        var nv = 128 + Math.floor(Math.random() * 97) - 48;
        nd[ni] = nv;
        nd[ni + 1] = nv;
        nd[ni + 2] = nv;
        nd[ni + 3] = 14;
      }
      noiseCtx.putImageData(noiseData, 0, 0);
      ctx.drawImage(noiseCanvas, 0, 0, QURAN_VIDEO_W, QURAN_VIDEO_H);
    } catch (e) {}

    ctx.strokeStyle = 'rgba(233,195,117,0.35)';
    ctx.lineWidth = 3;
    canvasRoundRect(ctx, 46, 46, 988, 1828, 44);
    ctx.stroke();

    drawCardLogo(ctx, logo, 540, 226, 92);

    var sans = '-apple-system, "SF Pro Text", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(233,195,117,0.85)';
    ctx.font = '600 22px ' + sans;
    ctx.fillText('МУСУЛЬМАНСКИЙ ПОМОЩНИК', 540, 364);

    var title = 'Сура «' + (meta && meta.name ? meta.name : surahNumber) + '»';
    var titleSize = 38;
    ctx.font = '700 ' + titleSize + 'px ' + sans;
    while (titleSize > 24 && ctx.measureText(title).width > 900) {
      titleSize -= 2;
      ctx.font = '700 ' + titleSize + 'px ' + sans;
    }
    ctx.fillStyle = '#e9c375';
    ctx.fillText(title, 540, 418);

    ctx.fillStyle = 'rgba(233,195,117,0.9)';
    ctx.font = '700 30px ' + sans;
    ctx.fillText('@yahya.namaz.app', 540, 1782);
    ctx.fillStyle = 'rgba(244,241,234,0.55)';
    ctx.font = '500 22px ' + sans;
    ctx.fillText('Яхья · намаз, кибла, дуа', 540, 1822);
    return canvas;
  }

  function drawQuranVideoAyah(ctx, baseCanvas, chapter, ayah) {
    ctx.drawImage(baseCanvas, 0, 0);
    var sans = '-apple-system, "SF Pro Text", Arial, sans-serif';
    var arabicFont = '"Geeza Pro", "Noto Naskh Arabic", "Al Bayan", serif';
    var maxWidth = 860;
    var top = 474;
    var bottom = 1688;
    var available = bottom - top;
    var totalCount = chapter.count || 0;
    var arabicText = chapter.arabic && chapter.arabic[ayah] ? String(chapter.arabic[ayah]) : '';
    var transcriptionText = chapter.translit && chapter.translit[ayah] ? String(chapter.translit[ayah]) : '';
    var translationText = chapter.translation && chapter.translation[ayah] ? String(chapter.translation[ayah]) : '';

    function layout(scale, withTranslation, withTranscription) {
      var blocks = [];
      blocks.push({
        text: 'Аят ' + ayah + ' из ' + totalCount,
        font: '700 ' + Math.round(27 * scale) + 'px ' + sans,
        color: '#e9c375',
        lineHeight: Math.round(40 * scale),
        gap: 0,
        rtl: false
      });
      if (arabicText) {
        blocks.push({
          text: arabicText,
          font: '600 ' + Math.round(62 * scale) + 'px ' + arabicFont,
          color: '#ffffff',
          lineHeight: Math.round(106 * scale),
          gap: Math.round(24 * scale),
          rtl: true
        });
      }
      if (withTranscription && transcriptionText) {
        blocks.push({
          text: transcriptionText,
          font: 'italic 500 ' + Math.round(30 * scale) + 'px ' + sans,
          color: '#e9c375',
          lineHeight: Math.round(46 * scale),
          gap: Math.round(18 * scale),
          rtl: false
        });
      }
      if (withTranslation && translationText) {
        blocks.push({
          text: translationText,
          font: '500 ' + Math.round(33 * scale) + 'px ' + sans,
          color: '#f4f1ea',
          lineHeight: Math.round(52 * scale),
          gap: Math.round(22 * scale),
          rtl: false
        });
      }
      var prepared = [];
      var totalHeight = 0;
      for (var b = 0; b < blocks.length; b++) {
        var blk = blocks[b];
        ctx.font = blk.font;
        var lines = wrapLines(ctx, blk.text, maxWidth);
        prepared.push({ block: blk, lines: lines });
        totalHeight += blk.gap + lines.length * blk.lineHeight;
      }
      return { prepared: prepared, totalHeight: totalHeight };
    }

    var scale = 1;
    var withTranslation = !!translationText;
    var withTranscription = !!transcriptionText;
    var result = layout(scale, withTranslation, withTranscription);
    while (result.totalHeight > available && scale > 0.12) {
      scale = Math.max(0.12, scale - 0.04);
      result = layout(scale, withTranslation, withTranscription);
    }
    if (result.totalHeight > available && withTranslation) {
      withTranslation = false;
      scale = 1;
      result = layout(scale, withTranslation, withTranscription);
      while (result.totalHeight > available && scale > 0.12) {
        scale = Math.max(0.12, scale - 0.04);
        result = layout(scale, withTranslation, withTranscription);
      }
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    var y = top + Math.max(0, (available - result.totalHeight) / 2);
    for (var p = 0; p < result.prepared.length; p++) {
      var entry = result.prepared[p];
      var blk = entry.block;
      if (p > 0) y += blk.gap;
      ctx.font = blk.font;
      ctx.fillStyle = blk.color;
      ctx.direction = blk.rtl ? 'rtl' : 'ltr';
      for (var l = 0; l < entry.lines.length; l++) {
        ctx.fillText(entry.lines[l], 540, y + blk.lineHeight / 2);
        y += blk.lineHeight;
      }
      ctx.direction = 'ltr';
    }
  }

  function encodeQuranAudioBuffer(audioEncoder, buffer, sampleRate, sampleOffset, isCancelled, checkFailure) {
    return new Promise(function (resolve, reject) {
      try {
        var channels = buffer.numberOfChannels || 1;
        var len = buffer.length;
        var mono;
        if (channels === 1) {
          mono = buffer.getChannelData(0);
        } else {
          mono = new Float32Array(len);
          for (var c = 0; c < channels; c++) {
            var chData = buffer.getChannelData(c);
            for (var i = 0; i < len; i++) mono[i] += chData[i] / channels;
          }
        }
        (async function () {
          try {
            var chunkSize = 24000;
            for (var off = 0; off < len; off += chunkSize) {
              if (isCancelled && isCancelled()) throw new Error('cancelled');
              if (checkFailure && checkFailure()) throw checkFailure();
              var size = Math.min(chunkSize, len - off);
              var part = new Float32Array(size);
              part.set(mono.subarray(off, off + size));
              var audioData = new AudioData({
                format: 'f32-planar',
                sampleRate: sampleRate,
                numberOfFrames: size,
                numberOfChannels: 1,
                timestamp: Math.round((sampleOffset + off) * 1000000 / sampleRate),
                data: part
              });
              audioEncoder.encode(audioData);
              audioData.close();
              if (audioEncoder.encodeQueueSize > 8) {
                await new Promise(function (r) { setTimeout(r, 5); });
              }
            }
            resolve();
          } catch (e) {
            reject(e);
          }
        })();
      } catch (e) {
        reject(e);
      }
    });
  }

  function encodeQuranSurahVideo(options) {
    return new Promise(function (resolve, reject) {
      if (!supportsWebCodecsVideo()) {
        reject(new Error('unsupported'));
        return;
      }
      var audioCtx = options.audioCtx;
      var sampleRate = audioCtx && audioCtx.sampleRate ? audioCtx.sampleRate : 44100;
      var width = QURAN_VIDEO_W;
      var height = QURAN_VIDEO_H;
      var fps = QURAN_VIDEO_FPS;
      var chapter = options.chapter;
      var surah = options.surah;
      var from = options.from;
      var to = options.to;
      var isCancelled = options.isCancelled || function () { return false; };
      var canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      var ctx = canvas.getContext('2d');
      var baseCanvas = createQuranVideoBase(options.meta, surah, options.logo);
      var target = new window.Mp4Muxer.ArrayBufferTarget();
      var muxer = new window.Mp4Muxer.Muxer({
        target: target,
        video: { codec: 'avc', width: width, height: height },
        audio: { codec: 'aac', numberOfChannels: 1, sampleRate: sampleRate },
        fastStart: 'in-memory'
      });
      var failure = null;
      var videoEncoder = new VideoEncoder({
        output: function (chunk, meta) {
          try { muxer.addVideoChunk(chunk, meta); } catch (e) { failure = e; }
        },
        error: function (e) { failure = e; }
      });
      var audioEncoder = new AudioEncoder({
        output: function (chunk, meta) {
          try {
            var outMeta;
            if (meta && meta.decoderConfig) {
              outMeta = {};
              for (var mk in meta) outMeta[mk] = meta[mk];
              var asc = audioDescriptionBytes(meta.decoderConfig.description);
              if (asc) {
                var cfg = {};
                for (var ck in meta.decoderConfig) cfg[ck] = meta.decoderConfig[ck];
                cfg.description = asc;
                outMeta.decoderConfig = cfg;
              } else {
                delete outMeta.decoderConfig;
              }
            }
            muxer.addAudioChunk(chunk, outMeta);
          } catch (e) { failure = e; }
        },
        error: function (e) { failure = e; }
      });
      try {
        videoEncoder.configure({
          codec: 'avc1.640028',
          width: width,
          height: height,
          bitrate: 3000000,
          framerate: fps,
          latencyMode: 'quality',
          avc: { format: 'avc' }
        });
        audioEncoder.configure({
          codec: 'mp4a.40.2',
          sampleRate: sampleRate,
          numberOfChannels: 1,
          bitrate: 128000
        });
      } catch (e) {
        try { videoEncoder.close(); } catch (e2) {}
        try { audioEncoder.close(); } catch (e3) {}
        reject(e);
        return;
      }

      var frameIndex = 0;
      var lastVideoTimestamp = -1;
      var lastKeyTime = -1000;
      var audioSampleOffset = 0;

      (async function () {
        try {
          for (var ayah = from; ayah <= to; ayah++) {
            if (isCancelled()) throw new Error('cancelled');
            if (failure) throw failure;
            if (options.onProgress) options.onProgress({ phase: 'load', ayah: ayah, from: from, to: to });
            var url = quranAudioUrl(surah, ayah);
            var raw = await fetchQuranAudioArrayBuffer(url);
            if (isCancelled()) throw new Error('cancelled');
            var buffer = await decodeQuranAudio(audioCtx, raw);
            if (isCancelled()) throw new Error('cancelled');
            var duration = buffer.length / sampleRate;
            if (!(duration > 0)) throw new Error('audio');
            if (options.onProgress) options.onProgress({ phase: 'encode', ayah: ayah, from: from, to: to });

            drawQuranVideoAyah(ctx, baseCanvas, chapter, ayah);

            var ayahStart = audioSampleOffset / sampleRate;
            var ayahEnd = ayahStart + duration;
            var frameTimes = [];
            var tt = ayahStart;
            while (tt < ayahEnd - 0.02) {
              frameTimes.push(tt);
              tt += 1 / fps;
            }
            if (!frameTimes.length) frameTimes.push(ayahStart);
            for (var fi = 0; fi < frameTimes.length; fi++) {
              if (failure) throw failure;
              if (isCancelled()) throw new Error('cancelled');
              var ft = frameTimes[fi];
              var nextT = fi + 1 < frameTimes.length ? frameTimes[fi + 1] : ayahEnd;
              var ts = Math.round(ft * 1000000);
              if (ts <= lastVideoTimestamp) ts = lastVideoTimestamp + 1;
              lastVideoTimestamp = ts;
              var durUs = Math.max(1000, Math.round((nextT - ft) * 1000000));
              var isKey = fi === 0 || (ft - lastKeyTime >= 2);
              var frame = new VideoFrame(canvas, {
                timestamp: ts,
                duration: durUs
              });
              videoEncoder.encode(frame, { keyFrame: isKey });
              frame.close();
              if (isKey) lastKeyTime = ft;
              frameIndex++;
              if (videoEncoder.encodeQueueSize > 6) {
                await new Promise(function (r) { setTimeout(r, 8); });
              }
            }

            await encodeQuranAudioBuffer(
              audioEncoder,
              buffer,
              sampleRate,
              audioSampleOffset,
              isCancelled,
              function () { return failure; }
            );
            audioSampleOffset += buffer.length;
            await new Promise(function (r) { setTimeout(r, 0); });
          }

          if (failure) throw failure;
          await videoEncoder.flush();
          await audioEncoder.flush();
          if (failure) throw failure;
          muxer.finalize();
          try { videoEncoder.close(); } catch (e) {}
          try { audioEncoder.close(); } catch (e) {}
          resolve(new Blob([target.buffer], { type: 'video/mp4' }));
        } catch (e) {
          try { videoEncoder.close(); } catch (e2) {}
          try { audioEncoder.close(); } catch (e3) {}
          reject(e);
        }
      })();
    });
  }

  function closeQuranVideoSheet() {
    var sheet = document.getElementById('quranVideoSheet');
    if (sheet && sheet.parentNode) sheet.parentNode.removeChild(sheet);
  }

  function openQuranVideoSheet(surahNumber, chapter, meta) {
    if (!chapter) return;
    if (!supportsWebCodecsVideo()) {
      toast('Создание видео не поддерживается этим браузером');
      return;
    }
    closeQuranVideoSheet();
    var count = chapter.count;
    var reciterName = '';
    var reciterId = currentQuranReciter();
    for (var i = 0; i < QURAN_RECITERS.length; i++) {
      if (QURAN_RECITERS[i].id === reciterId) {
        reciterName = QURAN_RECITERS[i].name;
        break;
      }
    }
    var backdrop = document.createElement('div');
    backdrop.className = 'sheet-backdrop';
    backdrop.id = 'quranVideoSheet';
    backdrop.innerHTML =
      '<div class="sheet" role="dialog" aria-modal="true" aria-label="Видео из суры">' +
        '<div class="sheet-head"><h2>Видео из суры</h2>' +
          '<button type="button" class="icon-btn" id="closeQuranVideoSheet" aria-label="Закрыть">✕</button>' +
        '</div>' +
        '<div class="sheet-body">' +
          '<p class="hint" style="padding:0">Аяты появятся на видео одновременно с голосом чтеца.</p>' +
          '<div class="quran-video-range">' +
            '<label>С аята<input class="search-input" id="quranVideoFrom" type="number" min="1" max="' + count + '" inputmode="numeric" value="1"></label>' +
            '<label>По аят<input class="search-input" id="quranVideoTo" type="number" min="1" max="' + count + '" inputmode="numeric" value="' + count + '"></label>' +
          '</div>' +
          '<p class="hint" style="padding:0">Чтец: ' + esc(reciterName) + '. Видео создаётся на телефоне — для длинных сур лучше выбрать несколько аятов.</p>' +
          '<button type="button" class="btn gold" id="quranVideoCreateBtn" style="width:100%">Создать видео</button>' +
          '<button type="button" class="btn" id="quranVideoCancelBtn" style="width:100%">Отмена</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(backdrop);
    backdrop.addEventListener('click', function (event) {
      if (event.target === backdrop) closeQuranVideoSheet();
    });
    var closeBtn = document.getElementById('closeQuranVideoSheet');
    if (closeBtn) closeBtn.addEventListener('click', closeQuranVideoSheet);
    var cancelBtn = document.getElementById('quranVideoCancelBtn');
    if (cancelBtn) cancelBtn.addEventListener('click', closeQuranVideoSheet);
    var createBtn = document.getElementById('quranVideoCreateBtn');
    if (createBtn) {
      createBtn.addEventListener('click', function () {
        var fromInput = document.getElementById('quranVideoFrom');
        var toInput = document.getElementById('quranVideoTo');
        var fromVal = Math.floor(Number(fromInput ? fromInput.value : 1));
        var toVal = Math.floor(Number(toInput ? toInput.value : count));
        if (!(fromVal >= 1 && fromVal <= count)) {
          toast('Укажите номер первого аята от 1 до ' + count);
          return;
        }
        if (!(toVal >= 1 && toVal <= count)) {
          toast('Укажите номер последнего аята от 1 до ' + count);
          return;
        }
        if (toVal < fromVal) {
          toast('Последний аят должен быть не меньше первого');
          return;
        }
        closeQuranVideoSheet();
        createQuranSurahVideo(surahNumber, fromVal, toVal, chapter, meta);
      });
    }
  }

  function createQuranSurahVideo(surahNumber, from, to, chapter, meta) {
    if (quranVideoBusy) return;
    if (!supportsWebCodecsVideo()) {
      toast('Создание видео не поддерживается этим браузером');
      return;
    }
    if (!chapter) return;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) {
      toast('Не удалось создать видео');
      return;
    }
    var audioCtx = null;
    try {
      audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
    } catch (e) {
      audioCtx = null;
    }
    if (!audioCtx) {
      toast('Не удалось создать видео');
      return;
    }
    stopAudio();
    stopNameQueue();
    stopQuranAudio();
    quranVideoBusy = true;
    quranVideoAbort = false;
    quranVideoAbortController = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var totalAyahs = to - from + 1;
    showVideoProgress('Готовим видео из суры…', 'Аяты появятся на видео вместе с чтением чтеца.', function () {
      quranVideoAbort = true;
      if (quranVideoAbortController) {
        try { quranVideoAbortController.abort(); } catch (e) {}
      }
      setVideoProgressText('Отменяем…');
    });
    loadLogoImage().then(function (logo) {
      return encodeQuranSurahVideo({
        audioCtx: audioCtx,
        surah: surahNumber,
        chapter: chapter,
        meta: meta,
        from: from,
        to: to,
        logo: logo,
        isCancelled: function () { return quranVideoAbort; },
        onProgress: function (info) {
          var step = info.ayah - from + 1;
          if (info.phase === 'load') {
            setVideoProgressText('Загружаем аят ' + info.ayah + ' · ' + step + ' из ' + totalAyahs);
          } else {
            setVideoProgressText('Создаём видео… аят ' + info.ayah + ' · ' + step + ' из ' + totalAyahs);
          }
        }
      });
    }).then(function (blob) {
      quranVideoBusy = false;
      quranVideoAbortController = null;
      try { audioCtx.close(); } catch (e) {}
      hideVideoProgress();
      if (quranVideoAbort) {
        toast('Создание видео отменено');
        return;
      }
      var fileName = 'yahya-sura-' + surahNumber + (from > 1 || to < chapter.count ? '-' + from + '-' + to : '') + '.mp4';
      openVideoPreview(blob, quranVideoCaption(meta, surahNumber, from, to, chapter.count), fileName);
    }).catch(function (error) {
      quranVideoBusy = false;
      quranVideoAbortController = null;
      try { audioCtx.close(); } catch (e) {}
      hideVideoProgress();
      if (quranVideoAbort || (error && error.message === 'cancelled')) {
        toast('Создание видео отменено');
        return;
      }
      if (error && error.message === 'unsupported') {
        toast('Создание видео не поддерживается этим браузером');
        return;
      }
      if (error && error.message === 'audio') {
        toast('Не удалось загрузить озвучку. Проверьте интернет и попробуйте снова.');
        return;
      }
      toast('Не удалось создать видео. Попробуйте ещё раз.');
    });
  }

  function resetQuranSurahSearch() {
    quranSurahSearch.open = false;
    quranSurahSearch.surah = 0;
    quranSurahSearch.query = '';
    quranSurahSearch.matches = [];
    quranSurahSearch.index = -1;
  }

  function computeQuranSurahMatches(chapter, query) {
    var q = norm(query);
    var out = [];
    if (!q || !chapter) return out;
    for (var a = 1; a <= chapter.count; a++) {
      if ((chapter.hay[a] || '').indexOf(q) !== -1) out.push(a);
    }
    return out;
  }

  function quranSurahSearchCountText() {
    if (!quranSurahSearch.open) return '';
    if (!norm(quranSurahSearch.query)) return '';
    if (!quranSurahSearch.matches.length) return 'Ничего не найдено';
    var pos = quranSurahSearch.index >= 0 ? quranSurahSearch.index + 1 : 0;
    return pos + ' / ' + quranSurahSearch.matches.length;
  }

  function updateQuranSurahSearchUi() {
    var count = document.getElementById('quranSurahSearchCount');
    if (count) count.textContent = quranSurahSearchCountText();
    var prev = document.getElementById('quranSurahSearchPrev');
    var next = document.getElementById('quranSurahSearchNext');
    var has = quranSurahSearch.matches.length > 0;
    if (prev) prev.disabled = !has;
    if (next) next.disabled = !has;
    var btn = document.getElementById('quranSurahSearchBtn');
    if (btn) {
      btn.classList.toggle('active', !!quranSurahSearch.open);
      btn.setAttribute('aria-pressed', quranSurahSearch.open ? 'true' : 'false');
    }
    var bar = document.getElementById('quranSurahSearchBar');
    if (bar) bar.hidden = !quranSurahSearch.open;
  }

  function applyQuranSurahSearchHighlight(scroll) {
    var cards = document.querySelectorAll('#quranAyahList .quran-ayah');
    var active = quranSurahSearch.open && norm(quranSurahSearch.query) ? quranSurahSearch.matches : [];
    var current = quranSurahSearch.index >= 0 && active.length ? active[quranSurahSearch.index] : 0;
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      var ay = Number(card.getAttribute('data-quran-ayah'));
      var isMatch = active.indexOf(ay) !== -1;
      card.classList.toggle('quran-search-match', isMatch);
      card.classList.toggle('quran-search-current', isMatch && ay === current);
      if (isMatch && ay === current && scroll && card.scrollIntoView) {
        try { card.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
        catch (e) { try { card.scrollIntoView(); } catch (e2) {} }
      }
    }
  }

  function openQuranSurahSearch() {
    quranSurahSearch.open = true;
    quranSurahSearch.surah = Number(state.quranSurah);
    var bar = document.getElementById('quranSurahSearchBar');
    if (bar) bar.hidden = false;
    var input = document.getElementById('quranSurahSearchInput');
    if (input) {
      input.value = quranSurahSearch.query || '';
      setTimeout(function () {
        try { input.focus(); } catch (e) {}
      }, 60);
    }
    updateQuranSurahSearchUi();
  }

  function closeQuranSurahSearch() {
    quranSurahSearch.open = false;
    quranSurahSearch.query = '';
    quranSurahSearch.matches = [];
    quranSurahSearch.index = -1;
    var bar = document.getElementById('quranSurahSearchBar');
    if (bar) bar.hidden = true;
    var input = document.getElementById('quranSurahSearchInput');
    if (input) input.value = '';
    applyQuranSurahSearchHighlight(false);
    updateQuranSurahSearchUi();
  }

  function toggleQuranSurahSearch() {
    if (quranSurahSearch.open) closeQuranSurahSearch();
    else openQuranSurahSearch();
  }

  function stepQuranSurahSearch(delta) {
    if (!quranSurahSearch.matches.length) return;
    var next = quranSurahSearch.index + delta;
    if (next < 0) next = quranSurahSearch.matches.length - 1;
    if (next >= quranSurahSearch.matches.length) next = 0;
    quranSurahSearch.index = next;
    applyQuranSurahSearchHighlight(true);
    updateQuranSurahSearchUi();
  }

  function renderQuranSurah(root) {
    var n = Number(state.quranSurah);
    if (quranSurahSearch.surah && quranSurahSearch.surah !== n) resetQuranSurahSearch();
    var meta = findQuranSurahMeta(n);
    var chapter = state.quranData && state.quranData.chapters ? state.quranData.chapters[n] : null;
    if (!chapter) {
      root.innerHTML =
        '<div class="view-head">' +
          '<button type="button" class="icon-btn plain" id="quranSurahBackBtn" aria-label="Назад">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
          '</button>' +
          '<h1>Коран</h1>' +
        '</div>' +
        '<div class="empty" id="quranSurahLoading">Загрузка суры…</div>';
      var backLoading = document.getElementById('quranSurahBackBtn');
      if (backLoading) {
        backLoading.addEventListener('click', function () {
          stopQuranAudio();
          state.quranSurah = null;
          state.quranAyah = null;
          render();
        });
      }
      Promise.all([
        state.quranSurahs.length ? Promise.resolve(state.quranSurahs) : loadQuranIndex().catch(function () { return []; }),
        loadQuranText()
      ]).then(function () {
        if (state.tab === 'quran' && Number(state.quranSurah) === n) render();
      }).catch(function () {
        if (state.tab !== 'quran' || Number(state.quranSurah) !== n) return;
        var loading = document.getElementById('quranSurahLoading');
        if (loading) loading.textContent = 'Не удалось загрузить суру. Проверьте интернет и попробуйте снова.';
      });
      return;
    }
    if (!meta) {
      meta = { n: n, name: 'Сура ' + n, meaning: '', arabic: '', ayahs: chapter.count };
    }
    var fontSize = currentQuranFontSize();
    var reciterId = currentQuranReciter();
    var reciterOptions = '';
    for (var r = 0; r < QURAN_RECITERS.length; r++) {
      reciterOptions += '<option value="' + QURAN_RECITERS[r].id + '"' + (QURAN_RECITERS[r].id === reciterId ? ' selected' : '') + '>' + esc(QURAN_RECITERS[r].name) + '</option>';
    }
    var currentSpeed = currentQuranSpeed();
    var speedOptions = '';
    for (var sp = 0; sp < QURAN_SPEEDS.length; sp++) {
      var spValue = QURAN_SPEEDS[sp];
      var spLabel = String(spValue).replace('.', ',') + '×';
      var spActive = currentSpeed === spValue;
      speedOptions += '<button type="button" class="quran-speed-option' + (spActive ? ' active' : '') + '" data-quran-speed="' + spValue + '" aria-pressed="' + (spActive ? 'true' : 'false') + '" aria-label="Скорость ' + spLabel + '">' + spLabel + '</button>';
    }
    var ayahsHtml = '';
    for (var a = 1; a <= chapter.count; a++) {
      var arabic = chapter.arabic[a] || '';
      var translit = chapter.translit[a] || '';
      var translation = chapter.translation[a] || '';
      var footnote = chapter.footnotes[a] || '';
      var ayahNote = quranNoteFor(n, a);
      var ayahBookmarked = isQuranBookmarked(n, a);
      var ayahLearned = isQuranAyahLearned(n, a);
      ayahsHtml +=
        '<article class="card quran-ayah' + (ayahBookmarked ? ' bookmarked' : '') + (ayahLearned ? ' learned' : '') + '" id="quran-ayah-' + a + '" data-quran-ayah="' + a + '">' +
          '<div class="quran-ayah-top">' +
            '<span class="quran-ayah-medallion" aria-hidden="true"><span>' + a + '</span></span>' +
            '<div class="quran-ayah-actions">' +
              '<button type="button" class="quran-ayah-btn" data-quran-listen="' + n + ':' + a + '" aria-label="Слушать аят ' + n + ':' + a + '">' + ICONS.play + '</button>' +
              '<button type="button" class="quran-ayah-btn" data-quran-repeat="' + n + ':' + a + '" aria-label="Повторять аят ' + n + ':' + a + '" aria-pressed="false" title="Повторять">' + ICONS.repeat + '</button>' +
              '<button type="button" class="quran-ayah-btn" data-quran-share="' + a + '" aria-label="Поделиться аятом ' + n + ':' + a + '">' + ICONS.share + '</button>' +
              '<button type="button" class="quran-ayah-btn" data-quran-copy="' + a + '" aria-label="Копировать аят ' + n + ':' + a + '">' + ICONS.copy + '</button>' +
              '<button type="button" class="quran-ayah-btn' + (ayahNote ? ' active' : '') + '" data-quran-note="' + a + '" aria-label="' + (ayahNote ? 'Изменить заметку к аяту ' : 'Заметка к аяту ') + n + ':' + a + '" aria-pressed="' + (ayahNote ? 'true' : 'false') + '" title="Заметка">' + ICONS.pencil + '</button>' +
              '<button type="button" class="quran-ayah-btn' + (ayahBookmarked ? ' active' : '') + '" data-quran-bookmark="' + a + '" aria-label="' + (ayahBookmarked ? 'Убрать из закладок аят ' : 'Добавить в закладки аят ') + n + ':' + a + '" aria-pressed="' + (ayahBookmarked ? 'true' : 'false') + '" title="Закладка">' + ICONS.bookmark + '</button>' +
            '</div>' +
          '</div>' +
          (ayahLearned ? '<p class="quran-learned-mark">✓ Выучено</p>' : '') +
          '<p class="quran-ayah-arabic" lang="ar" dir="rtl">' + esc(arabic) + '</p>' +
          (translit ? '<p class="quran-ayah-translit">' + esc(translit) + '</p>' : '') +
          (translation ? '<p class="quran-ayah-translation">' + esc(translation) + '</p>' : '') +
          (footnote ? '<details class="quran-footnote"><summary>Примечание к переводу</summary><p>' + esc(footnote) + '</p></details>' : '') +
          (ayahNote ? '<div class="quran-note"><p class="quran-note-text">' + escBr(ayahNote) + '</p><div class="quran-note-actions"><button type="button" class="btn small" data-quran-note-edit="' + a + '">Изменить</button><button type="button" class="btn small quran-note-delete" data-quran-note-delete="' + a + '">Удалить</button></div></div>' : '') +
        '</article>';
    }
    var bismillahHtml = (n !== 1 && n !== 9)
      ? '<div class="quran-bismillah-wrap"><p class="quran-bismillah" lang="ar" dir="rtl">' + esc(QURAN_BASMALA) + '</p></div>'
      : '';
    var nextMeta = findQuranSurahMeta(n + 1);
    var nextLabel = nextMeta ? ('Следующая сура · ' + nextMeta.name) : 'К списку сур';
    root.innerHTML =
      '<div class="view-head">' +
        '<button type="button" class="icon-btn plain" id="quranSurahBackBtn" aria-label="Назад">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</button>' +
        '<h1>Коран</h1>' +
        '<button type="button" class="icon-btn plain quran-surah-search-btn' + (quranSurahSearch.open ? ' active' : '') + '" id="quranSurahSearchBtn" aria-label="Поиск по аятам" aria-pressed="' + (quranSurahSearch.open ? 'true' : 'false') + '">' + ICONS.search + '</button>' +
      '</div>' +
      '<div class="quran-surah-search-bar" id="quranSurahSearchBar"' + (quranSurahSearch.open ? '' : ' hidden') + '>' +
        '<input class="search-input quran-surah-search-input" id="quranSurahSearchInput" type="search" placeholder="Поиск по суре" value="' + esc(quranSurahSearch.query) + '" autocomplete="off">' +
        '<span class="quran-surah-search-count" id="quranSurahSearchCount">' + esc(quranSurahSearchCountText()) + '</span>' +
        '<button type="button" class="icon-btn plain quran-surah-search-nav" id="quranSurahSearchPrev" aria-label="Предыдущее совпадение"' + (quranSurahSearch.matches.length ? '' : ' disabled') + '>↑</button>' +
        '<button type="button" class="icon-btn plain quran-surah-search-nav" id="quranSurahSearchNext" aria-label="Следующее совпадение"' + (quranSurahSearch.matches.length ? '' : ' disabled') + '>↓</button>' +
        '<button type="button" class="icon-btn plain quran-surah-search-close" id="quranSurahSearchClose" aria-label="Закрыть поиск">✕</button>' +
      '</div>' +
      '<section class="quran-cover">' +
        '<div class="quran-ornament" aria-hidden="true"><span></span><em></em><span></span></div>' +
        '<div class="quran-cover-medallion"><span>' + n + '</span></div>' +
        '<p class="quran-cover-arabic" lang="ar" dir="rtl">' + esc(meta.arabic || '') + '</p>' +
        '<h2 class="quran-cover-name">' + esc(meta.name) + '</h2>' +
        '<p class="quran-cover-sub">' + esc(meta.meaning || '') + ' · ' + esc(ayahCountLabel(meta.ayahs || chapter.count)) + '</p>' +
        '<div class="quran-ornament" aria-hidden="true"><span></span><em></em><span></span></div>' +
      '</section>' +
      '<div class="quran-toolbar">' +
        '<button type="button" class="btn gold quran-toolbar-listen" id="quranListenSurahBtn">' + ICONS.play + '<span>Слушать суру</span></button>' +
        '<button type="button" class="btn quran-surah-repeat-btn" id="quranRepeatSurahBtn" aria-label="Повторять суру" aria-pressed="false">' + ICONS.repeat + '<span id="quranRepeatSurahLabel">Повторять суру</span><span class="quran-repeat-left" id="quranRepeatLeft" aria-hidden="true"></span></button>' +
        '<button type="button" class="btn quran-sleep-btn" id="quranSleepBtn" aria-label="Таймер сна">' + ICONS.sleep + '<span>Таймер сна</span></button>' +
        '<div class="quran-speed-options" role="group" aria-label="Скорость чтения">' + speedOptions + '</div>' +
        '<div class="quran-repeat-options" role="group" aria-label="Количество повторов суры">' +
          '<button type="button" class="quran-repeat-option' + (state.quranRepeatCount === 2 ? ' active' : '') + '" data-quran-repeat-count="2" aria-pressed="' + (state.quranRepeatCount === 2 ? 'true' : 'false') + '">2 раза</button>' +
          '<button type="button" class="quran-repeat-option' + (state.quranRepeatCount === 3 ? ' active' : '') + '" data-quran-repeat-count="3" aria-pressed="' + (state.quranRepeatCount === 3 ? 'true' : 'false') + '">3 раза</button>' +
          '<button type="button" class="quran-repeat-option' + (state.quranRepeatCount === 5 ? ' active' : '') + '" data-quran-repeat-count="5" aria-pressed="' + (state.quranRepeatCount === 5 ? 'true' : 'false') + '">5 раз</button>' +
          '<button type="button" class="quran-repeat-option' + (state.quranRepeatCount === 0 ? ' active' : '') + '" data-quran-repeat-count="0" aria-pressed="' + (state.quranRepeatCount === 0 ? 'true' : 'false') + '">Бесконечно</button>' +
        '</div>' +
        '<div class="quran-stepper">' +
          '<button type="button" class="quran-step-btn" id="quranFontDown" aria-label="Уменьшить арабский текст">A−</button>' +
          '<span id="quranFontValue">' + fontSize + '</span>' +
          '<button type="button" class="quran-step-btn" id="quranFontUp" aria-label="Увеличить арабский текст">A+</button>' +
        '</div>' +
        '<div class="quran-reciter-row">' +
          '<span class="quran-reciter-label">Чтец</span>' +
          '<select id="quranReciterSelect" class="quran-select" aria-label="Чтец">' + reciterOptions + '</select>' +
        '</div>' +
        '<div class="quran-download-row">' +
          '<button type="button" class="btn quran-download-btn" id="quranDownloadBtn"><span>Скачать озвучку</span></button>' +
          '<button type="button" class="btn quran-download-remove" id="quranDownloadRemoveBtn" hidden>Удалить</button>' +
        '</div>' +
        '<button type="button" class="btn quran-learn-btn" id="quranLearnCardsBtn">Учить карточками</button>' +
        '<button type="button" class="btn quran-video-btn" id="quranVideoBtn">' + ICONS.video + '<span>Видео с озвучкой</span></button>' +
      '</div>' +
      bismillahHtml +
      '<div id="quranAyahList" class="quran-ayahs" style="--quran-arabic:' + fontSize + 'px">' + ayahsHtml + '</div>' +
      '<footer class="quran-surah-end">' +
        '<div class="quran-ornament" aria-hidden="true"><span></span><em></em><span></span></div>' +
        '<p class="quran-end-label">Конец суры ' + n + '</p>' +
        '<button type="button" class="btn gold quran-next-btn" id="quranNextSurahBtn"><span>' + esc(nextLabel) + '</span><span aria-hidden="true">›</span></button>' +
        '<p class="hint quran-source-note">Транскрипция машинная — сверяйтесь с чтецом. Перевод: Абу Адель (QuranEnc.com).</p>' +
      '</footer>';

    var back = document.getElementById('quranSurahBackBtn');
    if (back) {
      back.addEventListener('click', function () {
        clearQuranScrollTracking();
        stopQuranAudio();
        state.quranSurah = null;
        state.quranAyah = null;
        render();
      });
    }
    var listenSurah = document.getElementById('quranListenSurahBtn');
    if (listenSurah) {
      listenSurah.addEventListener('click', function () {
        toggleQuranSurahAudio(n);
      });
    }
    var searchBtn = document.getElementById('quranSurahSearchBtn');
    if (searchBtn) {
      searchBtn.addEventListener('click', function () {
        toggleQuranSurahSearch();
      });
    }
    var searchInput = document.getElementById('quranSurahSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', function (event) {
        quranSurahSearch.open = true;
        quranSurahSearch.surah = n;
        quranSurahSearch.query = event.target.value;
        quranSurahSearch.matches = computeQuranSurahMatches(chapter, quranSurahSearch.query);
        quranSurahSearch.index = quranSurahSearch.matches.length ? 0 : -1;
        applyQuranSurahSearchHighlight(true);
        updateQuranSurahSearchUi();
      });
    }
    var searchPrev = document.getElementById('quranSurahSearchPrev');
    if (searchPrev) {
      searchPrev.addEventListener('click', function () {
        stepQuranSurahSearch(-1);
      });
    }
    var searchNext = document.getElementById('quranSurahSearchNext');
    if (searchNext) {
      searchNext.addEventListener('click', function () {
        stepQuranSurahSearch(1);
      });
    }
    var searchClose = document.getElementById('quranSurahSearchClose');
    if (searchClose) {
      searchClose.addEventListener('click', function () {
        closeQuranSurahSearch();
      });
    }
    var repeatSurahBtn = document.getElementById('quranRepeatSurahBtn');
    if (repeatSurahBtn) {
      repeatSurahBtn.addEventListener('click', function () {
        toggleQuranSurahRepeat(n);
      });
    }
    var repeatOptions = root.querySelectorAll('[data-quran-repeat-count]');
    for (var ro = 0; ro < repeatOptions.length; ro++) {
      repeatOptions[ro].addEventListener('click', function (event) {
        var value = Number(event.currentTarget.getAttribute('data-quran-repeat-count'));
        if (value !== 0 && value !== 2 && value !== 3 && value !== 5) return;
        state.quranRepeatCount = value;
        var opts = root.querySelectorAll('[data-quran-repeat-count]');
        for (var oi = 0; oi < opts.length; oi++) {
          var selected = Number(opts[oi].getAttribute('data-quran-repeat-count')) === value;
          opts[oi].classList.toggle('active', selected);
          opts[oi].setAttribute('aria-pressed', selected ? 'true' : 'false');
        }
        if (quranAudioState.active && quranAudioState.surahRepeat && quranAudioState.surah === n) {
          quranAudioState.surahRepeatLimit = value > 0 ? value : 0;
          quranAudioState.surahRepeatRemaining = value > 0 ? value : 0;
          updateQuranAudioButtons();
        }
      });
    }
    var speedButtons = root.querySelectorAll('[data-quran-speed]');
    for (var sbp = 0; sbp < speedButtons.length; sbp++) {
      speedButtons[sbp].addEventListener('click', function (event) {
        var value = Number(event.currentTarget.getAttribute('data-quran-speed'));
        if (QURAN_SPEEDS.indexOf(value) === -1) return;
        setQuranSpeed(value);
      });
    }
    var sleepBtn = document.getElementById('quranSleepBtn');
    if (sleepBtn) {
      sleepBtn.addEventListener('click', function () {
        openQuranSleepSheet();
      });
    }
    var videoBtn = document.getElementById('quranVideoBtn');
    if (videoBtn) {
      videoBtn.addEventListener('click', function () {
        openQuranVideoSheet(n, chapter, meta);
      });
    }
    var downloadBtn = document.getElementById('quranDownloadBtn');
    if (downloadBtn) {
      downloadBtn.addEventListener('click', function () {
        downloadQuranSurahAudio(n, chapter.count);
      });
    }
    var downloadRemoveBtn = document.getElementById('quranDownloadRemoveBtn');
    if (downloadRemoveBtn) {
      downloadRemoveBtn.addEventListener('click', function () {
        removeQuranSurahAudio(n, chapter.count);
      });
    }
    var learnCardsBtn = document.getElementById('quranLearnCardsBtn');
    if (learnCardsBtn) {
      learnCardsBtn.addEventListener('click', function () {
        state.quranCardAyah = null;
        state.quranCardFlipped = false;
        state.tab = 'qurancards';
        render();
      });
    }
    var reciterSelect = document.getElementById('quranReciterSelect');
    if (reciterSelect) {
      reciterSelect.addEventListener('change', function (event) {
        var value = event.target.value;
        var valid = false;
        for (var ri = 0; ri < QURAN_RECITERS.length; ri++) {
          if (QURAN_RECITERS[ri].id === value) {
            valid = true;
            break;
          }
        }
        if (!valid) return;
        changeQuranReciter(value);
      });
    }
    var fontDown = document.getElementById('quranFontDown');
    if (fontDown) {
      fontDown.addEventListener('click', function () {
        setQuranFontSize(-2);
      });
    }
    var fontUp = document.getElementById('quranFontUp');
    if (fontUp) {
      fontUp.addEventListener('click', function () {
        setQuranFontSize(2);
      });
    }
    var listenButtons = root.querySelectorAll('[data-quran-listen]');
    for (var lb = 0; lb < listenButtons.length; lb++) {
      listenButtons[lb].addEventListener('click', function (event) {
        var parts = String(event.currentTarget.getAttribute('data-quran-listen')).split(':');
        var s = Number(parts[0]);
        var ay = Number(parts[1]);
        if (!(s >= 1 && s <= 114) || !(ay >= 1)) return;
        toggleQuranAyahAudio(s, ay);
      });
    }
    var repeatButtons = root.querySelectorAll('[data-quran-repeat]');
    for (var rb = 0; rb < repeatButtons.length; rb++) {
      repeatButtons[rb].addEventListener('click', function (event) {
        var parts = String(event.currentTarget.getAttribute('data-quran-repeat')).split(':');
        var s = Number(parts[0]);
        var ay = Number(parts[1]);
        if (!(s >= 1 && s <= 114) || !(ay >= 1)) return;
        toggleQuranAyahRepeat(s, ay);
      });
    }
    var shareButtons = root.querySelectorAll('[data-quran-share]');
    for (var sb = 0; sb < shareButtons.length; sb++) {
      shareButtons[sb].addEventListener('click', function (event) {
        var ayahNumber = Number(event.currentTarget.getAttribute('data-quran-share'));
        if (!chapter.arabic[ayahNumber]) return;
        shareStory('dua', {
          arabic: chapter.arabic[ayahNumber],
          transcription: chapter.translit[ayahNumber] || '',
          translation: chapter.translation[ayahNumber] || '',
          source: 'Коран, ' + n + ':' + ayahNumber
        });
      });
    }
    var copyButtons = root.querySelectorAll('[data-quran-copy]');
    for (var cb = 0; cb < copyButtons.length; cb++) {
      copyButtons[cb].addEventListener('click', function (event) {
        var ayahNumber = Number(event.currentTarget.getAttribute('data-quran-copy'));
        if (!chapter.arabic[ayahNumber]) return;
        copyText(quranAyahCopyText(chapter, n, meta, ayahNumber));
      });
    }
    var noteButtons = root.querySelectorAll('[data-quran-note]');
    for (var nb = 0; nb < noteButtons.length; nb++) {
      noteButtons[nb].addEventListener('click', function (event) {
        var ayahNumber = Number(event.currentTarget.getAttribute('data-quran-note'));
        if (!(ayahNumber >= 1)) return;
        openQuranNoteSheet(n, ayahNumber);
      });
    }
    var bookmarkButtons = root.querySelectorAll('[data-quran-bookmark]');
    for (var bb = 0; bb < bookmarkButtons.length; bb++) {
      bookmarkButtons[bb].addEventListener('click', function (event) {
        var ayahNumber = Number(event.currentTarget.getAttribute('data-quran-bookmark'));
        if (!(ayahNumber >= 1)) return;
        toggleQuranBookmark(n, ayahNumber);
        updateQuranBookmarkDom(n, ayahNumber);
      });
    }
    bindQuranNoteFrameButtons(root, n);
    var nextBtn = document.getElementById('quranNextSurahBtn');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        clearQuranScrollTracking();
        stopQuranAudio();
        state.quranAyah = null;
        state.quranSurah = n < 114 ? n + 1 : null;
        render();
      });
    }
    var targetAyah = state.quranAyah;
    state.quranAyah = null;
    if (targetAyah) {
      saveQuranLastRead(n, targetAyah);
      setTimeout(function () {
        if (state.tab !== 'quran' || Number(state.quranSurah) !== n) return;
        var target = document.getElementById('quran-ayah-' + targetAyah);
        if (!target) return;
        target.classList.add('search-hit');
        try {
          target.scrollIntoView({ block: 'center', behavior: 'smooth' });
        } catch (e) {
          try { target.scrollIntoView(); } catch (e2) {}
        }
      }, 60);
    } else {
      saveQuranLastRead(n, 1);
    }
    bindQuranScrollTracking(n);
    updateQuranAudioButtons();
    updateQuranSleepButton();
    refreshQuranDownloadState(n, chapter.count);
    if (quranAudioState.active && quranAudioState.surah === n) {
      highlightQuranAyah(n, quranAudioState.ayah, false);
    }
    if (quranSurahSearch.open && quranSurahSearch.surah === n) {
      updateQuranSurahSearchUi();
      applyQuranSurahSearchHighlight(false);
    }
  }

  // MARK: - 99 names screen

  function findName(n) {
    for (var i = 0; i < state.names.length; i++) {
      if (state.names[i] && Number(state.names[i].n) === Number(n)) return state.names[i];
    }
    return null;
  }

  function learnedNameList() {
    if (!Array.isArray(state.learnedNames)) return [];
    var out = [];
    for (var i = 0; i < state.learnedNames.length; i++) {
      var n = Number(state.learnedNames[i]);
      if (n >= 1 && n <= 99 && out.indexOf(n) === -1) out.push(n);
    }
    return out;
  }

  function nameIsLearned(n) {
    return learnedNameList().indexOf(Number(n)) !== -1;
  }

  function markNameLearned(n) {
    n = Number(n);
    var list = learnedNameList();
    if (list.indexOf(n) === -1) {
      list.push(n);
      state.learnedNames = list;
      storeSet('learnedNames', list);
    }
  }

  function firstUnlearnedName() {
    var learned = learnedNameList();
    for (var i = 0; i < state.names.length; i++) {
      var item = state.names[i];
      if (item && item.n && learned.indexOf(Number(item.n)) === -1) return item;
    }
    return null;
  }

  function nextUnlearnedName(currentN) {
    var items = state.names;
    if (!items.length) return null;
    var learned = learnedNameList();
    var start = -1;
    for (var i = 0; i < items.length; i++) {
      if (items[i] && Number(items[i].n) === Number(currentN)) {
        start = i;
        break;
      }
    }
    for (var step = 1; step <= items.length; step++) {
      var idx = (start + step + items.length) % items.length;
      var item = items[idx];
      if (item && item.n && learned.indexOf(Number(item.n)) === -1) return item;
    }
    return null;
  }

  var nameQueueState = { active: false, index: -1, el: null };

  function namesWithAudio() {
    var out = [];
    for (var i = 0; i < state.names.length; i++) {
      var item = state.names[i];
      if (item && item.n && item.audio) out.push(item);
    }
    return out;
  }

  function updateNamesListenAllButton() {
    var btn = document.getElementById('namesListenAllBtn');
    if (!btn) return;
    var active = nameQueueState.active;
    btn.classList.toggle('active', active);
    btn.innerHTML = (active ? ICONS.stop : ICONS.play) + '<span>' + (active ? 'Стоп' : 'Слушать все') + '</span>';
  }

  function highlightNameCard(n, scroll) {
    var cards = document.querySelectorAll('#namesList .name-card');
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      var match = Number(card.getAttribute('data-name-n')) === Number(n);
      card.classList.toggle('playing', match);
      if (match && scroll && card.scrollIntoView) {
        try {
          card.scrollIntoView({ block: 'center', behavior: 'smooth' });
        } catch (e) {
          card.scrollIntoView();
        }
      }
    }
  }

  function stopNameQueue() {
    if (nameQueueState.el) {
      try {
        nameQueueState.el.pause();
      } catch (e) {}
      nameQueueState.el.onended = null;
      nameQueueState.el.onerror = null;
      nameQueueState.el = null;
    }
    nameQueueState.active = false;
    nameQueueState.index = -1;
    highlightNameCard(-1, false);
    updateNamesListenAllButton();
  }

  function playNameQueueAt(index) {
    var items = namesWithAudio();
    if (!nameQueueState.active) return;
    if (index >= items.length) {
      stopNameQueue();
      return;
    }
    nameQueueState.index = index;
    var item = items[index];
    highlightNameCard(item.n, true);
    var audio = new Audio(item.audio);
    nameQueueState.el = audio;
    audio.onended = function () {
      if (nameQueueState.el !== audio) return;
      playNameQueueAt(index + 1);
    };
    function failed() {
      if (nameQueueState.el !== audio) return;
      stopNameQueue();
    }
    audio.onerror = failed;
    audio.play().catch(failed);
  }

  function startNameQueue() {
    if (!namesWithAudio().length) return;
    stopAudio();
    stopNameQueue();
    nameQueueState.active = true;
    updateNamesListenAllButton();
    playNameQueueAt(0);
  }

  function renderNames(root) {
    root.innerHTML =
      '<div class="view-head">' +
        '<button type="button" class="icon-btn plain" id="namesBackBtn" aria-label="Назад">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</button>' +
        '<h1>99 имён Аллаха</h1>' +
        '<button type="button" class="btn small gold name-listen-all-btn" id="namesListenAllBtn">' + ICONS.play + '<span>Слушать все</span></button>' +
      '</div>' +
      '<button type="button" class="btn gold name-learn-btn" id="namesLearnBtn">Учить карточками</button>' +
      '<div class="search-bar">' +
        '<input id="namesSearch" class="search-input" type="search" placeholder="Поиск по именам" value="' + esc(state.namesQuery) + '" autocomplete="off">' +
        '<button type="button" id="namesFavFilter" class="icon-btn' + (state.namesFavOnly ? ' active' : '') + '" aria-label="Только избранные">' + ICONS.heartFill + '</button>' +
      '</div>' +
      '<div id="namesList" class="list"></div>';

    var back = document.getElementById('namesBackBtn');
    if (back) {
      back.addEventListener('click', function () {
        state.tab = state.prevTab || 'settings';
        render();
      });
    }
    var learnBtn = document.getElementById('namesLearnBtn');
    if (learnBtn) {
      learnBtn.addEventListener('click', function () {
        state.nameCardN = null;
        state.nameCardFlipped = false;
        state.tab = 'namecards';
        render();
      });
    }
    var listenAllBtn = document.getElementById('namesListenAllBtn');
    if (listenAllBtn) {
      listenAllBtn.addEventListener('click', function () {
        if (nameQueueState.active) stopNameQueue();
        else startNameQueue();
      });
    }
    updateNamesListenAllButton();
    var search = document.getElementById('namesSearch');
    if (search) {
      search.addEventListener('input', function (event) {
        state.namesQuery = event.target.value;
        renderNamesList();
      });
    }
    var favFilter = document.getElementById('namesFavFilter');
    if (favFilter) {
      favFilter.addEventListener('click', function () {
        state.namesFavOnly = !state.namesFavOnly;
        favFilter.classList.toggle('active', state.namesFavOnly);
        renderNamesList();
      });
    }
    renderNamesList();
  }

  function renderNamesList() {
    var list = document.getElementById('namesList');
    if (!list) return;
    var query = norm(state.namesQuery);
    var learned = learnedNameList();
    var favs = getNameFavs();
    var html = '';
    for (var i = 0; i < state.names.length; i++) {
      var item = state.names[i];
      if (!item || !item.n) continue;
      var haystack = norm([item.name, item.meaning, item.arabic, String(item.n)].join(' '));
      if (query && haystack.indexOf(query) === -1) continue;
      var fav = favs.indexOf(Number(item.n)) !== -1;
      if (state.namesFavOnly && !fav) continue;
      var learnedItem = learned.indexOf(Number(item.n)) !== -1;
      html +=
        '<div class="card name-card' + (learnedItem ? ' learned' : '') + '" data-name-n="' + esc(item.n) + '">' +
          '<div class="name-head">' +
            '<span class="name-number">' + esc(item.n) + '</span>' +
            '<span class="arabic name-arabic">' + esc(item.arabic || '') + '</span>' +
          '</div>' +
          (learnedItem ? '<p class="name-learned">✓ Выучено</p>' : '') +
          '<p class="name-title">' + esc(item.name || '') + '</p>' +
          '<p class="card-text muted">' + esc(item.meaning || '') + '</p>' +
          '<div class="card-actions">' +
            (item.audio ? listenButton('name:' + item.n) : '') +
            '<button type="button" class="btn small" data-name-share="' + i + '">' + ICONS.story + '<span>Поделиться</span></button>' +
            '<button type="button" class="icon-btn favorite-btn' + (fav ? ' active' : '') + '" data-name-fav="' + i + '" aria-label="В избранное">' + (fav ? ICONS.heartFill : ICONS.heart) + '</button>' +
          '</div>' +
        '</div>';
    }
    if (!html) {
      html = '<div class="empty">' + (state.namesFavOnly && !favs.length ? 'В избранном пока пусто. Отметьте имя сердечком.' : 'Ничего не найдено.') + '</div>';
    }
    list.innerHTML = html;
    bindListenButtons(list);
    var nameShares = list.querySelectorAll('[data-name-share]');
    for (var s = 0; s < nameShares.length; s++) {
      nameShares[s].addEventListener('click', function (event) {
        var index = Number(event.currentTarget.getAttribute('data-name-share'));
        var name = state.names[index];
        if (!name) return;
        shareStory('name', name);
      });
    }
    var favButtons = list.querySelectorAll('[data-name-fav]');
    for (var f = 0; f < favButtons.length; f++) {
      favButtons[f].addEventListener('click', function (event) {
        var button = event.currentTarget;
        var index = Number(button.getAttribute('data-name-fav'));
        var item = state.names[index];
        if (!item) return;
        var updated = toggleNameFav(item.n);
        var active = updated.indexOf(Number(item.n)) !== -1;
        if (state.namesFavOnly && !active) {
          renderNamesList();
          return;
        }
        button.classList.toggle('active', active);
        button.innerHTML = active ? ICONS.heartFill : ICONS.heart;
      });
    }
    if (nameQueueState.active) {
      var queueItems = namesWithAudio();
      var currentItem = queueItems[nameQueueState.index];
      if (currentItem) highlightNameCard(currentItem.n, false);
    }
  }

  function renderNameCards(root) {
    var learned = learnedNameList();
    var total = state.names.length;
    var done = 0;
    for (var d = 0; d < learned.length; d++) {
      if (findName(learned[d])) done += 1;
    }
    var item = null;
    if (state.nameCardN != null) {
      var found = findName(state.nameCardN);
      if (found && !nameIsLearned(found.n)) item = found;
    }
    if (!item) item = firstUnlearnedName();
    state.nameCardN = item ? item.n : null;
    var percent = total ? Math.round(done * 100 / total) : 0;
    var cardHtml;
    if (!item) {
      cardHtml =
        '<div class="card name-cards-done">' +
          '<p class="name-title">Все ' + esc(total) + ' имён выучены</p>' +
          '<p class="card-text muted">Вы отметили все имена как выученные.</p>' +
        '</div>';
    } else {
      cardHtml =
        '<div class="name-card-stage">' +
          '<button type="button" class="name-flip" id="nameFlipCard" aria-label="Перевернуть карточку">' +
            '<span class="name-flip-inner' + (state.nameCardFlipped ? ' flipped' : '') + '">' +
              '<span class="name-flip-face name-flip-front">' +
                '<span class="name-number">' + esc(item.n) + '</span>' +
                '<span class="arabic name-flip-arabic">' + esc(item.arabic || '') + '</span>' +
                '<span class="name-flip-hint">Нажмите, чтобы увидеть значение</span>' +
              '</span>' +
              '<span class="name-flip-face name-flip-back">' +
                '<span class="name-number">' + esc(item.n) + '</span>' +
                '<span class="name-flip-name">' + esc(item.name || '') + '</span>' +
                '<span class="name-flip-meaning">' + esc(item.meaning || '') + '</span>' +
              '</span>' +
            '</span>' +
          '</button>' +
        '</div>' +
        '<div class="name-cards-actions">' +
          '<button type="button" class="btn" id="nameUnknownBtn">Не знаю</button>' +
          '<button type="button" class="btn gold" id="nameKnownBtn">Знаю</button>' +
        '</div>';
    }
    root.innerHTML =
      '<div class="view-head">' +
        '<button type="button" class="icon-btn plain" id="nameCardsBackBtn" aria-label="Назад">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</button>' +
        '<h1>Учить карточками</h1>' +
      '</div>' +
      '<div class="name-cards-progress">Выучено ' + esc(done) + ' из ' + esc(total) + '</div>' +
      '<div class="name-cards-track"><div class="name-cards-fill" style="width:' + percent + '%"></div></div>' +
      cardHtml;

    var back = document.getElementById('nameCardsBackBtn');
    if (back) {
      back.addEventListener('click', function () {
        state.nameCardFlipped = false;
        state.tab = 'names';
        render();
      });
    }
    var flip = document.getElementById('nameFlipCard');
    if (flip) {
      flip.addEventListener('click', function () {
        state.nameCardFlipped = !state.nameCardFlipped;
        var inner = flip.querySelector('.name-flip-inner');
        if (inner) inner.classList.toggle('flipped', state.nameCardFlipped);
      });
    }
    var unknown = document.getElementById('nameUnknownBtn');
    if (unknown && item) {
      unknown.addEventListener('click', function () {
        var next = nextUnlearnedName(item.n);
        state.nameCardN = next ? next.n : null;
        state.nameCardFlipped = false;
        render();
      });
    }
    var known = document.getElementById('nameKnownBtn');
    if (known && item) {
      known.addEventListener('click', function () {
        markNameLearned(item.n);
        var next = nextUnlearnedName(item.n);
        state.nameCardN = next ? next.n : null;
        state.nameCardFlipped = false;
        render();
      });
    }
  }

  // MARK: - Azkar screen

  function azkarForPeriod(period) {
    var list = [];
    for (var i = 0; i < state.azkars.length; i++) {
      var item = state.azkars[i];
      if (item.period === 'both' || item.period === period) list.push(item);
    }
    return list;
  }

  function findAzkar(id) {
    for (var i = 0; i < state.azkars.length; i++) {
      if (state.azkars[i].id === id) return state.azkars[i];
    }
    return null;
  }

  function azkarCount(period, id) {
    var bucket = state.azkarProgress[period];
    return bucket && typeof bucket[id] === 'number' ? bucket[id] : 0;
  }

  function ensureTodayAzkarProgress() {
    if (!state.azkarProgress || state.azkarProgress.date !== todayLocalKey()) {
      state.azkarProgress = normalizeAzkarProgress(null);
    }
    if (!state.azkarProgress.morning) state.azkarProgress.morning = {};
    if (!state.azkarProgress.evening) state.azkarProgress.evening = {};
  }

  function setAzkarCount(period, id, value) {
    ensureTodayAzkarProgress();
    if (value > 0) state.azkarProgress[period][id] = value;
    else delete state.azkarProgress[period][id];
    storeSet('azkarProgress', state.azkarProgress);
  }

  function setAzkarPeriodCounts(period, counts) {
    ensureTodayAzkarProgress();
    state.azkarProgress[period] = counts || {};
    storeSet('azkarProgress', state.azkarProgress);
  }

  function azkarProgressStats(period) {
    var items = azkarForPeriod(period);
    var done = 0;
    for (var i = 0; i < items.length; i++) {
      if (azkarCount(period, items[i].id) >= items[i].count) done += 1;
    }
    return { done: done, total: items.length };
  }

  function updateAzkarProgress(period) {
    var stats = azkarProgressStats(period);
    var text = document.getElementById('azkarProgressText');
    var fill = document.getElementById('azkarProgressFill');
    if (text) text.textContent = 'Выполнено ' + stats.done + ' из ' + stats.total;
    if (fill) fill.style.width = (stats.total ? Math.round(stats.done * 100 / stats.total) : 0) + '%';
  }

  function updateAzkarCard(id, period, item) {
    var button = document.querySelector('[data-azkar-count="' + id + '"]');
    if (!button) return;
    var count = azkarCount(period, id);
    var done = count >= item.count;
    var valueEl = button.querySelector('.azkar-count-value');
    var hintEl = button.querySelector('.azkar-count-hint');
    if (valueEl) valueEl.textContent = count + ' / ' + item.count;
    if (hintEl) hintEl.textContent = done ? 'Готово ✓' : 'Нажимайте, чтобы считать';
    button.classList.toggle('done', done);
    var card = document.querySelector('[data-azkar-card="' + id + '"]');
    if (card) card.classList.toggle('done', done);
  }

  function renderAzkarList() {
    var list = document.getElementById('azkarList');
    if (!list) return;
    var period = state.azkarPeriod === 'evening' ? 'evening' : 'morning';
    var items = azkarForPeriod(period);
    if (!items.length) {
      list.innerHTML = '<div class="empty">Азкары загружаются… Если долго не появляются — проверьте интернет.</div>';
      return;
    }
    var html = '';
    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      var count = azkarCount(period, item.id);
      var done = count >= item.count;
      html +=
        '<div class="card azkar-card' + (done ? ' done' : '') + '" data-azkar-card="' + esc(item.id) + '">' +
          '<p class="eyebrow">' + esc(item.title) + '</p>' +
          '<p class="arabic">' + esc(item.arabic) + '</p>' +
          '<p class="transcription">' + esc(item.transcription) + '</p>' +
          '<p class="card-text">' + esc(item.translation) + '</p>' +
          (item.source ? '<p class="card-source">' + esc(item.source) + '</p>' : '') +
          '<div class="azkar-counter-row">' +
            '<button type="button" class="azkar-count-btn' + (done ? ' done' : '') + '" data-azkar-count="' + esc(item.id) + '">' +
              '<span class="azkar-count-value">' + count + ' / ' + item.count + '</span>' +
              '<span class="azkar-count-hint">' + (done ? 'Готово ✓' : 'Нажимайте, чтобы считать') + '</span>' +
            '</button>' +
          '</div>' +
        '</div>';
    }
    list.innerHTML = html;
    var buttons = list.querySelectorAll('[data-azkar-count]');
    for (var b = 0; b < buttons.length; b++) {
      buttons[b].addEventListener('click', function (event) {
        var id = event.currentTarget.getAttribute('data-azkar-count');
        var item = findAzkar(id);
        if (!item) return;
        var current = azkarCount(period, id);
        if (current >= item.count) return;
        setAzkarCount(period, id, current + 1);
        updateAzkarCard(id, period, item);
        updateAzkarProgress(period);
      });
    }
  }

  function renderAzkar(root) {
    ensureTodayAzkarProgress();
    var period = state.azkarPeriod === 'evening' ? 'evening' : 'morning';
    var stats = azkarProgressStats(period);
    var percent = stats.total ? Math.round(stats.done * 100 / stats.total) : 0;
    var notifOn = state.notifications && typeof Notification !== 'undefined' && Notification.permission === 'granted';
    root.innerHTML =
      '<div class="view-head">' +
        '<button type="button" class="icon-btn plain" id="azkarBackBtn" aria-label="Назад">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</button>' +
        '<h1>Азкары</h1>' +
      '</div>' +
      '<div class="segmented" style="align-self:center">' +
        '<button type="button" data-azkar-period="morning" class="' + (period === 'morning' ? 'active' : '') + '">Утро</button>' +
        '<button type="button" data-azkar-period="evening" class="' + (period === 'evening' ? 'active' : '') + '">Вечер</button>' +
      '</div>' +
      '<div class="card azkar-progress-card">' +
        '<p class="eyebrow">' + (period === 'morning' ? 'Утренние азкары' : 'Вечерние азкары') + '</p>' +
        '<p class="azkar-progress-text" id="azkarProgressText">Выполнено ' + stats.done + ' из ' + stats.total + '</p>' +
        '<div class="azkar-progress-track"><div class="azkar-progress-fill" id="azkarProgressFill" style="width:' + percent + '%"></div></div>' +
        '<div class="card-actions">' +
          '<button type="button" class="btn small" id="azkarResetBtn">Сбросить прогресс</button>' +
        '</div>' +
      '</div>' +
      '<div id="azkarList" class="list"></div>' +
      '<div class="card">' +
        '<p class="eyebrow">Напоминание</p>' +
        '<div class="settings-row">' +
          '<span>Напоминать об азкарах</span>' +
          '<button type="button" class="switch' + (state.azkarNotif ? ' on' : '') + '" id="azkarNotifToggle" aria-label="Напоминать об азкарах"></button>' +
        '</div>' +
        '<div class="settings-row" style="margin-top:8px">' +
          '<span>Утром</span>' +
          '<input type="time" class="time-input" id="azkarMorningTime" value="' + pad2(state.azkarMorning.hour) + ':' + pad2(state.azkarMorning.minute) + '" aria-label="Время утренних азкаров">' +
        '</div>' +
        '<div class="settings-row" style="margin-top:8px">' +
          '<span>Вечером</span>' +
          '<input type="time" class="time-input" id="azkarEveningTime" value="' + pad2(state.azkarEvening.hour) + ':' + pad2(state.azkarEvening.minute) + '" aria-label="Время вечерних азкаров">' +
        '</div>' +
        '<p class="hint" style="margin-top:8px">' +
          (notifOn
            ? 'Напоминания приходят, пока сайт открыт или добавлен на экран «Домой».'
            : 'Чтобы напоминания приходили, включите уведомления в настройках.') +
        '</p>' +
      '</div>';

    var back = document.getElementById('azkarBackBtn');
    if (back) {
      back.addEventListener('click', function () {
        state.tab = state.prevTab || 'settings';
        render();
      });
    }
    var periodButtons = root.querySelectorAll('[data-azkar-period]');
    for (var i = 0; i < periodButtons.length; i++) {
      periodButtons[i].addEventListener('click', function (event) {
        var value = event.currentTarget.getAttribute('data-azkar-period') === 'evening' ? 'evening' : 'morning';
        if (value === state.azkarPeriod) return;
        state.azkarPeriod = value;
        render();
      });
    }
    var resetBtn = document.getElementById('azkarResetBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        setAzkarPeriodCounts(period, {});
        render();
      });
    }
    var notifToggle = document.getElementById('azkarNotifToggle');
    if (notifToggle) {
      notifToggle.addEventListener('click', function () {
        state.azkarNotif = !state.azkarNotif;
        storeSet('azkarNotif', state.azkarNotif);
        scheduleNotifications();
        render();
      });
    }
    var morningTime = document.getElementById('azkarMorningTime');
    if (morningTime) {
      morningTime.addEventListener('change', function (event) {
        var parsed = parseClockValue(event.target.value);
        if (!parsed) return;
        state.azkarMorning = parsed;
        storeSet('azkarMorning', parsed);
        scheduleNotifications();
      });
    }
    var eveningTime = document.getElementById('azkarEveningTime');
    if (eveningTime) {
      eveningTime.addEventListener('change', function (event) {
        var parsed = parseClockValue(event.target.value);
        if (!parsed) return;
        state.azkarEvening = parsed;
        storeSet('azkarEvening', parsed);
        scheduleNotifications();
      });
    }
    renderAzkarList();
  }

  // MARK: - Help screen

  var HELP_SECTIONS = [
    {
      title: 'Намаз',
      description: 'Времена намаза на сегодня, обратный отсчёт до следующего намаза, ифтар и сухур, выбор города и метода расчёта, отправка расписания.',
      tab: 'prayer'
    },
    {
      title: 'Кибла',
      description: 'Компас с направлением на Каабу для выбранного города.',
      tab: 'qibla'
    },
    {
      title: 'Мечети',
      description: 'Список мечетей, маршрут до выбранной мечети и добавление своей мечети с городом или селом в общую базу.',
      tab: 'qibla',
      openMosques: true
    },
    {
      title: 'Хадисы',
      description: 'Хадис дня и список «Сахих аль-Бухари» с поиском, избранным, озвучкой и карточками для сторис.',
      tab: 'hadiths'
    },
    {
      title: 'Дуа',
      description: 'Дуа из Корана и сунны с арабским текстом, транскрипцией, переводом, поиском и озвучкой.',
      tab: 'duas'
    },
    {
      title: 'Коран',
      description: 'Все 114 сур Корана: арабский текст, транскрипция, перевод Абу Аделя и озвучка чтецов.',
      tab: 'quran'
    },
    {
      title: '99 имён Аллаха',
      description: 'Все 99 имён Аллаха с арабским написанием, переводом и озвучкой каждого имени.',
      tab: 'names'
    },
    {
      title: 'Тасбих',
      description: 'Счётчик зикра с целью 33, 99 и режимом «После намаза · 33 / 33 / 34».',
      tab: 'tasbih'
    },
    {
      title: 'Азкары',
      description: 'Утренние и вечерние азкары с арабским текстом, транскрипцией, переводом, счётчиком и напоминанием.',
      tab: 'azkar'
    },
    {
      title: 'Избранное',
      description: 'Все отмеченные сердечком хадисы и дуа в одном месте.',
      tab: 'favorites'
    },
    {
      title: 'Уведомления',
      description: 'Включите уведомления в настройках: время намаза, хадисы дня и напоминание в пятницу в 13:00 приходят, пока сайт открыт или добавлен на экран «Домой».',
      tab: 'settings'
    },
    {
      title: 'Офлайн-режим',
      description: 'Страница, хадисы и дуа сохраняются в памяти, сайт открывается без интернета, а время намаза считается на телефоне.',
      tab: 'prayer'
    }
  ];

  function renderHelp(root) {
    root.innerHTML =
      '<div class="view-head">' +
        '<button type="button" class="icon-btn plain" id="helpBackBtn" aria-label="Назад">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</button>' +
        '<h1>Помощь</h1>' +
      '</div>' +
      '<input id="helpSearch" class="search-input" type="search" placeholder="Поиск по разделам" value="' + esc(state.helpQuery) + '" autocomplete="off">' +
      '<div id="helpList" class="list"></div>' +
      '<div class="card">' +
        '<p class="eyebrow">На экран «Домой»</p>' +
        '<p class="card-text muted">В Safari нажмите «Поделиться» → «На экран «Домой»». Сайт будет открываться как приложение, без панели браузера, и сможет присылать уведомления.</p>' +
      '</div>';

    var back = document.getElementById('helpBackBtn');
    if (back) {
      back.addEventListener('click', function () {
        state.tab = state.prevTab || 'settings';
        render();
      });
    }
    var search = document.getElementById('helpSearch');
    if (search) {
      search.addEventListener('input', function (event) {
        state.helpQuery = event.target.value;
        renderHelpList();
      });
    }
    renderHelpList();
  }

  function renderHelpList() {
    var list = document.getElementById('helpList');
    if (!list) return;
    var query = norm(state.helpQuery);
    var html = '';
    for (var i = 0; i < HELP_SECTIONS.length; i++) {
      var section = HELP_SECTIONS[i];
      var haystack = norm(section.title + ' ' + section.description);
      if (query && haystack.indexOf(query) === -1) continue;
      html +=
        '<div class="card">' +
          '<p class="help-title">' + esc(section.title) + '</p>' +
          '<p class="card-text muted" style="margin-top:4px">' + esc(section.description) + '</p>' +
          '<div class="card-actions">' +
            '<button type="button" class="btn small gold" data-help-index="' + i + '">Открыть</button>' +
          '</div>' +
        '</div>';
    }
    if (!html) {
      html = '<div class="empty">Ничего не найдено.</div>';
    }
    list.innerHTML = html;
    var buttons = list.querySelectorAll('[data-help-index]');
    for (var b = 0; b < buttons.length; b++) {
      buttons[b].addEventListener('click', function (event) {
        var index = Number(event.currentTarget.getAttribute('data-help-index'));
        var section = HELP_SECTIONS[index];
        if (!section) return;
        state.prevTab = 'help';
        if (section.tab === 'quran') {
          state.quranSurah = null;
          state.quranAyah = null;
        }
        state.tab = section.tab;
        render();
        if (section.openMosques) openMosqueSheet();
      });
    }
  }

  // MARK: - App search

  function searchFragment(text, query) {
    var clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (!clean) return '';
    var limit = 110;
    if (clean.length <= limit) return clean;
    var idx = query ? norm(clean).indexOf(query) : -1;
    var start = idx > 32 ? idx - 32 : 0;
    if (start + limit > clean.length) start = clean.length - limit;
    if (start < 0) start = 0;
    var piece = clean.slice(start, start + limit);
    return (start > 0 ? '… ' : '') + piece + (start + limit < clean.length ? ' …' : '');
  }

  function searchMatchedFragment(query, fields) {
    for (var i = 0; i < fields.length; i++) {
      if (fields[i] && norm(fields[i]).indexOf(query) !== -1) {
        return searchFragment(fields[i], query);
      }
    }
    for (var j = 0; j < fields.length; j++) {
      if (fields[j]) return searchFragment(fields[j], '');
    }
    return '';
  }

  function collectAppSearch(query) {
    var groups = [];
    var i;
    var hadithItems = [];
    for (i = 0; i < state.hadiths.length; i++) {
      var hadith = state.hadiths[i];
      var extra = state.extras[i];
      var hadithSourceText = hadithSource(hadith);
      var hadithHay = norm([
        hadith,
        hadithSourceText,
        extra ? extra.arabic : '',
        extra ? extra.transcription : '',
        extra ? extra.note : ''
      ].join(' '));
      if (hadithHay.indexOf(query) === -1) continue;
      hadithItems.push({
        section: 'hadiths',
        index: i,
        fragment: searchMatchedFragment(query, [
          hadith,
          extra ? extra.transcription : '',
          extra ? extra.arabic : '',
          extra ? extra.note : ''
        ]),
        source: hadithSourceText
      });
    }
    if (hadithItems.length) groups.push({ key: 'hadiths', title: 'Хадисы', items: hadithItems });

    var duaItems = [];
    for (i = 0; i < state.duas.length; i++) {
      var dua = state.duas[i];
      if (!dua || !dua.id) continue;
      var duaHay = norm([dua.translation, dua.transcription, dua.arabic, dua.source].join(' '));
      if (duaHay.indexOf(query) === -1) continue;
      duaItems.push({
        section: 'duas',
        id: dua.id,
        fragment: searchMatchedFragment(query, [dua.translation, dua.transcription, dua.arabic]),
        source: dua.source || 'Дуа'
      });
    }
    if (duaItems.length) groups.push({ key: 'duas', title: 'Дуа', items: duaItems });

    var nameItems = [];
    for (i = 0; i < state.names.length; i++) {
      var nameItem = state.names[i];
      if (!nameItem || !nameItem.n) continue;
      var nameHay = norm([nameItem.name, nameItem.meaning, nameItem.arabic, String(nameItem.n)].join(' '));
      if (nameHay.indexOf(query) === -1) continue;
      nameItems.push({
        section: 'names',
        n: nameItem.n,
        fragment: [nameItem.name, nameItem.meaning].filter(Boolean).join(' — '),
        source: '99 имён Аллаха · № ' + nameItem.n
      });
    }
    if (nameItems.length) groups.push({ key: 'names', title: '99 имён Аллаха', items: nameItems });

    var azkarItems = [];
    for (i = 0; i < state.azkars.length; i++) {
      var azkar = state.azkars[i];
      if (!azkar || !azkar.id) continue;
      var azkarHay = norm([azkar.title, azkar.arabic, azkar.transcription, azkar.translation, azkar.source].join(' '));
      if (azkarHay.indexOf(query) === -1) continue;
      azkarItems.push({
        section: 'azkar',
        id: azkar.id,
        fragment: searchMatchedFragment(query, [azkar.translation, azkar.transcription, azkar.title, azkar.arabic]),
        source: azkar.source || azkar.title || 'Азкар'
      });
    }
    if (azkarItems.length) groups.push({ key: 'azkar', title: 'Азкары', items: azkarItems });

    var quranItems = [];
    var quranTotal = 0;
    var quranRef = parseQuranRef(state.searchQuery);
    if (quranRef) {
      var qRefChapter = state.quranData && state.quranData.chapters ? state.quranData.chapters[quranRef.surah] : null;
      var qRefCount = qRefChapter ? Number(qRefChapter.count) : quranAyahCount(quranRef.surah);
      if (!qRefCount || quranRef.ayah <= qRefCount) {
        var qRefTranslation = qRefChapter && qRefChapter.translation ? String(qRefChapter.translation[quranRef.ayah] || '') : '';
        quranTotal = 1;
        quranItems.push({
          section: 'quran',
          surah: quranRef.surah,
          ayah: quranRef.ayah,
          fragment: qRefTranslation || ('Аят ' + quranRef.surah + ':' + quranRef.ayah),
          source: 'Коран, ' + quranRef.surah + ':' + quranRef.ayah
        });
      }
    } else if (state.quranData && state.quranData.chapters) {
      for (var qs = 1; qs <= 114; qs++) {
        var qChapter = state.quranData.chapters[qs];
        if (!qChapter) continue;
        for (var qa = 1; qa <= qChapter.count; qa++) {
          var qHay = qChapter.hay[qa] || '';
          if (qHay.indexOf(query) === -1) continue;
          quranTotal += 1;
          if (quranItems.length < 40) {
            var qTranslation = qChapter.translation[qa] || '';
            var qTranslit = qChapter.translit[qa] || '';
            var qArabic = qChapter.arabic[qa] || '';
            quranItems.push({
              section: 'quran',
              surah: qs,
              ayah: qa,
              fragment: searchMatchedFragment(query, [qTranslation, qTranslit, qArabic]),
              source: 'Коран, ' + qs + ':' + qa
            });
          }
        }
      }
    } else {
      for (i = 0; i < QURAN_AYATS.length; i++) {
        var ayat = QURAN_AYATS[i];
        var ayatHay = norm([ayat.translation, ayat.transcription, ayat.arabic, ayat.source].join(' '));
        if (ayatHay.indexOf(query) === -1) continue;
        quranTotal += 1;
        quranItems.push({
          section: 'quran',
          surah: ayat.sura,
          ayah: ayat.ayah,
          fragment: searchMatchedFragment(query, [ayat.translation, ayat.transcription, ayat.arabic]),
          source: ayat.source || 'Коран'
        });
      }
    }
    if (quranItems.length) groups.push({ key: 'quran', title: 'Коран', items: quranItems, total: quranTotal });

    return groups;
  }

  function renderSearch(root) {
    root.innerHTML =
      '<div class="view-head">' +
        '<button type="button" class="icon-btn plain" id="searchBackBtn" aria-label="Назад">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</button>' +
        '<h1>Поиск</h1>' +
      '</div>' +
      '<input id="appSearchInput" class="search-input app-search-input" type="search" placeholder="Хадисы, дуа, Коран или 78:8" value="' + esc(state.searchQuery) + '" autocomplete="off">' +
      '<div id="appSearchResults" class="app-search-results"></div>';

    var back = document.getElementById('searchBackBtn');
    if (back) {
      back.addEventListener('click', function () {
        state.tab = state.searchPrevTab && state.searchPrevTab !== 'search' ? state.searchPrevTab : 'settings';
        render();
      });
    }
    var input = document.getElementById('appSearchInput');
    if (input) {
      input.addEventListener('input', function (event) {
        state.searchQuery = event.target.value;
        renderAppSearchResults();
      });
    }
    renderAppSearchResults();
    loadQuranText().then(function () {
      if (state.tab === 'search' && norm(state.searchQuery)) renderAppSearchResults();
    }).catch(function () {});
  }

  function renderAppSearchResults() {
    var list = document.getElementById('appSearchResults');
    if (!list) return;
    var query = norm(state.searchQuery);
    if (!query) {
      state.searchResults = [];
      list.innerHTML = '<div class="empty">Введите слово или ссылку вида 78:8 — поищем по хадисам, дуа, именам Аллаха, азкарам и Корану.</div>';
      return;
    }
    var groups = collectAppSearch(query);
    state.searchResults = groups;
    if (!groups.length) {
      list.innerHTML = '<div class="empty">Ничего не найдено.</div>';
      return;
    }
    var html = '';
    for (var g = 0; g < groups.length; g++) {
      var group = groups[g];
      var rows = '';
      for (var r = 0; r < group.items.length; r++) {
        var item = group.items[r];
        rows +=
          '<button type="button" class="app-search-row" data-search-group="' + g + '" data-search-row="' + r + '">' +
            '<span class="app-search-row-main">' +
              '<span class="app-search-fragment">' + esc(item.fragment) + '</span>' +
              '<span class="app-search-source">' + esc(item.source) + '</span>' +
            '</span>' +
            '<span class="app-search-arrow" aria-hidden="true">›</span>' +
          '</button>';
      }
      var groupCount = group.total || group.items.length;
      html +=
        '<section class="app-search-group">' +
          '<div class="app-search-group-head">' +
            '<span>' + esc(group.title) + '</span>' +
            '<span class="app-search-group-count">' + groupCount + '</span>' +
          '</div>' +
          '<div class="app-search-group-list">' + rows + '</div>' +
          (groupCount > group.items.length
            ? '<p class="hint" style="margin:0 4px">Показаны первые ' + group.items.length + ' из ' + groupCount + '</p>'
            : '') +
        '</section>';
    }
    list.innerHTML = html;
    var buttons = list.querySelectorAll('[data-search-group]');
    for (var b = 0; b < buttons.length; b++) {
      buttons[b].addEventListener('click', function (event) {
        var button = event.currentTarget;
        var group = state.searchResults[Number(button.getAttribute('data-search-group'))];
        if (!group) return;
        openAppSearchResult(group.items[Number(button.getAttribute('data-search-row'))]);
      });
    }
  }

  function openAppSearchResult(result) {
    if (!result) return;
    state.prevTab = 'search';
    if (result.section === 'hadiths') {
      state.hadithQuery = '';
      state.hadithFavOnly = false;
      state.tab = 'hadiths';
    } else if (result.section === 'duas') {
      state.duaQuery = '';
      state.duaFavOnly = false;
      state.tab = 'duas';
    } else if (result.section === 'names') {
      state.namesQuery = '';
      state.namesFavOnly = false;
      state.tab = 'names';
    } else if (result.section === 'azkar') {
      var azkar = findAzkar(result.id);
      if (azkar && (azkar.period === 'morning' || azkar.period === 'evening')) {
        state.azkarPeriod = azkar.period;
      }
      state.tab = 'azkar';
    } else if (result.section === 'quran') {
      var qSurah = Number(result.surah);
      var qAyah = Number(result.ayah);
      if (!(qSurah >= 1 && qSurah <= 114)) return;
      state.quranSurah = qSurah;
      state.quranAyah = qAyah >= 1 ? qAyah : 1;
      state.tab = 'quran';
      render();
      return;
    } else {
      return;
    }
    render();
    scrollToSearchHit(result);
  }

  function scrollToSearchHit(result) {
    var containerId = '';
    var attr = '';
    var value = '';
    if (result.section === 'hadiths') { containerId = 'hadithList'; attr = 'data-index'; value = result.index; }
    else if (result.section === 'duas') { containerId = 'duaList'; attr = 'data-dua'; value = result.id; }
    else if (result.section === 'names') { containerId = 'namesList'; attr = 'data-name-n'; value = result.n; }
    else if (result.section === 'azkar') { containerId = 'azkarList'; attr = 'data-azkar-card'; value = result.id; }
    else if (result.section === 'quran') { containerId = 'quranList'; attr = 'data-quran-index'; value = result.index; }
    else return;
    var container = document.getElementById(containerId);
    if (!container) return;
    var cards = container.querySelectorAll('[' + attr + ']');
    var target = null;
    for (var i = 0; i < cards.length; i++) {
      if (cards[i].getAttribute(attr) === String(value)) {
        target = cards[i];
        break;
      }
    }
    if (!target) return;
    target.classList.add('search-hit');
    try {
      if (target.scrollIntoView) target.scrollIntoView({ block: 'center', behavior: 'smooth' });
    } catch (e) {}
  }

  // MARK: - Settings

  function renderSettings(root) {
    var city = currentCity();
    var method = currentMethod();
    var canNotify = typeof Notification !== 'undefined';
    var notifOn = state.notifications && canNotify && Notification.permission === 'granted';
    var methodRows = '';
    for (var i = 0; i < METHODS.length; i++) {
      var selected = METHODS[i].id === state.method;
      methodRows += '<button type="button" class="radio-row' + (selected ? ' selected' : '') + '" data-method="' + METHODS[i].id + '">' +
        '<span>' + esc(METHODS[i].name) + '</span>' + (selected ? '<span>✓</span>' : '') + '</button>';
    }
    var slots = normalizeHadithSlots(state.hadithSlots);
    var slotsRows = '';
    for (var s = 0; s < slots.length; s++) {
      slotsRows +=
        '<div class="settings-row">' +
          '<input type="time" class="time-input" data-slot-index="' + s + '" value="' + pad2(slots[s].hour) + ':' + pad2(slots[s].minute) + '" aria-label="Время хадиса">' +
          '<button type="button" class="icon-btn plain" data-slot-remove="' + s + '" aria-label="Убрать время">✕</button>' +
        '</div>';
    }
    if (!slotsRows) {
      slotsRows = '<p class="hint" style="padding:4px">Время напоминаний не выбрано</p>';
    }
    var sponsorsHtml = '';
    if (!state.sponsors.length) {
      sponsorsHtml = '<p class="card-text muted">Пока нет спонсоров — станьте первым!</p>';
    } else {
      for (var sp = 0; sp < state.sponsors.length; sp++) {
        sponsorsHtml +=
          '<button type="button" class="settings-row sponsor-row" data-sponsor="' + sp + '">' +
            '<span class="sponsor-name">' + esc(state.sponsors[sp].name) + '</span>' +
            '<span class="value">›</span>' +
          '</button>';
      }
    }
    var aboutFeatures = [
      'Сообщество: лента, фотографии и личные сообщения',
      'Время намаза и обратный отсчёт до следующего намаза',
      'Время намаза без интернета',
      'Уведомления о намазе, хадисах дня и пятнице',
      'Азан в момент намаза и прослушивание азана',
      'Хадисы дня и избранное',
      'Дуа из Корана и сунны с озвучкой и отправкой фото или видео',
      'Раздел «Коран»: все 114 сур с переводом, транскрипцией и озвучкой',
      'Тасбих со счётчиком',
      'Азкары утра и вечера со счётчиком',
      'Кибла: компас и мечети рядом',
      'Сторис для Инстаграма',
      'Выбор города и метода расчёта',
      'Выбор пола: мужской или женский',
      'Сохранение и загрузка данных',
      'Спонсоры и помощь Безликим'
    ];
    var aboutChanges = [
      'Запущено сообщество: лента, личные сообщения и настройки видимости',
      'Расписание намаза отправляется карточкой',
      'Дуа можно отправить фото или видео с озвучкой чтеца',
      'Озвучка дуа реальными чтецами',
      'Выбор пола в настройках',
      'Отдельный раздел «Коран» с аятами 78:8 и 2:183',
      'Аят 2:183 «Аль-Бакара» в разделе «Дуа» с озвучкой',
      'Азкары утра и вечера со счётчиком и напоминанием',
      'Фирменные цвета иконок Instagram и WhatsApp',
      'Аят 78:8 в разделе «Дуа» с озвучкой',
      'Транскрипция дуа по нажатию',
      'Спонсоры и связь через Instagram и WhatsApp',
      'Азан в момент намаза и кнопка прослушивания',
      'Уведомления о намазе, хадисах дня и пятнице',
      'Работа без интернета и обновление на экране «Домой»',
      'Сторис для Инстаграма',
      'Мечети рядом и маршрут',
      'Кибла: компас и мечети рядом',
      'Тасбих',
      'Сохранение и загрузка данных'
    ];
    var aboutFeaturesHtml = '';
    for (var af = 0; af < aboutFeatures.length; af++) {
      aboutFeaturesHtml += '<li>' + esc(aboutFeatures[af]) + '</li>';
    }
    var aboutChangesHtml = '';
    for (var ac = 0; ac < aboutChanges.length; ac++) {
      aboutChangesHtml += '<li>' + esc(aboutChanges[ac]) + '</li>';
    }
    root.innerHTML =
      '<button type="button" class="back-btn" id="settingsBack">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '<span>Назад</span>' +
      '</button>' +
      '<div class="card">' +
        '<p class="eyebrow">Профиль</p>' +
        '<p class="hint" style="padding:0 0 8px">Пол сохраняется на этом устройстве и в файле данных.</p>' +
        '<div class="segmented" style="display:flex; width:100%">' +
          '<button type="button" data-gender="male" class="' + (state.gender === 'male' ? 'active' : '') + '" style="flex:1; text-align:center">Мужской</button>' +
          '<button type="button" data-gender="female" class="' + (state.gender === 'female' ? 'active' : '') + '" style="flex:1; text-align:center">Женский</button>' +
        '</div>' +
      '</div>' +
      '<div class="card">' +
        '<p class="eyebrow">Сообщество</p>' +
        '<p class="hint" style="padding:0 0 8px">Лента, фотографии, личные сообщения и настройки видимости.</p>' +
        '<a class="btn gold" href="social.html" style="width:100%; text-decoration:none">Открыть сообщество</a>' +
      '</div>' +
      '<div class="card">' +
        '<p class="eyebrow">Намаз</p>' +
        '<div class="settings-group">' +
          '<button type="button" class="settings-row" id="settingsSearch">' +
            '<span>Поиск по приложению</span><span class="value">›</span>' +
          '</button>' +
          '<button type="button" class="settings-row" id="settingsCity">' +
            '<span>Город для намаза</span><span class="value">' + esc(city.name) + ' ›</span>' +
          '</button>' +
          '<button type="button" class="settings-row" id="settingsFavorites">' +
            '<span>Избранное</span><span class="value">›</span>' +
          '</button>' +
          '<button type="button" class="settings-row" id="settingsHelp">' +
            '<span>Помощь</span><span class="value">›</span>' +
          '</button>' +
          '<button type="button" class="settings-row" id="settingsAzkar">' +
            '<span>Азкары утра и вечера</span><span class="value">›</span>' +
          '</button>' +
          '<button type="button" class="settings-row" id="settingsQuran">' +
            '<span>Коран</span><span class="value">›</span>' +
          '</button>' +
          '<button type="button" class="settings-row" id="settingsNames">' +
            '<span>99 имён Аллаха</span><span class="value">›</span>' +
          '</button>' +
        '</div>' +
      '</div>' +
      '<div class="card">' +
        '<p class="eyebrow">Метод расчёта</p>' +
        '<div class="settings-group">' + methodRows + '</div>' +
      '</div>' +
      '<div class="card">' +
        '<p class="eyebrow">Уведомления</p>' +
        '<div class="settings-group">' +
          '<div class="settings-row">' +
            '<span>Уведомления</span>' +
            '<button type="button" class="switch' + (notifOn ? ' on' : '') + '" id="notifToggle" aria-label="Уведомления"></button>' +
          '</div>' +
        '</div>' +
        '<p class="eyebrow" style="margin-top:16px">Хадисы дня</p>' +
        '<div class="settings-group">' + slotsRows + '</div>' +
        '<button type="button" class="btn small" id="addHadithSlotBtn" style="margin-top:10px">+ Добавить время</button>' +
        '<div class="settings-row" style="margin-top:10px">' +
          '<span>Только избранные хадисы</span>' +
          '<button type="button" class="switch' + (state.hadithNotifFavOnly ? ' on' : '') + '" id="hadithFavToggle" aria-label="Только избранные хадисы"></button>' +
        '</div>' +
        '<div class="settings-row" style="margin-top:10px">' +
          '<span>Напоминать о тасбихе после намаза</span>' +
          '<button type="button" class="switch' + (state.tasbihReminder ? ' on' : '') + '" id="tasbihReminderToggle" aria-label="Напоминать о тасбихе после намаза"></button>' +
        '</div>' +
        '<div class="settings-row" style="margin-top:10px">' +
          '<span>Напоминать о плане чтения</span>' +
          '<button type="button" class="switch' + (state.quranPlanReminder ? ' on' : '') + '" id="quranPlanReminderToggle" aria-label="Напоминать о плане чтения"></button>' +
        '</div>' +
        '<div class="settings-row" style="margin-top:8px">' +
          '<span>Время напоминания</span>' +
          '<input type="time" class="time-input" id="quranPlanReminderTime" value="' + pad2(state.quranPlanReminderTime.hour) + ':' + pad2(state.quranPlanReminderTime.minute) + '" aria-label="Время напоминания о плане чтения">' +
        '</div>' +
        '<div class="settings-row" style="margin-top:10px">' +
          '<span>Напоминать о суре Аль-Кахф в пятницу</span>' +
          '<button type="button" class="switch' + (state.quranKahfReminder ? ' on' : '') + '" id="quranKahfReminderToggle" aria-label="Напоминать о суре Аль-Кахф в пятницу"></button>' +
        '</div>' +
        '<p class="hint" style="margin-top:8px">' +
          (canNotify
            ? 'Уведомления приходят, пока сайт открыт или добавлен на экран «Домой»: время намаза, хадисы в выбранное время, напоминание о плане чтения Корана, напоминание о суре «Аль-Кахф» в пятницу утром и каждую пятницу в 13:00 — «Пусть Аллах примет ваш намаз!».'
            : 'Этот браузер не поддерживает уведомления.') +
        '</p>' +
      '</div>' +
      '<div class="card">' +
        '<p class="eyebrow">Азан</p>' +
        '<div class="settings-group">' +
          '<div class="settings-row">' +
            '<span>Азан в момент намаза</span>' +
            '<button type="button" class="switch' + (state.adhanEnabled ? ' on' : '') + '" id="adhanToggle" aria-label="Азан в момент намаза"></button>' +
          '</div>' +
          '<button type="button" class="btn small" id="adhanPlayBtn" style="align-self:flex-start">' + ICONS.play + '<span>Послушать</span></button>' +
        '</div>' +
        '<p class="hint" style="margin-top:8px">Азан звучит в момент намаза, пока сайт открыт или добавлен на экран «Домой». Если звук не появляется, нажмите «Послушать» один раз.</p>' +
      '</div>' +
      '<div class="card">' +
        '<p class="eyebrow">Данные</p>' +
        '<p class="hint" style="padding:0 0 8px">Город, метод расчёта, пол, избранные хадисы и дуа, личные дуа, тасбих, заметки и закладки к аятам, выученные аяты, план чтения Корана с напоминанием, «Хатм», напоминания об азкарах и выбранный чтец.</p>' +
        '<div class="settings-group">' +
          '<button type="button" class="btn gold" id="exportDataBtn" style="width:100%">Сохранить данные</button>' +
          '<button type="button" class="btn" id="importDataBtn" style="width:100%">Загрузить данные</button>' +
          '<input type="file" id="importDataInput" accept="application/json,.json" hidden>' +
        '</div>' +
      '</div>' +
      '<div class="card">' +
        '<p class="eyebrow">Спонсоры</p>' +
        sponsorsHtml +
        '<p class="hint" style="margin-top:10px">Хотите стать спонсором? Напишите нам:</p>' +
        '<div class="sponsor-links" style="margin-top:8px">' +
          '<a class="sponsor-icon-link sponsor-instagram" href="https://ig.me/m/yahya.namaz.app" target="_blank" rel="noopener" aria-label="Написать в Instagram">' + ICONS.instagram + '</a>' +
          '<a class="sponsor-icon-link sponsor-whatsapp" href="https://wa.me/79019198008" target="_blank" rel="noopener" aria-label="Написать в WhatsApp">' + ICONS.whatsapp + '</a>' +
        '</div>' +
      '</div>' +
      '<div class="card">' +
        '<p class="eyebrow">О Яхье</p>' +
        '<p class="card-text muted">Яхья — намаз, кибла, хадисы, дуа и тасбих. Веб-версия 1.0.</p>' +
        '<details class="about-details">' +
          '<summary>Что умеет</summary>' +
          '<ul class="about-bullets">' + aboutFeaturesHtml + '</ul>' +
        '</details>' +
        '<details class="about-details">' +
          '<summary>Список изменений</summary>' +
          '<ul class="about-bullets">' + aboutChangesHtml + '</ul>' +
        '</details>' +
        '<a class="about-link" style="margin-top:12px" href="https://github.com/yahyanamazapp/YahyaAndroidAPK/releases/latest/download/Yahya.apk" target="_blank" rel="noopener">Скачать версию для Android</a>' +
        '<a class="about-link" style="margin-top:8px" href="privacy.html" target="_blank" rel="noopener">Политика конфиденциальности</a>' +
        '<a class="about-link" style="margin-top:8px" href="consent.html" target="_blank" rel="noopener">Согласие на обработку персональных данных</a>' +
        '<button type="button" class="about-link" style="margin-top:8px; width:100%; font: inherit; font-weight: 600; cursor: pointer" data-cookie-settings>Настройки cookie</button>' +
      '</div>' +
      '<a class="bezlikie-card" href="' + BEZLIKIE_URL + '" target="_blank" rel="noopener" style="text-decoration:none">' +
        '<span class="bezlikie-shield">' + ICONS.shield + '</span>' +
        '<span class="b-text">' +
          '<span class="b-title">Помощь Безликим</span>' +
          '<span class="b-sub">Пожертвование Безликим</span>' +
        '</span>' +
        '<span class="bezlikie-open">Открыть</span>' +
      '</a>';

    var back = document.getElementById('settingsBack');
    if (back) {
      back.addEventListener('click', function () {
        state.tab = state.prevTab || 'prayer';
        render();
      });
    }
    var searchRow = document.getElementById('settingsSearch');
    if (searchRow) {
      searchRow.addEventListener('click', function () {
        state.searchPrevTab = 'settings';
        state.tab = 'search';
        render();
      });
    }
    var cityRow = document.getElementById('settingsCity');
    if (cityRow) cityRow.addEventListener('click', openCitySheet);
    var favRow = document.getElementById('settingsFavorites');
    if (favRow) {
      favRow.addEventListener('click', function () {
        state.prevTab = 'settings';
        state.tab = 'favorites';
        render();
      });
    }
    var helpRow = document.getElementById('settingsHelp');
    if (helpRow) {
      helpRow.addEventListener('click', function () {
        state.prevTab = 'settings';
        state.tab = 'help';
        render();
      });
    }
    var azkarRow = document.getElementById('settingsAzkar');
    if (azkarRow) {
      azkarRow.addEventListener('click', function () {
        state.prevTab = 'settings';
        state.tab = 'azkar';
        render();
      });
    }
    var quranRow = document.getElementById('settingsQuran');
    if (quranRow) {
      quranRow.addEventListener('click', function () {
        state.prevTab = 'settings';
        state.quranSurah = null;
        state.quranAyah = null;
        state.tab = 'quran';
        render();
      });
    }
    var namesRow = document.getElementById('settingsNames');
    if (namesRow) {
      namesRow.addEventListener('click', function () {
        state.prevTab = 'settings';
        state.tab = 'names';
        render();
      });
    }
    var sponsorButtons = root.querySelectorAll('[data-sponsor]');
    for (var sb = 0; sb < sponsorButtons.length; sb++) {
      sponsorButtons[sb].addEventListener('click', function (event) {
        openSponsorSheet(Number(event.currentTarget.getAttribute('data-sponsor')));
      });
    }
    var methodButtons = root.querySelectorAll('[data-method]');
    for (var m = 0; m < methodButtons.length; m++) {
      methodButtons[m].addEventListener('click', function (event) {
        var id = Number(event.currentTarget.getAttribute('data-method'));
        if (id === state.method) return;
        state.method = id;
        storeSet('method', id);
        state.schedule = [];
        render();
        loadSchedule().then(function () {
          render();
        });
      });
    }
    var genderButtons = root.querySelectorAll('[data-gender]');
    for (var g = 0; g < genderButtons.length; g++) {
      genderButtons[g].addEventListener('click', function (event) {
        var value = event.currentTarget.getAttribute('data-gender') === 'female' ? 'female' : 'male';
        if (value === state.gender) return;
        state.gender = value;
        storeSet('gender', value);
        render();
        toast(value === 'female' ? 'Выбрано: женский' : 'Выбрано: мужской');
      });
    }
    var notifToggle = document.getElementById('notifToggle');
    if (notifToggle) notifToggle.addEventListener('click', toggleNotifications);
    var timeInputs = root.querySelectorAll('[data-slot-index]');
    for (var t = 0; t < timeInputs.length; t++) {
      timeInputs[t].addEventListener('change', function (event) {
        var index = Number(event.currentTarget.getAttribute('data-slot-index'));
        var value = event.currentTarget.value || '';
        var parts = value.split(':');
        if (parts.length !== 2) return;
        var hour = Number(parts[0]);
        var minute = Number(parts[1]);
        if (isNaN(hour) || isNaN(minute)) return;
        var current = normalizeHadithSlots(state.hadithSlots);
        if (!current[index]) return;
        current[index] = { hour: hour, minute: minute };
        state.hadithSlots = current;
        storeSet('hadithSlots', current);
        scheduleNotifications();
      });
    }
    var removeButtons = root.querySelectorAll('[data-slot-remove]');
    for (var r = 0; r < removeButtons.length; r++) {
      removeButtons[r].addEventListener('click', function (event) {
        var index = Number(event.currentTarget.getAttribute('data-slot-remove'));
        var current = normalizeHadithSlots(state.hadithSlots);
        current.splice(index, 1);
        state.hadithSlots = current;
        storeSet('hadithSlots', current);
        scheduleNotifications();
        render();
      });
    }
    var addSlot = document.getElementById('addHadithSlotBtn');
    if (addSlot) {
      addSlot.addEventListener('click', function () {
        var current = normalizeHadithSlots(state.hadithSlots);
        var used = {};
        for (var j = 0; j < current.length; j++) {
          used[current[j].hour * 60 + current[j].minute] = true;
        }
        var free = 12 * 60;
        for (var hour = 0; hour < 24; hour++) {
          if (!used[hour * 60]) {
            free = hour * 60;
            break;
          }
        }
        current.push({ hour: Math.floor(free / 60), minute: free % 60 });
        state.hadithSlots = current;
        storeSet('hadithSlots', current);
        scheduleNotifications();
        render();
      });
    }
    var hadithFavToggle = document.getElementById('hadithFavToggle');
    if (hadithFavToggle) {
      hadithFavToggle.addEventListener('click', function () {
        state.hadithNotifFavOnly = !state.hadithNotifFavOnly;
        storeSet('hadithNotifFavOnly', state.hadithNotifFavOnly);
        scheduleNotifications();
        render();
      });
    }
    var tasbihReminderToggle = document.getElementById('tasbihReminderToggle');
    if (tasbihReminderToggle) {
      tasbihReminderToggle.addEventListener('click', function () {
        state.tasbihReminder = !state.tasbihReminder;
        storeSet('tasbihReminder', state.tasbihReminder);
        scheduleNotifications();
        render();
      });
    }
    var quranPlanReminderToggle = document.getElementById('quranPlanReminderToggle');
    if (quranPlanReminderToggle) {
      quranPlanReminderToggle.addEventListener('click', function () {
        state.quranPlanReminder = !state.quranPlanReminder;
        storeSet('quranPlanReminder', state.quranPlanReminder);
        scheduleNotifications();
        render();
      });
    }
    var quranPlanReminderTime = document.getElementById('quranPlanReminderTime');
    if (quranPlanReminderTime) {
      quranPlanReminderTime.addEventListener('change', function (event) {
        var parsed = parseClockValue(event.target.value);
        if (!parsed) return;
        state.quranPlanReminderTime = parsed;
        storeSet('quranPlanReminderTime', parsed);
        scheduleNotifications();
      });
    }
    var quranKahfReminderToggle = document.getElementById('quranKahfReminderToggle');
    if (quranKahfReminderToggle) {
      quranKahfReminderToggle.addEventListener('click', function () {
        state.quranKahfReminder = !state.quranKahfReminder;
        storeSet('quranKahfReminder', state.quranKahfReminder);
        scheduleNotifications();
        render();
      });
    }
    var exportBtn = document.getElementById('exportDataBtn');
    if (exportBtn) exportBtn.addEventListener('click', exportData);
    var adhanToggle = document.getElementById('adhanToggle');
    if (adhanToggle) {
      adhanToggle.addEventListener('click', function () {
        state.adhanEnabled = !state.adhanEnabled;
        storeSet('adhan', state.adhanEnabled);
        scheduleAdhan();
        render();
      });
    }
    var adhanPlayBtn = document.getElementById('adhanPlayBtn');
    if (adhanPlayBtn) {
      adhanPlayBtn.addEventListener('click', function () {
        var label = adhanPlayBtn.querySelector('span');
        var audio = ensureAdhanAudio();
        if (!audio.paused) {
          audio.pause();
          try { audio.currentTime = 0; } catch (e) {}
          if (label) label.textContent = 'Послушать';
          return;
        }
        if (label) label.textContent = 'Загрузка…';
        audio.muted = false;
        try { audio.currentTime = 0; } catch (e) {}
        function resetLabel() {
          if (label) label.textContent = 'Послушать';
        }
        function onEnded() {
          resetLabel();
          audio.removeEventListener('ended', onEnded);
        }
        audio.addEventListener('ended', onEnded);
        var promise = audio.play();
        if (promise && promise.then) {
          promise.then(function () {
            adhanUnlocked = true;
            if (label) label.textContent = 'Остановить';
          }).catch(function () {
            resetLabel();
            toast('Не удалось включить азан');
          });
        } else {
          adhanUnlocked = true;
          if (label) label.textContent = 'Остановить';
        }
      });
    }
    var importBtn = document.getElementById('importDataBtn');
    var importInput = document.getElementById('importDataInput');
    if (importBtn && importInput) {
      importBtn.addEventListener('click', function () {
        importInput.value = '';
        importInput.click();
      });
      importInput.addEventListener('change', function (event) {
        var file = event.target.files && event.target.files[0];
        if (file) importDataFromFile(file);
      });
    }
  }

  function exportData() {
    var data = {
      app: 'yahya-web',
      version: 1,
      savedAt: new Date().toISOString(),
      city: state.cityId,
      method: state.method,
      gender: state.gender || '',
      hadithFavs: getHadithFavs(),
      duaFavs: getDuaFavs(),
      tasbih: normalizeTasbih(state.tasbih),
      quranNotes: normalizeQuranNotes(state.quranNotes),
      quranReadingPlan: normalizeQuranReadingPlan(state.quranReadingPlan),
      quranBookmarks: normalizeQuranBookmarks(state.quranBookmarks),
      quranPlanReminder: !!state.quranPlanReminder,
      quranPlanReminderTime: normalizeClock(state.quranPlanReminderTime, 8),
      quranKhatm: normalizeQuranKhatm(state.quranKhatm),
      azkarNotif: !!state.azkarNotif,
      azkarMorning: normalizeClock(state.azkarMorning, 7),
      azkarEvening: normalizeClock(state.azkarEvening, 18),
      quranReciter: currentQuranReciter(),
      myDuas: normalizeMyDuas(state.myDuas),
      quranLearnedAyahs: normalizeQuranLearnedAyahs(state.quranLearnedAyahs)
    };
    try {
      var blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.href = url;
      link.download = 'yahya-backup.json';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      toast('Файл сохранён');
    } catch (e) {
      toast('Не удалось сохранить файл');
    }
  }

  function importDataFromFile(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var data = JSON.parse(String(reader.result || '{}'));
        if (!data || typeof data !== 'object') throw new Error('bad file');
        var reloadSchedule = false;
        if (typeof data.city === 'string') {
          for (var i = 0; i < CITIES.length; i++) {
            if (CITIES[i].id === data.city) {
              if (state.cityId !== data.city) reloadSchedule = true;
              state.cityId = data.city;
              storeSet('city', data.city);
              break;
            }
          }
        }
        if (typeof data.method === 'number') {
          for (var m = 0; m < METHODS.length; m++) {
            if (METHODS[m].id === data.method) {
              if (state.method !== data.method) reloadSchedule = true;
              state.method = data.method;
              storeSet('method', data.method);
              break;
            }
          }
        }
        if (data.gender === 'male' || data.gender === 'female') {
          state.gender = data.gender;
          storeSet('gender', data.gender);
        }
        if (Array.isArray(data.hadithFavs)) {
          var hadiths = [];
          for (var h = 0; h < data.hadithFavs.length; h++) {
            if (typeof data.hadithFavs[h] === 'string' && data.hadithFavs[h]) {
              hadiths.push(data.hadithFavs[h]);
            }
          }
          storeSet('hadithFavs', hadiths);
        }
        if (Array.isArray(data.duaFavs)) {
          var duas = [];
          for (var d = 0; d < data.duaFavs.length; d++) {
            if (typeof data.duaFavs[d] === 'string' && data.duaFavs[d]) {
              duas.push(data.duaFavs[d]);
            }
          }
          storeSet('duaFavs', duas);
        }
        if (data.tasbih && typeof data.tasbih === 'object') {
          state.tasbih = normalizeTasbih(data.tasbih);
          storeSet('tasbih', state.tasbih);
        }
        if (data.quranNotes && typeof data.quranNotes === 'object' && !Array.isArray(data.quranNotes)) {
          state.quranNotes = normalizeQuranNotes(data.quranNotes);
          storeSet('quranNotes', state.quranNotes);
        }
        if (data.quranReadingPlan && typeof data.quranReadingPlan === 'object' && !Array.isArray(data.quranReadingPlan)) {
          state.quranReadingPlan = normalizeQuranReadingPlan(data.quranReadingPlan);
          storeSet('quranReadingPlan', state.quranReadingPlan);
        }
        if (Array.isArray(data.quranBookmarks)) {
          state.quranBookmarks = normalizeQuranBookmarks(data.quranBookmarks);
          saveQuranBookmarks();
        }
        if (typeof data.quranPlanReminder === 'boolean') {
          state.quranPlanReminder = data.quranPlanReminder;
          storeSet('quranPlanReminder', state.quranPlanReminder);
        }
        if (data.quranPlanReminderTime && typeof data.quranPlanReminderTime === 'object') {
          var reminderHour = Number(data.quranPlanReminderTime.hour);
          var reminderMinute = Number(data.quranPlanReminderTime.minute);
          if (isFinite(reminderHour) && isFinite(reminderMinute) && reminderHour >= 0 && reminderHour <= 23 && reminderMinute >= 0 && reminderMinute <= 59) {
            state.quranPlanReminderTime = { hour: Math.floor(reminderHour), minute: Math.floor(reminderMinute) };
            storeSet('quranPlanReminderTime', state.quranPlanReminderTime);
          }
        }
        if (Array.isArray(data.quranKhatm)) {
          state.quranKhatm = normalizeQuranKhatm(data.quranKhatm);
          saveQuranKhatm();
        }
        if (typeof data.azkarNotif === 'boolean') {
          state.azkarNotif = data.azkarNotif;
          storeSet('azkarNotif', state.azkarNotif);
        }
        var importedAzkarMorning = parseClockObject(data.azkarMorning);
        if (importedAzkarMorning) {
          state.azkarMorning = importedAzkarMorning;
          storeSet('azkarMorning', state.azkarMorning);
        }
        var importedAzkarEvening = parseClockObject(data.azkarEvening);
        if (importedAzkarEvening) {
          state.azkarEvening = importedAzkarEvening;
          storeSet('azkarEvening', state.azkarEvening);
        }
        if (Array.isArray(data.myDuas)) {
          state.myDuas = normalizeMyDuas(data.myDuas);
          storeSet('myDuas', state.myDuas);
        }
        if (Array.isArray(data.quranLearnedAyahs)) {
          state.quranLearnedAyahs = normalizeQuranLearnedAyahs(data.quranLearnedAyahs);
          storeSet('quranLearnedAyahs', state.quranLearnedAyahs);
        }
        if (typeof data.quranReciter === 'string') {
          var importedReciterValid = false;
          for (var qr = 0; qr < QURAN_RECITERS.length; qr++) {
            if (QURAN_RECITERS[qr].id === data.quranReciter) {
              importedReciterValid = true;
              break;
            }
          }
          if (importedReciterValid) {
            state.quranReciter = data.quranReciter;
            storeSet('quranReciter', state.quranReciter);
          }
        }
        if (reloadSchedule) {
          state.schedule = [];
          render();
          loadSchedule().then(function () { render(); }).catch(function () {});
        } else {
          scheduleNotifications();
          render();
        }
        toast('Данные загружены');
      } catch (e) {
        toast('Не удалось загрузить файл');
      }
    };
    reader.onerror = function () {
      toast('Не удалось загрузить файл');
    };
    reader.readAsText(file);
  }

  function clearNotificationTimers() {
    for (var i = 0; i < notificationTimers.length; i++) {
      clearTimeout(notificationTimers[i]);
    }
    notificationTimers = [];
  }

  function scheduleNotifications() {
    clearNotificationTimers();
    if (!state.notifications) return;
    if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
    var now = Date.now();
    var city = currentCity();
    var scheduled = 0;
    for (var i = 0; i < state.schedule.length && scheduled < 10; i++) {
      var prayer = state.schedule[i];
      if (prayer.date <= now) continue;
      var delay = prayer.date - now;
      if (delay > 2140000000) continue;
      scheduled += 1;
      (function (item, wait) {
        var timer = setTimeout(function () {
          try {
            new Notification('Время намаза: ' + item.name, {
              body: city.name + ', ' + cityClock(city, item.date),
              icon: 'assets/logo.png'
            });
          } catch (e) {}
        }, wait + 500);
        notificationTimers.push(timer);
      })(prayer, delay);
    }

    var nowDate = new Date();
    var friday = new Date(nowDate.getFullYear(), nowDate.getMonth(), nowDate.getDate(), 13, 0, 0, 0);
    var daysUntilFriday = (5 - nowDate.getDay() + 7) % 7;
    friday.setDate(friday.getDate() + daysUntilFriday);
    if (friday.getTime() <= nowDate.getTime()) friday.setDate(friday.getDate() + 7);
    var fridayDelay = friday.getTime() - nowDate.getTime();
    if (fridayDelay > 0 && fridayDelay < 2140000000) {
      var fridayTimer = setTimeout(function () {
        try {
          new Notification('🤲 Пусть Аллах примет ваш намаз!', {
            body: 'Пятничная молитва — Джума. Сегодня лучший день для суры «Аль-Кахф» и салаватов.',
            icon: 'assets/logo.png'
          });
        } catch (e) {}
        scheduleNotifications();
      }, fridayDelay);
      notificationTimers.push(fridayTimer);
    }

    scheduleHadithNotifications(now);
    scheduleAzkarNotifications(now);
    scheduleTasbihNotifications(now);
    scheduleQuranPlanNotifications(now);
    scheduleKahfNotifications(now);
  }

  function scheduleKahfNotifications(now) {
    if (!state.quranKahfReminder) return;
    var base = new Date(now);
    var daysUntilFriday = (5 - base.getDay() + 7) % 7;
    var when = new Date(
      base.getFullYear(),
      base.getMonth(),
      base.getDate() + daysUntilFriday,
      9,
      0,
      0,
      0
    );
    if (when.getTime() <= now) when.setDate(when.getDate() + 7);
    var delay = when.getTime() - now;
    if (!(delay > 0 && delay < 2140000000)) return;
    var timer = setTimeout(function () {
      if (state.notifications && state.quranKahfReminder && typeof Notification !== 'undefined' && Notification.permission === 'granted') {
        try {
          var notification = new Notification('Сура «Аль-Кахф»', {
            body: 'Пятница — время прочитать суру «Аль-Кахф». Нажмите, чтобы открыть её.',
            icon: 'assets/logo.png'
          });
          notification.onclick = function () {
            try { window.focus(); } catch (e) {}
            try { notification.close(); } catch (e) {}
            state.tab = 'quran';
            openQuranSurah(18);
          };
        } catch (e) {}
      }
      scheduleNotifications();
    }, delay);
    notificationTimers.push(timer);
  }

  var quranPlanSchedulePending = false;

  function quranPlanReminderData() {
    if (!state.quranPlanReminder) return null;
    var plan = state.quranReadingPlan;
    if (!plan || !plan.configured) return null;
    var meta = findQuranSurahMeta(plan.surah);
    if (!meta) return null;
    var totalDays = syncQuranReadingPlan(meta);
    if (!(totalDays > 0)) return null;
    if (plan.completed.length >= totalDays) return null;
    var day = plan.day;
    if (!(day >= 1 && day <= totalDays)) return null;
    if (plan.completed.indexOf(day) !== -1) return null;
    var range = quranPlanRange(meta, plan.perDay, day);
    if (!(range.from > 0)) return null;
    return {
      title: 'План чтения Корана',
      body: 'День ' + day + ' из ' + totalDays + ' · ' + meta.name + ' · ' + quranPlanRangeLabel(range)
    };
  }

  function scheduleQuranPlanNotifications(now) {
    if (!state.quranPlanReminder) return;
    var plan = state.quranReadingPlan;
    if (!plan || !plan.configured) return;
    if (!state.quranSurahs || !state.quranSurahs.length) {
      if (!quranPlanSchedulePending) {
        quranPlanSchedulePending = true;
        loadQuranIndex().then(function () {
          quranPlanSchedulePending = false;
          if (!state.notifications || !state.quranPlanReminder) return;
          if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
          scheduleQuranPlanNotifications(Date.now());
        }).catch(function () {
          quranPlanSchedulePending = false;
        });
      }
      return;
    }
    if (!quranPlanReminderData()) return;
    var time = state.quranPlanReminderTime;
    var base = new Date(now);
    for (var dayOffset = 0; dayOffset < 2; dayOffset++) {
      var when = new Date(
        base.getFullYear(),
        base.getMonth(),
        base.getDate() + dayOffset,
        time.hour,
        time.minute,
        0,
        0
      );
      if (when.getTime() <= now) continue;
      var delay = when.getTime() - now;
      if (delay > 2140000000) continue;
      var timer = setTimeout(function () {
        if (state.notifications && typeof Notification !== 'undefined' && Notification.permission === 'granted') {
          var info = quranPlanReminderData();
          if (info) {
            try {
              var notification = new Notification(info.title, {
                body: info.body,
                icon: 'assets/logo.png'
              });
              notification.onclick = function () {
                try { window.focus(); } catch (e) {}
                try { notification.close(); } catch (e) {}
                state.quranSurah = null;
                state.quranAyah = null;
                state.tab = 'quranplan';
                render();
              };
            } catch (e) {}
          }
        }
        scheduleNotifications();
      }, delay);
      notificationTimers.push(timer);
    }
  }

  function scheduleTasbihNotifications(now) {
    if (!state.tasbihReminder) return;
    var city = currentCity();
    var scheduled = 0;
    for (var i = 0; i < state.schedule.length && scheduled < 10; i++) {
      var prayer = state.schedule[i];
      var when = prayer.date + 10 * 60000;
      if (when <= now) continue;
      var delay = when - now;
      if (delay > 2140000000) continue;
      scheduled += 1;
      (function (item, wait) {
        var timer = setTimeout(function () {
          try {
            var notification = new Notification('Время тасбиха после намаза', {
              body: 'После намаза ' + item.name + ' · ' + city.name,
              icon: 'assets/logo.png'
            });
            notification.onclick = function () {
              try { window.focus(); } catch (e) {}
              try { notification.close(); } catch (e) {}
              state.tab = 'tasbih';
              render();
            };
          } catch (e) {}
          scheduleNotifications();
        }, wait);
        notificationTimers.push(timer);
      })(prayer, delay);
    }
  }

  function scheduleAzkarNotifications(now) {
    if (!state.azkarNotif) return;
    var slots = [
      {
        hour: state.azkarMorning.hour,
        minute: state.azkarMorning.minute,
        title: 'Азкары утра',
        body: 'Пора читать утренние азкары — с транскрипцией и счётчиком.'
      },
      {
        hour: state.azkarEvening.hour,
        minute: state.azkarEvening.minute,
        title: 'Азкары вечера',
        body: 'Пора читать вечерние азкары — с транскрипцией и счётчиком.'
      }
    ];
    var base = new Date(now);
    for (var dayOffset = 0; dayOffset < 2; dayOffset++) {
      for (var s = 0; s < slots.length; s++) {
        var slot = slots[s];
        var when = new Date(
          base.getFullYear(),
          base.getMonth(),
          base.getDate() + dayOffset,
          slot.hour,
          slot.minute,
          0,
          0
        );
        if (when.getTime() <= now) continue;
        var delay = when.getTime() - now;
        if (delay > 2140000000) continue;
        (function (title, body, wait) {
          var timer = setTimeout(function () {
            try {
              new Notification(title, {
                body: body,
                icon: 'assets/logo.png'
              });
            } catch (e) {}
            scheduleNotifications();
          }, wait);
          notificationTimers.push(timer);
        })(slot.title, slot.body, delay);
      }
    }
  }

  function scheduleHadithNotifications(now) {
    var slots = normalizeHadithSlots(state.hadithSlots);
    if (!slots.length || !state.hadiths.length) return;
    var pool = state.hadiths.slice();
    if (state.hadithNotifFavOnly) {
      var favs = getHadithFavs();
      var chosen = state.hadiths.filter(function (item) {
        return favs.indexOf(item) !== -1;
      });
      if (chosen.length) pool = chosen;
    }
    if (!pool.length) return;
    var sorted = slots.slice().sort(function (a, b) {
      return (a.hour * 60 + a.minute) - (b.hour * 60 + b.minute);
    });
    var base = new Date(now);
    var startOfYear = new Date(base.getFullYear(), 0, 0);
    var dayNumber = Math.floor((base.getTime() - startOfYear.getTime()) / 86400000) || 1;
    var index = (dayNumber * sorted.length) % pool.length;
    for (var dayOffset = 0; dayOffset < 2; dayOffset++) {
      for (var s = 0; s < sorted.length; s++) {
        var slot = sorted[s];
        var when = new Date(
          base.getFullYear(),
          base.getMonth(),
          base.getDate() + dayOffset,
          slot.hour,
          slot.minute,
          0,
          0
        );
        if (when.getTime() <= now) {
          index += 1;
          continue;
        }
        var delay = when.getTime() - now;
        if (delay > 2140000000) {
          index += 1;
          continue;
        }
        var text = pool[index % pool.length];
        index += 1;
        (function (hadithText, wait) {
          var timer = setTimeout(function () {
            try {
              new Notification('Хадис из «Сахих аль-Бухари»', {
                body: hadithText,
                icon: 'assets/logo.png'
              });
            } catch (e) {}
            scheduleNotifications();
          }, wait);
          notificationTimers.push(timer);
        })(text, delay);
      }
    }
  }

  var adhanTimers = [];
  var adhanAudio = null;
  var adhanUnlocked = false;

  function clearAdhanTimers() {
    for (var i = 0; i < adhanTimers.length; i++) {
      clearTimeout(adhanTimers[i]);
    }
    adhanTimers = [];
  }

  function ensureAdhanAudio() {
    if (!adhanAudio) {
      adhanAudio = new Audio();
      adhanAudio.preload = 'auto';
      adhanAudio.src = 'assets/adhan.mp3';
      adhanAudio.load();
    }
    return adhanAudio;
  }

  function playAdhan() {
    try {
      var audio = ensureAdhanAudio();
      audio.muted = false;
      try { audio.currentTime = 0; } catch (e) {}
      var promise = audio.play();
      if (promise && promise.then) {
        promise.then(function () { adhanUnlocked = true; }).catch(function () {});
      } else {
        adhanUnlocked = true;
      }
    } catch (e) {}
  }

  function unlockAdhanAudio(event) {
    if (adhanUnlocked) return;
    if (event && event.target && event.target.closest && event.target.closest('#adhanPlayBtn')) return;
    try {
      var audio = ensureAdhanAudio();
      audio.muted = true;
      var promise = audio.play();
      if (promise && promise.then) {
        promise.then(function () {
          adhanUnlocked = true;
          if (audio.muted) {
            audio.pause();
            try { audio.currentTime = 0; } catch (e) {}
          }
          audio.muted = false;
        }).catch(function () {
          audio.muted = false;
        });
      } else {
        adhanUnlocked = true;
        audio.pause();
        try { audio.currentTime = 0; } catch (e) {}
        audio.muted = false;
      }
    } catch (e) {}
  }

  function scheduleAdhan() {
    clearAdhanTimers();
    if (!state.adhanEnabled) return;
    var now = Date.now();
    var scheduled = 0;
    for (var i = 0; i < state.schedule.length && scheduled < 12; i++) {
      var prayer = state.schedule[i];
      if (prayer.date <= now) continue;
      var delay = prayer.date - now;
      if (delay > 2140000000) continue;
      scheduled += 1;
      (function (wait) {
        var timer = setTimeout(function () {
          playAdhan();
          scheduleAdhan();
        }, wait);
        adhanTimers.push(timer);
      })(delay);
    }
  }

  function toggleNotifications() {
    if (typeof Notification === 'undefined') {
      toast('Уведомления не поддерживаются');
      return;
    }
    if (state.notifications) {
      state.notifications = false;
      storeSet('notifications', false);
      clearNotificationTimers();
      render();
      return;
    }
    var request = Notification.permission === 'granted'
      ? Promise.resolve('granted')
      : Notification.requestPermission();
    request.then(function (permission) {
      if (permission !== 'granted') {
        toast('Разрешите уведомления в настройках браузера');
        return;
      }
      state.notifications = true;
      storeSet('notifications', true);
      scheduleNotifications();
      render();
    }).catch(function () {
      toast('Не удалось включить уведомления');
    });
  }

  // MARK: - City sheet

  function distanceKm(lat1, lon1, lat2, lon2) {
    var rad = Math.PI / 180;
    var r = 6371;
    var dLat = (lat2 - lat1) * rad;
    var dLon = (lon2 - lon1) * rad;
    var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * rad) * Math.cos(lat2 * rad) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 2 * r * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function nearestCity(lat, lon) {
    var best = null;
    var bestDistance = Infinity;
    for (var i = 0; i < CITIES.length; i++) {
      var distance = distanceKm(lat, lon, CITIES[i].lat, CITIES[i].lon);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = CITIES[i];
      }
    }
    return best;
  }

  function locateNearestCity() {
    if (!navigator.geolocation) {
      toast('Геолокация недоступна');
      return;
    }
    var button = document.getElementById('locateCityBtn');
    if (button) {
      button.disabled = true;
      button.textContent = 'Определяю…';
    }
    function restore() {
      if (button) {
        button.disabled = false;
        button.textContent = 'Определить местоположение';
      }
    }
    navigator.geolocation.getCurrentPosition(function (position) {
      restore();
      var city = nearestCity(position.coords.latitude, position.coords.longitude);
      if (!city) {
        toast('Не удалось определить город');
        return;
      }
      selectCity(city.id);
      toast('Город: ' + city.name);
    }, function () {
      restore();
      toast('Не удалось определить местоположение');
    }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 600000 });
  }

  function renderCityList() {
    var list = document.getElementById('cityList');
    var search = document.getElementById('citySearch');
    if (!list) return;
    var query = norm(search ? search.value : '');
    var html = '';
    for (var i = 0; i < CITIES.length; i++) {
      var city = CITIES[i];
      if (query && norm(city.name).indexOf(query) === -1) continue;
      html += '<button type="button" class="city-option' + (city.id === state.cityId ? ' selected' : '') +
        '" data-city="' + city.id + '">' + esc(city.name) + '</button>';
    }
    if (!html) html = '<div class="empty">Город не найден</div>';
    list.innerHTML = html;
    var options = list.querySelectorAll('[data-city]');
    for (var j = 0; j < options.length; j++) {
      options[j].addEventListener('click', function (event) {
        selectCity(event.currentTarget.getAttribute('data-city'));
      });
    }
  }

  function selectCity(cityId) {
    for (var i = 0; i < CITIES.length; i++) {
      if (CITIES[i].id === cityId) {
        state.cityId = cityId;
        storeSet('city', cityId);
        break;
      }
    }
    closeCitySheet();
    state.schedule = [];
    render();
    loadSchedule().then(function () {
      render();
    });
  }

  function openCitySheet() {
    var sheet = document.getElementById('sheet');
    if (!sheet) return;
    sheet.hidden = false;
    var search = document.getElementById('citySearch');
    if (search) search.value = '';
    renderCityList();
    if (search) search.focus();
  }

  function closeCitySheet() {
    var sheet = document.getElementById('sheet');
    if (sheet) sheet.hidden = true;
  }

  // MARK: - Sponsor sheet

  function sponsorLinksHtml(sponsor) {
    if (!sponsor || !Array.isArray(sponsor.links)) return '';
    var html = '';
    for (var i = 0; i < sponsor.links.length; i++) {
      var link = sponsor.links[i];
      if (!link || !link.url) continue;
      var title = link.title || 'Ссылка';
      var lower = title.toLowerCase();
      var icon = null;
      var cls = '';
      if (lower.indexOf('instagram') !== -1) {
        icon = ICONS.instagram;
        cls = ' sponsor-instagram';
      } else if (lower.indexOf('whatsapp') !== -1) {
        icon = ICONS.whatsapp;
        cls = ' sponsor-whatsapp';
      }
      if (icon) {
        html += '<a class="sponsor-icon-link' + cls + '" href="' + esc(link.url) + '" target="_blank" rel="noopener" aria-label="' +
          esc(title) + '">' + icon + '</a>';
      } else {
        html += '<a class="btn small" href="' + esc(link.url) + '" target="_blank" rel="noopener">' +
          esc(title) + '</a>';
      }
    }
    return html;
  }

  function openSponsorSheet(index) {
    var sponsor = state.sponsors[index];
    if (!sponsor) return;
    var sheet = document.getElementById('sponsorSheet');
    var title = document.getElementById('sponsorSheetTitle');
    var body = document.getElementById('sponsorSheetBody');
    if (!sheet || !body) return;
    if (title) title.textContent = sponsor.name;
    var html = '';
    if (sponsor.phone) {
      var tel = String(sponsor.phone).replace(/[^+\d]/g, '');
      html += '<div class="sponsor-detail-row">' +
        '<span class="sponsor-detail-label">Телефон</span>' +
        '<a class="sponsor-detail-value" href="tel:' + esc(tel) + '">' + esc(sponsor.phone) + '</a>' +
      '</div>';
    }
    if (sponsor.address) {
      html += '<div class="sponsor-detail-row">' +
        '<span class="sponsor-detail-label">Адрес</span>' +
        '<span class="sponsor-detail-value">' + esc(sponsor.address) + '</span>' +
      '</div>';
    }
    var linksHtml = sponsorLinksHtml(sponsor);
    if (linksHtml) {
      html += '<div class="sponsor-detail-row">' +
        '<span class="sponsor-detail-label">Написать</span>' +
        '<div class="sponsor-links">' + linksHtml + '</div>' +
      '</div>';
    }
    body.innerHTML = html || '<p class="hint">Пока нет подробностей</p>';
    sheet.hidden = false;
  }

  function closeSponsorSheet() {
    var sheet = document.getElementById('sponsorSheet');
    if (sheet) sheet.hidden = true;
  }

  // MARK: - Data and boot

  function fetchJson(path, fallback) {
    return fetch(path)
      .then(function (res) {
        if (!res.ok) throw new Error('bad status');
        return res.json();
      })
      .catch(function () {
        return fallback;
      });
  }

  function loadContentData() {
    return Promise.all([
      fetchJson('data/hadiths.json', FALLBACK_HADITHS),
      fetchJson('data/hadith_extras.json', []),
      fetchJson('data/duas.json', []),
      fetchJson('data/names.json', []),
      fetchJson('data/sponsors.json', FALLBACK_SPONSORS),
      fetchJson('data/azkar.json', [])
    ]).then(function (results) {
      var hadiths = results[0];
      state.hadiths = Array.isArray(hadiths)
        ? hadiths.filter(function (item) { return typeof item === 'string' && item.trim(); })
        : FALLBACK_HADITHS.slice();
      var extras = results[1];
      var map = {};
      if (Array.isArray(extras)) {
        extras.forEach(function (item) {
          if (item && typeof item.index === 'number' && item.arabic && item.transcription) {
            map[item.index] = item;
          }
        });
      }
      state.extras = map;
      var duas = results[2];
      state.duas = Array.isArray(duas) ? duas : [];
      var names = results[3];
      state.names = Array.isArray(names) ? names.filter(function (item) {
        return item && Number(item.n) > 0 && item.name;
      }) : [];
      var sponsors = results[4];
      if (Array.isArray(sponsors)) {
        state.sponsors = sponsors.filter(function (item) {
          return item && typeof item.name === 'string' && item.name && Array.isArray(item.links);
        });
      }
      var azkars = results[5];
      state.azkars = Array.isArray(azkars) ? azkars.filter(function (item) {
        return item && typeof item.id === 'string' && item.id && item.arabic && item.transcription && Number(item.count) > 0;
      }).map(function (item) {
        return {
          id: item.id,
          period: item.period === 'morning' || item.period === 'evening' ? item.period : 'both',
          title: item.title || 'Зикр',
          arabic: item.arabic,
          transcription: item.transcription,
          translation: item.translation || '',
          count: Math.max(1, Math.floor(Number(item.count) || 1)),
          source: item.source || ''
        };
      }) : [];
    });
  }

  function bindUI() {
    var tabs = document.querySelectorAll('#tabbar .tab');
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener('click', function (event) {
        var tab = event.currentTarget.getAttribute('data-tab');
        if (!tab || tab === state.tab) return;
        state.tab = tab;
        render();
      });
    }
    var cityButton = document.getElementById('cityButton');
    if (cityButton) cityButton.addEventListener('click', openCitySheet);
    var brandName = document.querySelector('.brand-name');
    var brandLogo = document.querySelector('.brand-logo');
    var brandHome = function (event) {
      if (event) event.preventDefault();
      window.location.reload();
    };
    if (brandName) {
      brandName.setAttribute('role', 'button');
      brandName.setAttribute('tabindex', '0');
      brandName.addEventListener('click', brandHome);
      brandName.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') brandHome(event);
      });
    }
    if (brandLogo) {
      brandLogo.setAttribute('role', 'button');
      brandLogo.setAttribute('tabindex', '0');
      brandLogo.addEventListener('click', brandHome);
      brandLogo.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') brandHome(event);
      });
    }
    var settingsButton = document.getElementById('settingsButton');
    if (settingsButton) {
      settingsButton.addEventListener('click', function () {
        if (state.tab === 'settings') {
          state.tab = state.prevTab || 'prayer';
        } else {
          state.prevTab = state.tab;
          state.tab = 'settings';
        }
        render();
      });
    }
    var favoritesButton = document.getElementById('favoritesButton');
    if (favoritesButton) {
      favoritesButton.addEventListener('click', function () {
        if (state.tab === 'favorites') {
          state.tab = state.prevTab || 'prayer';
        } else {
          state.prevTab = state.tab;
          state.tab = 'favorites';
        }
        render();
      });
    }
    var closeSheet = document.getElementById('closeSheet');
    if (closeSheet) closeSheet.addEventListener('click', closeCitySheet);
    var sheet = document.getElementById('sheet');
    if (sheet) {
      sheet.addEventListener('click', function (event) {
        if (event.target === sheet) closeCitySheet();
      });
    }
    var search = document.getElementById('citySearch');
    if (search) search.addEventListener('input', renderCityList);
    var locateBtn = document.getElementById('locateCityBtn');
    if (locateBtn) locateBtn.addEventListener('click', locateNearestCity);

    var closeMosque = document.getElementById('closeMosqueSheet');
    if (closeMosque) closeMosque.addEventListener('click', closeMosqueSheet);
    var mosqueSheet = document.getElementById('mosqueSheet');
    if (mosqueSheet) {
      mosqueSheet.addEventListener('click', function (event) {
        if (event.target === mosqueSheet) closeMosqueSheet();
      });
    }
    var closeSponsor = document.getElementById('closeSponsorSheet');
    if (closeSponsor) closeSponsor.addEventListener('click', closeSponsorSheet);
    var sponsorSheet = document.getElementById('sponsorSheet');
    if (sponsorSheet) {
      sponsorSheet.addEventListener('click', function (event) {
        if (event.target === sponsorSheet) closeSponsorSheet();
      });
    }
    var addMosqueBtn = document.getElementById('addMosqueBtn');
    if (addMosqueBtn) {
      addMosqueBtn.addEventListener('click', function () {
        var form = document.getElementById('mosqueAddForm');
        var cityInput = document.getElementById('mosqueCityInput');
        var nameInput = document.getElementById('mosqueNameInput');
        var addrInput = document.getElementById('mosqueAddressInput');
        if (form) form.hidden = false;
        addMosqueBtn.hidden = true;
        if (cityInput) cityInput.value = currentCity().name;
        if (nameInput) nameInput.value = '';
        if (addrInput) addrInput.value = '';
        if (nameInput) nameInput.focus();
      });
    }
    var cancelMosque = document.getElementById('cancelMosqueBtn');
    if (cancelMosque) {
      cancelMosque.addEventListener('click', function () {
        var form = document.getElementById('mosqueAddForm');
        if (form) form.hidden = true;
        var addBtn = document.getElementById('addMosqueBtn');
        if (addBtn) addBtn.hidden = false;
      });
    }
    var saveMosque = document.getElementById('saveMosqueBtn');
    if (saveMosque) saveMosque.addEventListener('click', saveNewMosque);

    state.ticker = setInterval(updateCountdown, 1000);
  }

  function updateServiceWorker() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistration().then(function (reg) {
        if (reg && reg.update) reg.update().catch(function () {});
      }).catch(function () {});
    }
  }

  function checkForUpdate() {
    if (navigator.onLine === false) return;
    fetch('app.js?check=' + Date.now(), { cache: 'no-store' })
      .then(function (res) {
        if (!res.ok) throw new Error('bad status');
        return res.text();
      })
      .then(function (text) {
        var hash = 0;
        for (var i = 0; i < text.length; i++) {
          hash = ((hash << 5) - hash + text.charCodeAt(i)) | 0;
        }
        var stored = storeGet('appHash', null);
        if (stored === null) {
          storeSet('appHash', hash);
          return;
        }
        if (stored !== hash) {
          storeSet('appHash', hash);
          window.location.reload();
        }
      })
      .catch(function () {});
  }

  function initScrollTopButton() {
    var btn = document.getElementById('scrollTopBtn');
    if (!btn) return;
    var ticking = false;
    function update() {
      ticking = false;
      var y = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
      var show = y > 360;
      btn.classList.toggle('show', show);
      btn.setAttribute('aria-hidden', show ? 'false' : 'true');
      btn.setAttribute('tabindex', show ? '0' : '-1');
    }
    function onScroll() {
      if (ticking) return;
      ticking = true;
      if (window.requestAnimationFrame) window.requestAnimationFrame(update);
      else update();
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    btn.addEventListener('click', function () {
      try {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (e) {
        window.scrollTo(0, 0);
      }
    });
    update();
  }

  function boot() {
    bindUI();
    initScrollTopButton();
    render();
    document.addEventListener('click', unlockAdhanAudio, { once: true, capture: true });
    document.addEventListener('touchstart', unlockAdhanAudio, { once: true, capture: true, passive: true });
    if ('serviceWorker' in navigator) {
      var hadController = !!navigator.serviceWorker.controller;
      var reloaded = false;
      navigator.serviceWorker.addEventListener('controllerchange', function () {
        if (hadController && !reloaded) {
          reloaded = true;
          window.location.reload();
        }
      });
      navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(function (reg) {
        if (reg && reg.update) reg.update().catch(function () {});
      }).catch(function () {});
    }
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') {
        checkForUpdate();
        updateServiceWorker();
      }
    });
    window.addEventListener('pageshow', function () { checkForUpdate(); });
    window.addEventListener('focus', function () { checkForUpdate(); });
    window.addEventListener('online', function () {
      checkForUpdate();
      updateServiceWorker();
    });
    setInterval(function () {
      if (document.visibilityState === 'visible') checkForUpdate();
    }, 120000);
    checkForUpdate();
    window.addEventListener('online', function () {
      loadSchedule().then(function () {
        render();
      }).catch(function () {});
    });
    loadContentData().then(function () {
      render();
    });
    loadSchedule().then(function () {
      render();
    }).catch(function () {
      render();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
