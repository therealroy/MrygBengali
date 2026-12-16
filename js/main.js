/* ==========================================================================
   MRYG বাংলা — main.js
   Vanilla JS, no dependencies besides Bootstrap's bundle.
     1. Data        — dummy content (swap for API responses later)
     2. Helpers     — Bengali digits/dates, time-ago, escaping
     3. Templates   — card markup builders
     4. Renderers   — home, sidebar, article, category
     5. Behaviour   — theme, sticky nav, ticker, scrollers, live refresh …
     6. Init
   ========================================================================== */
(function () {
  'use strict';

  /* ======================================================================
     1. DATA
     Each array has the shape an API would return. To go live, replace an
     array with a fetch() result and call the matching renderer.
     ====================================================================== */

  /** Category slug → Bengali label */
  const CATEGORIES = {
    rajya: 'রাজ্য', kolkata: 'কলকাতা', desh: 'দেশ', bidesh: 'বিদেশ',
    khela: 'খেলা', binodon: 'বিনোদন', byabsa: 'ব্যবসা', lifestyle: 'লাইফস্টাইল',
    projukti: 'প্রযুক্তি', video: 'ভিডিও', photo: 'ফটো',
    shiksha: 'শিক্ষা', swasthya: 'স্বাস্থ্য', jyotish: 'জ্যোতিষ',
    chakri: 'চাকরি', dharma: 'ধর্ম', webstory: 'ওয়েব স্টোরি'
  };
  /** Icon per section (category page banner); matches the homepage section headings */
  const CAT_ICONS = {
    rajya: 'bi-map', kolkata: 'bi-buildings', desh: 'bi-flag', bidesh: 'bi-globe2',
    khela: 'bi-trophy', binodon: 'bi-film', byabsa: 'bi-currency-rupee', lifestyle: 'bi-stars',
    projukti: 'bi-cpu', video: 'bi-play-btn-fill', photo: 'bi-camera-fill',
    shiksha: 'bi-mortarboard', swasthya: 'bi-heart-pulse', jyotish: 'bi-moon-stars',
    chakri: 'bi-briefcase', dharma: 'bi-flower1', webstory: 'bi-phone'
  };
  /** Categories shown as chips on the category page */
  const MAIN_CATS = ['rajya', 'kolkata', 'desh', 'bidesh', 'khela', 'binodon', 'byabsa', 'projukti', 'lifestyle'];

  /** Placeholder image, stable per seed */
  const img = (seed, w = 800, h = 450) => `https://picsum.photos/seed/mryg${seed}/${w}/${h}`;

  /**
   * News items. `time` = minutes since publishing (an API would send an ISO
   * date; see `ts` below). `featured` items fill the homepage hero.
   */
  const NEWS = [
    // রাজ্য
    { id: 1,  category: 'rajya', title: 'রাজ্যে নতুন শিল্পনীতি ঘোষণা, কর্মসংস্থানের বড় সুযোগ তৈরির আশ্বাস', image: img(1), time: 4, featured: true,
      excerpt: 'নতুন নীতিতে ছোট ও মাঝারি শিল্পে বিশেষ ছাড়, জেলায় জেলায় শিল্পতালুক গড়ার পরিকল্পনা। আগামী তিন বছরে কয়েক লক্ষ কর্মসংস্থানের লক্ষ্য।' },
    { id: 2,  category: 'rajya', title: 'উত্তরবঙ্গে টানা বৃষ্টি, একাধিক জেলায় জারি সতর্কতা', image: img(2), time: 48 },
    { id: 3,  category: 'rajya', title: 'পঞ্চায়েত স্তরে ডিজিটাল পরিষেবা চালু, উপকৃত হবেন লক্ষাধিক মানুষ', image: img(3), time: 130 },
    { id: 4,  category: 'rajya', title: 'সুন্দরবনে নতুন পর্যটন প্রকল্পের শিলান্যাস', image: img(4), time: 260 },
    { id: 5,  category: 'rajya', title: 'রাজ্যের স্কুলগুলিতে শীতের ছুটির তালিকা প্রকাশ', image: img(5), time: 400 },
    // কলকাতা
    { id: 6,  category: 'kolkata', title: 'মেট্রোর নতুন রুটে পরীক্ষামূলক যাত্রা শুরু, খুশি নিত্যযাত্রীরা', image: img(6), time: 12, featured: true },
    { id: 7,  category: 'kolkata', title: 'বড়দিনের আগে আলোয় সাজছে পার্ক স্ট্রিট', image: img(7), time: 75 },
    { id: 8,  category: 'kolkata', title: 'শহরে বাড়ছে শীতের আমেজ, পারদ নামল ১৪ ডিগ্রিতে', image: img(8), time: 190 },
    { id: 9,  category: 'kolkata', title: 'কলকাতা বইমেলার প্রস্তুতি তুঙ্গে, ঘোষণা হল এবারের থিম দেশ', image: img(9), time: 320 },
    // দেশ
    { id: 10, category: 'desh', title: 'সংসদের শীতকালীন অধিবেশনে পেশ হল গুরুত্বপূর্ণ বিল', image: img(10), time: 20, featured: true },
    { id: 11, category: 'desh', title: 'দেশজুড়ে চালু হচ্ছে আরও দশটি দ্রুতগতির ট্রেন', image: img(11), time: 95 },
    { id: 12, category: 'desh', title: 'কৃষকদের জন্য নতুন সহায়তা প্রকল্প ঘোষণা কেন্দ্রের', image: img(12), time: 150 },
    { id: 13, category: 'desh', title: 'উত্তর ভারতে ঘন কুয়াশা, বিঘ্নিত বিমান ও রেল চলাচল', image: img(13), time: 300 },
    { id: 14, category: 'desh', title: 'মহাকাশ গবেষণায় নতুন সাফল্য, সফল উপগ্রহ উৎক্ষেপণ', image: img(14), time: 520 },
    // বিদেশ
    { id: 15, category: 'bidesh', title: 'জলবায়ু সম্মেলনে ঐকমত্যে পৌঁছল বিশ্বের শীর্ষ দেশগুলি', image: img(15), time: 33 },
    { id: 16, category: 'bidesh', title: 'ইউরোপে তীব্র তুষারপাত, জনজীবন বিপর্যস্ত', image: img(16), time: 110 },
    { id: 17, category: 'bidesh', title: 'আন্তর্জাতিক বাণিজ্য চুক্তি নিয়ে আলোচনা চূড়ান্ত পর্যায়ে', image: img(17), time: 240 },
    { id: 18, category: 'bidesh', title: 'দক্ষিণ-পূর্ব এশিয়ায় মৃদু ভূমিকম্প, ক্ষয়ক্ষতির খবর নেই', image: img(18), time: 610 },
    // খেলা
    { id: 19, category: 'khela', title: 'শেষ ওভারে রুদ্ধশ্বাস জয়, সিরিজে এগিয়ে গেল ভারত', image: img(19), time: 8, featured: true },
    { id: 20, category: 'khela', title: 'ডার্বির আগে চাঙ্গা দুই প্রধানের শিবির', image: img(20), time: 60 },
    { id: 21, category: 'khela', title: 'জাতীয় প্রস্তুতি শিবিরে ডাক পেলেন রাজ্যের তিন অ্যাথলিট', image: img(21), time: 170 },
    { id: 22, category: 'khela', title: 'টেনিসে নতুন ইতিহাস, প্রথমবার ফাইনালে বাঙালি তরুণী', image: img(22), time: 350 },
    { id: 23, category: 'khela', title: 'ক্রিকেটে নতুন নির্বাচক কমিটি ঘোষণা', image: img(23), time: 700 },
    // বিনোদন
    { id: 24, category: 'binodon', title: 'বড়দিনে মুক্তি পাচ্ছে বছরের সবচেয়ে প্রতীক্ষিত বাংলা ছবি', image: img(24, 600, 800), time: 25 },
    { id: 25, category: 'binodon', title: 'আন্তর্জাতিক চলচ্চিত্র উৎসবে পুরস্কৃত বাঙালি পরিচালক', image: img(25, 600, 800), time: 88 },
    { id: 26, category: 'binodon', title: 'নতুন ওয়েব সিরিজের ট্রেলার প্রকাশ, সোশ্যাল মিডিয়ায় ঝড়', image: img(26, 600, 800), time: 210 },
    { id: 27, category: 'binodon', title: 'সঙ্গীতমেলায় মাতলেন শহরের তরুণ শিল্পীরা', image: img(27, 600, 800), time: 380 },
    { id: 28, category: 'binodon', title: 'জনপ্রিয় ধারাবাহিকে আসছে বড় চমক', image: img(28, 600, 800), time: 800 },
    // ব্যবসা
    { id: 29, category: 'byabsa', title: 'শেয়ার বাজারে রেকর্ড উত্থান, সূচক ছুঁল নতুন উচ্চতা', image: img(29), time: 40,
      excerpt: 'বিদেশি লগ্নির জোরে দিনভর ঊর্ধ্বমুখী বাজার। ব্যাঙ্ক ও তথ্যপ্রযুক্তি সংস্থার শেয়ারে সবচেয়ে বেশি লাভ।' },
    { id: 30, category: 'byabsa', title: 'সোনার দামে বড় পতন, বিয়ের মরসুমে স্বস্তি ক্রেতাদের', image: img(30), time: 125 },
    { id: 31, category: 'byabsa', title: 'স্টার্টআপে বিনিয়োগ বাড়ছে, এগিয়ে পূর্ব ভারত', image: img(31), time: 280 },
    { id: 32, category: 'byabsa', title: 'পেট্রোল-ডিজেলের দাম অপরিবর্তিত, জানাল তেল সংস্থাগুলি', image: img(32), time: 450 },
    { id: 33, category: 'byabsa', title: 'সুদের হার নিয়ে নতুন সিদ্ধান্ত শীর্ষ ব্যাঙ্কের', image: img(33), time: 900 },
    // প্রযুক্তি
    { id: 34, category: 'projukti', title: 'বাজারে এল নতুন স্মার্টফোন, জেনে নিন দাম ও ফিচার', image: img(34), time: 55,
      excerpt: 'উন্নত ক্যামেরা, দীর্ঘস্থায়ী ব্যাটারি আর দ্রুত চার্জিং — মাঝারি বাজেটে কতটা টেক্কা দিতে পারবে নতুন ফোনটি?' },
    { id: 35, category: 'projukti', title: 'কৃত্রিম বুদ্ধিমত্তায় বদলাচ্ছে কাজের ধরন, বলছে সমীক্ষা', image: img(35), time: 140 },
    { id: 36, category: 'projukti', title: '৫জি পরিষেবা এবার রাজ্যের প্রত্যন্ত গ্রামেও', image: img(36), time: 330 },
    { id: 37, category: 'projukti', title: 'সাইবার প্রতারণা থেকে বাঁচতে মেনে চলুন এই নিয়মগুলি', image: img(37), time: 480 },
    { id: 38, category: 'projukti', title: 'বৈদ্যুতিক গাড়ির চাহিদা বাড়ছে, শহরে নতুন চার্জিং স্টেশন', image: img(38), time: 1000 },
    // লাইফস্টাইল
    { id: 39, category: 'lifestyle', title: 'শীতে ত্বকের যত্নে ঘরোয়া পাঁচটি উপায়', image: img(39), time: 70 },
    { id: 40, category: 'lifestyle', title: 'বড়দিনের কেক বাড়িতেই বানান সহজ রেসিপিতে', image: img(40), time: 160 },
    { id: 41, category: 'lifestyle', title: 'সপ্তাহান্তে ঘুরে আসুন শহরের কাছের এই জায়গাগুলি থেকে', image: img(41), time: 360 },
    { id: 42, category: 'lifestyle', title: 'সুস্থ থাকতে রোজের খাদ্যতালিকায় রাখুন এই খাবারগুলি', image: img(42), time: 560 },
    { id: 43, category: 'lifestyle', title: 'মানসিক চাপ কমাতে যোগব্যায়ামের সহজ কৌশল', image: img(43), time: 1440 }
  ];

  // Derived fields an API would normally send: publish timestamp + view count
  const LOADED_AT = Date.now();
  NEWS.forEach(n => {
    n.ts = LOADED_AT - n.time * 60000;
    if (n.views == null) n.views = (n.id * 7919) % 90000 + 1000;
  });

  const DEFAULT_EXCERPT = 'ঘটনার বিস্তারিত তুলে ধরলেন আমাদের প্রতিনিধি। জানুন কী বলছেন সংশ্লিষ্ট সকলে এবং এরপর কী হতে চলেছে।';

  const VIDEOS = [
    { id: 101, title: 'সকালের শিরোনাম: এক নজরে আজকের সব বড় খবর', image: img('v1'), duration: '4:32', views: '২৪ হাজার' },
    { id: 102, title: 'বিশেষ প্রতিবেদন: শীতের শহরে ব্যস্ত বাজার', image: img('v2'), duration: '6:10', views: '১২ হাজার' },
    { id: 103, title: 'ম্যাচ শেষে কী বললেন অধিনায়ক? শুনুন', image: img('v3'), duration: '2:45', views: '৪১ হাজার' },
    { id: 104, title: 'নতুন মেট্রো রুটের প্রথম যাত্রার ভিডিও', image: img('v4'), duration: '3:18', views: '৯ হাজার' },
    { id: 105, title: 'রান্নাঘর: পাঁচ মিনিটে শীতের পিঠে', image: img('v5'), duration: '5:02', views: '১৮ হাজার' },
    { id: 106, title: 'বাজার বিশ্লেষণ: কোথায় বিনিয়োগ করবেন', image: img('v6'), duration: '8:40', views: '৭ হাজার' },
    { id: 107, title: 'প্রযুক্তি রিভিউ: নতুন ফোন কেমন হল', image: img('v7'), duration: '7:15', views: '১৫ হাজার' },
    { id: 108, title: 'তারকার মুখোমুখি: নতুন ছবি নিয়ে আড্ডা', image: img('v8'), duration: '12:05', views: '৩৩ হাজার' }
  ];

  const PHOTOS = [
    { id: 201, title: 'আলোয় ঝলমলে শহরে বড়দিনের প্রস্তুতি', image: img('p1', 900, 700), count: 12 },
    { id: 202, title: 'কুয়াশার চাদরে মোড়া পাহাড়', image: img('p2', 500, 400), count: 8 },
    { id: 203, title: 'গ্যালারিতে উচ্ছ্বাস, জয়ের মুহূর্ত', image: img('p3', 500, 400), count: 15 },
    { id: 204, title: 'বইমেলার প্রস্তুতির ছবি', image: img('p4', 500, 400), count: 10 },
    { id: 205, title: 'সুন্দরবনের অজানা রূপ', image: img('p5', 500, 400), count: 9 },
    { id: 206, title: 'লাল কার্পেটে তারকাদের সাজ', image: img('p6', 900, 400), count: 20 },
    { id: 207, title: 'শীতের সবজি বাজারে ভিড়', image: img('p7', 500, 400), count: 7 },
    { id: 208, title: 'গঙ্গার ঘাটে ভোরের আলো', image: img('p8', 500, 400), count: 11 }
  ];

  const STORIES = [
    { id: 301, title: 'শীতে ঘুরতে যাওয়ার সেরা ৭ জায়গা', image: img('s1', 360, 640) },
    { id: 302, title: 'ঘরেই বানান রেস্তোরাঁর স্বাদের বিরিয়ানি', image: img('s2', 360, 640) },
    { id: 303, title: 'চুল পড়া রুখতে ৫ টিপস', image: img('s3', 360, 640) },
    { id: 304, title: 'এই সপ্তাহের সেরা ৫ ওয়েব সিরিজ', image: img('s4', 360, 640) },
    { id: 305, title: 'সঞ্চয়ের সহজ উপায়', image: img('s5', 360, 640) },
    { id: 306, title: 'ফোনের ব্যাটারি বাঁচানোর কৌশল', image: img('s6', 360, 640) },
    { id: 307, title: 'বড়দিনের ঘর সাজানোর আইডিয়া', image: img('s7', 360, 640) },
    { id: 308, title: 'রোজ হাঁটার ৬টি উপকারিতা', image: img('s8', 360, 640) },
    { id: 309, title: 'কলকাতার ঐতিহ্যবাহী মিষ্টির দোকান', image: img('s9', 360, 640) },
    { id: 310, title: 'পরীক্ষার আগে মন শান্ত রাখার উপায়', image: img('s10', 360, 640) }
  ];

  /** Live TV schedule (24h times) */
  const SCHEDULE = [
    { time: '06:00', title: 'সুপ্রভাত বাংলা', desc: 'দিনের শুরুতে খবর, আবহাওয়া ও যানজটের আপডেট' },
    { time: '08:00', title: 'সকালের শিরোনাম', desc: 'রাজ্য ও দেশের গুরুত্বপূর্ণ খবর এক জায়গায়' },
    { time: '10:00', title: 'খবর সারাদিন', desc: 'সরাসরি সম্প্রচার, ঘটনাস্থল থেকে প্রতিনিধিরা' },
    { time: '13:00', title: 'দুপুরের খবর', desc: 'দিনের প্রথম ভাগের সব খবরের সারসংক্ষেপ' },
    { time: '16:00', title: 'খেলার দুনিয়া', desc: 'মাঠের খবর, বিশ্লেষণ ও তারকাদের সাক্ষাৎকার' },
    { time: '18:00', title: 'সন্ধ্যার বৈঠক', desc: 'দিনের বড় ইস্যু নিয়ে বিশেষজ্ঞদের আলোচনা' },
    { time: '20:00', title: 'প্রাইম টাইম', desc: 'দিনের সবচেয়ে বড় খবরের গভীর বিশ্লেষণ' },
    { time: '22:00', title: 'রাতের খবর', desc: 'দিনশেষে সব খবরের পূর্ণাঙ্গ আপডেট' }
  ];

  /** Market snapshot (ব্যবসা block) */
  const MARKET = [
    { name: 'সেনসেক্স', value: 82410.35, change: 0.62 },
    { name: 'নিফটি', value: 24890.10, change: 0.48 },
    { name: 'সোনা (১০ গ্রাম)', value: 76450, change: -0.35, prefix: '₹' },
    { name: 'রুপো (কেজি)', value: 91200, change: -0.20, prefix: '₹' },
    { name: 'ডলার', value: 84.92, change: 0.05, prefix: '₹' }
  ];

  /** Top-bar weather (would come from a weather API) */
  const WEATHER = { city: 'কলকাতা', temp: 18, text: 'হালকা কুয়াশা', icon: 'bi-cloud-fog2' };

  /* ======================================================================
     2. HELPERS
     ====================================================================== */
  const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  const BN_DAYS = ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'];
  const BN_MONTHS = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /** 0–9 → ০–৯ */
  const toBn = value => String(value).replace(/\d/g, d => BN_DIGITS[d]);

  /** Escape text before putting it into HTML (keeps API data safe) */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const pad = n => String(n).padStart(2, '0');

  /** "বুধবার, ১৬ ডিসেম্বর ২০২৬" */
  const bnDate = (d = new Date()) => `${BN_DAYS[d.getDay()]}, ${toBn(d.getDate())} ${BN_MONTHS[d.getMonth()]} ${toBn(d.getFullYear())}`;
  /** "১০:৪৫" */
  const bnClock = d => toBn(`${pad(d.getHours())}:${pad(d.getMinutes())}`);
  /** "১৬ ডিসেম্বর ২০২৬, ১০:৪৫" */
  const bnDateTime = d => `${toBn(d.getDate())} ${BN_MONTHS[d.getMonth()]} ${toBn(d.getFullYear())}, ${bnClock(d)}`;

  /** timestamp → "১০ মিনিট আগে" / "২ ঘণ্টা আগে" / "১ দিন আগে" */
  const ago = ts => {
    const mins = Math.max(0, Math.floor((Date.now() - ts) / 60000));
    if (mins < 1) return 'এইমাত্র';
    if (mins < 60) return `${toBn(mins)} মিনিট আগে`;
    if (mins < 1440) return `${toBn(Math.floor(mins / 60))} ঘণ্টা আগে`;
    return `${toBn(Math.floor(mins / 1440))} দিন আগে`;
  };
  /** <time> element that the live refresher keeps up to date */
  const timeEl = ts => `<time datetime="${new Date(ts).toISOString()}" data-ts="${ts}">${ago(ts)}</time>`;

  const catLabel = slug => CATEGORIES[slug] || 'খবর';
  const articleUrl = n => `article.html?id=${encodeURIComponent(n.id)}`;
  const categoryUrl = slug => `category.html?cat=${encodeURIComponent(slug)}`;
  const getParam = key => new URLSearchParams(location.search).get(key);

  const latest = (count = NEWS.length) => [...NEWS].sort((a, b) => b.ts - a.ts).slice(0, count);
  const byCategory = slug => latest().filter(n => n.category === slug);
  const mostViewed = () => [...NEWS].sort((a, b) => b.views - a.views);

  /* ======================================================================
     3. TEMPLATES
     ====================================================================== */

  /** Vertical card: image on top. opts: size (xl|lg|md|sm), ratio, excerpt, tag, cls */
  const tplCard = (n, { size = 'md', ratio = '16x9', excerpt = false, tag = true, cls = '' } = {}) => `
    <article class="card-n ${cls}">
      <a href="${articleUrl(n)}" class="media ratio ratio-${ratio}" tabindex="-1"><img src="${n.image}" alt="${esc(n.title)}" class="news-img" loading="lazy"></a>
      <div class="body">
        ${tag ? `<a href="${categoryUrl(n.category)}" class="tag">${catLabel(n.category)}</a>` : ''}
        <h3 class="headline h-${size} clamp-3"><a href="${articleUrl(n)}">${esc(n.title)}</a></h3>
        ${excerpt ? `<p class="excerpt clamp-2">${esc(n.excerpt || DEFAULT_EXCERPT)}</p>` : ''}
        <div class="meta"><span><i class="bi bi-clock"></i>${timeEl(n.ts)}</span></div>
      </div>
    </article>`;

  /** Horizontal card: thumbnail left. opts: lg (big thumb + excerpt), boxed, tag */
  const tplRow = (n, { lg = false, boxed = false, tag = false } = {}) => `
    <article class="row-card ${lg ? 'lg' : ''} ${boxed ? 'boxed' : ''}">
      <a href="${articleUrl(n)}" class="media" tabindex="-1"><img src="${n.image}" alt="${esc(n.title)}" class="news-img" loading="lazy"></a>
      <div>
        ${tag || lg ? `<a href="${categoryUrl(n.category)}" class="tag mb-1">${catLabel(n.category)}</a>` : ''}
        <h3 class="headline ${lg ? 'h-lg' : 'h-sm'} clamp-3"><a href="${articleUrl(n)}">${esc(n.title)}</a></h3>
        ${lg ? `<p class="excerpt clamp-3 d-none d-sm-block">${esc(n.excerpt || DEFAULT_EXCERPT)}</p>` : ''}
        <div class="meta"><span><i class="bi bi-clock"></i>${timeEl(n.ts)}</span></div>
      </div>
    </article>`;

  /** Photo card with gradient caption. opts: size, cls, eager, excerpt, tagName */
  const tplOverlay = (n, { size = 'md', cls = '', eager = false, excerpt = false, tagName = 'h3' } = {}) => `
    <a href="${articleUrl(n)}" class="overlay ${cls}">
      <img src="${n.image}" alt="${esc(n.title)}" class="news-img" ${eager ? 'fetchpriority="high" loading="eager"' : 'loading="lazy"'}>
      <div class="cap">
        <span class="tag">${catLabel(n.category)}</span>
        <${tagName} class="headline h-${size} mt-2">${esc(n.title)}</${tagName}>
        ${excerpt ? `<p class="excerpt clamp-2">${esc(n.excerpt || DEFAULT_EXCERPT)}</p>` : ''}
        <div class="meta"><span><i class="bi bi-clock"></i>${timeEl(n.ts)}</span><span><i class="bi bi-eye"></i>${toBn(n.views.toLocaleString('en-IN'))}</span></div>
      </div>
    </a>`;

  /** Featured story (homepage hero, category page): whole photo beside / above a navy text panel */
  const tplFeature = n => `
    <article class="feature-split">
      <a href="${articleUrl(n)}" class="fs-media" tabindex="-1">
        <img src="${n.image}" alt="${esc(n.title)}" class="news-img" fetchpriority="high" loading="eager">
      </a>
      <div class="fs-body">
        <a href="${categoryUrl(n.category)}" class="tag">${catLabel(n.category)}</a>
        <h2 class="headline h-xl"><a href="${articleUrl(n)}">${esc(n.title)}</a></h2>
        <p class="excerpt clamp-3">${esc(n.excerpt || DEFAULT_EXCERPT)}</p>
        <div class="meta"><span><i class="bi bi-clock"></i>${timeEl(n.ts)}</span><span><i class="bi bi-eye"></i>${toBn(n.views.toLocaleString('en-IN'))}</span></div>
        <a href="${articleUrl(n)}" class="fs-more">পুরো খবর পড়ুন <i class="bi bi-arrow-right" aria-hidden="true"></i></a>
      </div>
    </article>`;

  /** Numbered headline (trending / lists) */
  const tplNum = (n, i) => `
    <div class="num-item">
      <span class="num" aria-hidden="true">${toBn(i + 1)}</span>
      <div>
        <h3 class="headline"><a href="${articleUrl(n)}">${esc(n.title)}</a></h3>
        <div class="meta"><span>${catLabel(n.category)}</span><span>${timeEl(n.ts)}</span></div>
      </div>
    </div>`;

  /** Timeline entry for সর্বশেষ */
  const tplTimeline = n => {
    const fresh = Date.now() - n.ts < 15 * 60000;
    return `<li><div class="tl-meta">${timeEl(n.ts)}${fresh ? '<span class="new-badge">নতুন</span>' : ''}</div><a href="${articleUrl(n)}">${esc(n.title)}</a></li>`;
  };

  const tplVideo = v => `
    <a href="${categoryUrl('video')}" class="v-card">
      <div class="media">
        <img src="${v.image}" alt="${esc(v.title)}" class="news-img" loading="lazy">
        <span class="play" aria-hidden="true"><i class="bi bi-play-fill"></i></span>
        <span class="dur"><span class="visually-hidden">সময়কাল </span>${toBn(v.duration)}</span>
      </div>
      <h3 class="headline clamp-2">${esc(v.title)}</h3>
      <div class="meta"><span><i class="bi bi-eye"></i>${v.views} বার দেখা</span></div>
    </a>`;

  const tplTile = p => `
    <a href="${categoryUrl('photo')}" class="tile">
      <img src="${p.image}" alt="${esc(p.title)}" class="news-img" loading="lazy">
      <span class="count"><i class="bi bi-camera-fill me-1"></i>${toBn(p.count)}টি ছবি</span>
      <div class="cap"><h3 class="headline">${esc(p.title)}</h3></div>
    </a>`;

  const tplStory = s => `
    <a href="${categoryUrl('webstory')}" class="story">
      <img src="${s.image}" alt="${esc(s.title)}" class="news-img" loading="lazy">
      <span class="bars" aria-hidden="true"><span></span><span></span><span></span><span></span></span>
      <span class="brand"><img src="images/brand/icon-64.png" alt="" width="24" height="24" loading="lazy">MRYG বাংলা</span>
      <h3 class="headline">${esc(s.title)}</h3>
    </a>`;

  /* ======================================================================
     4. RENDERERS
     ====================================================================== */
  const fill = (sel, html) => { const el = typeof sel === 'string' ? $(sel) : sel; if (el) el.innerHTML = html; return el; };

  /** Top bar: date + weather */
  function renderTopbar() {
    $$('.js-date').forEach(el => { el.textContent = bnDate(); });
    fill('#weather', `<i class="bi ${WEATHER.icon} me-1"></i>${WEATHER.city} ${toBn(WEATHER.temp)}°সে · ${WEATHER.text}`);

    // Live clock (Bengali digits), refreshed every 10 seconds
    const clock = $('#liveClock');
    if (clock) {
      const tick = () => { const d = new Date(); clock.textContent = bnClock(d); clock.dateTime = d.toISOString(); };
      tick();
      setInterval(tick, 10000);
    }
    // Masthead "এখন লাইভ" card shows the current show on every page
    $$('.js-current-show').forEach(el => { el.textContent = SCHEDULE[currentShowIndex()].title; });
  }

  /** Breaking ticker — the list is doubled so the CSS loop is seamless */
  function renderTicker() {
    const track = $('#tickerTrack');
    if (!track) return;
    const items = latest(8).map(n => `<a href="${articleUrl(n)}"><time>${bnClock(new Date(n.ts))}</time>${esc(n.title)}</a>`).join('');
    track.innerHTML = items + items;
    // second copy is decoration for the loop: hide it from screen readers & keyboard
    $$('a', track).slice(8).forEach(a => { a.setAttribute('aria-hidden', 'true'); a.tabIndex = -1; });
    requestAnimationFrame(() => {
      const seconds = Math.max(25, Math.round(track.scrollWidth / 2 / 65));   // ≈65px per second
      track.style.setProperty('--ticker-duration', `${seconds}s`);
    });
  }

  /** Hero: lead story + 3 supporting cards; timeline on the right */
  function renderHero() {
    const pool = [...NEWS.filter(n => n.featured), ...latest().filter(n => !n.featured)];
    const [lead, ...rest] = pool;
    fill('#heroLead', tplFeature(lead));
    // two per row on phones (third shows from tablet up), three across on wider screens
    fill('#heroSupport', rest.slice(0, 3).map((n, i) => `<div class="col-6 col-md-4 ${i === 2 ? 'd-none d-md-block' : ''}">${tplCard(n, { size: 'sm' })}</div>`).join(''));
    fill('#latestList', latest(16).map(tplTimeline).join(''));
  }

  /** Index of the show on air right now (before 06:00 → last night's show) */
  function currentShowIndex(now = new Date()) {
    const minutes = now.getHours() * 60 + now.getMinutes();
    const toMin = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
    let idx = SCHEDULE.length - 1;
    SCHEDULE.forEach((s, i) => { if (toMin(s.time) <= minutes) idx = i; });
    return idx;
  }

  /** Live TV: "now on air" from the schedule, plus what's next */
  function renderLive() {
    if (!$('#scheduleList')) return;
    const idx = currentShowIndex();
    const current = SCHEDULE[idx];

    fill('#onAirTitle', esc(current.title));
    fill('#onAirDesc', esc(current.desc));
    fill('#lowerThird', `${esc(current.title)} — ${esc(current.desc)}`);
    const upcoming = [0, 1, 2, 3].map(k => SCHEDULE[(idx + k) % SCHEDULE.length]);
    fill('#scheduleList', upcoming.map((s, k) => `
      <li><time>${toBn(s.time)}</time><span>${esc(s.title)}</span>${k === 0 ? '<span class="now">এখন</span>' : ''}</li>`).join(''));
  }

  /**
   * Category blocks. Each [data-layout] container gets a different
   * composition so the homepage never feels repetitive.
   */
  const LAYOUTS = {
    // 1 feature card + 2×2 small cards
    'feature-grid': ([a, ...r]) => `
      <div class="col-md-7">${tplCard(a, { size: 'lg', excerpt: true })}</div>
      <div class="col-md-5"><div class="row g-3">
        ${r.slice(0, 4).map(n => `<div class="col-6">${tplCard(n, { size: 'sm', ratio: '4x3', tag: false })}</div>`).join('')}
      </div></div>`,

    // 2 cards + a numbered "আরও খবর" list
    'cards-list': ([a, b, ...r]) => `
      <div class="col-sm-6 col-lg-4">${tplCard(a, { size: 'md', excerpt: true })}</div>
      <div class="col-sm-6 col-lg-4">${tplCard(b, { size: 'md', excerpt: true })}</div>
      <div class="col-lg-4"><div class="list-box"><h3>আরও খবর</h3>${r.slice(0, 3).map(tplNum).join('')}</div></div>`,

    // big photo + two stacked photos, then two compact rows
    'mosaic': ([a, b, c, ...r]) => `
      <div class="col-md-7">${tplOverlay(a, { size: 'lg', cls: 'mosaic-main' })}</div>
      <div class="col-md-5 d-flex flex-column gap-3">
        ${tplOverlay(b, { size: 'md', cls: 'mosaic-side' })}
        ${tplOverlay(c, { size: 'md', cls: 'mosaic-side' })}
      </div>
      ${r.slice(0, 2).map(n => `<div class="col-md-6">${tplRow(n, { boxed: true, tag: true })}</div>`).join('')}`,

    // portrait poster cards (entertainment)
    'poster': items => items.slice(0, 5).map((n, i) =>
      `<div class="col-6 col-md-4 col-lg ${i === 4 ? 'd-md-none d-lg-block' : ''}">${tplCard(n, { size: 'sm', ratio: '3x4', cls: 'poster' })}</div>`).join(''),

    // 1 large row card + compact list, inside one panel
    'split': ([a, ...r]) => `
      <div class="col-12"><div class="list-box split-list py-2">
        ${tplRow(a, { lg: true })}
        ${r.slice(0, 3).map(n => tplRow(n)).join('')}
      </div></div>`
  };

  function renderBlocks() {
    $$('[data-layout]').forEach(el => {
      const items = byCategory(el.dataset.cat);
      const layout = LAYOUTS[el.dataset.layout];
      if (items.length && layout) el.innerHTML = layout(items);
    });
  }

  /** Market strip above ব্যবসা */
  function renderMarket() {
    fill('#market', MARKET.map(m => {
      const up = m.change >= 0;
      const value = (m.prefix || '') + toBn(m.value.toLocaleString('en-IN', { maximumFractionDigits: 2 }));
      return `<div class="mk"><span>${esc(m.name)}</span><b>${value}</b>
        <span class="${up ? 'up' : 'down'}">${up ? '▲' : '▼'} ${toBn(Math.abs(m.change).toFixed(2))}%</span></div>`;
    }).join(''));
  }

  function renderMedia() {
    fill('#videoScroll', VIDEOS.map(tplVideo).join(''));
    fill('#photoGrid', PHOTOS.map(tplTile).join(''));
    fill('#storyScroll', STORIES.map(tplStory).join(''));
  }

  /** Sidebar: trending + tabs */
  function renderSidebar() {
    const ranked = mostViewed();
    fill('#trendingList', ranked.slice(0, 5).map(tplNum).join(''));
    fill('#mostReadList', ranked.slice(5, 10).map(n => tplRow(n)).join(''));
    fill('#sideLatestList', latest(5).map(n => tplRow(n)).join(''));
  }

  /** Article page: fill the template from ?id= */
  function renderArticle() {
    const id = Number(getParam('id'));
    const n = NEWS.find(x => x.id === id) || NEWS[0];

    document.title = `${n.title} | MRYG বাংলা`;
    $$('[data-article="title"]').forEach(el => { el.textContent = n.title; });
    $$('[data-article="category"]').forEach(el => { el.textContent = catLabel(n.category); el.href = categoryUrl(n.category); });
    fill('[data-article="standfirst"]', esc(n.excerpt || DEFAULT_EXCERPT));
    fill('[data-article="date"]', `<i class="bi bi-calendar3"></i>${bnDateTime(new Date(n.ts))}`);
    fill('[data-article="ago"]', `<i class="bi bi-clock"></i>${timeEl(n.ts)}`);
    const image = $('[data-article="image"]');
    if (image) { image.src = img(n.id, 1200, 675); image.alt = n.title; }

    // Reading time from the body text (~200 words a minute)
    const words = ($('.article-body')?.textContent || '').trim().split(/\s+/).length;
    fill('[data-article="read"]', `<i class="bi bi-book"></i>${toBn(Math.max(1, Math.round(words / 200)))} মিনিটে পড়ুন`);

    // Share links
    const url = encodeURIComponent(location.href);
    const text = encodeURIComponent(n.title);
    const share = { fb: `https://www.facebook.com/sharer/sharer.php?u=${url}`, x: `https://twitter.com/intent/tweet?url=${url}&text=${text}`, wa: `https://wa.me/?text=${text}%20${url}` };
    Object.entries(share).forEach(([k, href]) => $$(`[data-share="${k}"]`).forEach(a => { a.href = href; }));
    const nativeBtn = $('[data-share="native"]');
    if (nativeBtn && navigator.share) {
      nativeBtn.hidden = false;
      nativeBtn.addEventListener('click', () => navigator.share({ title: n.title, url: location.href }).catch(() => {}));
    }

    // Related: same category first, then latest
    const related = [...byCategory(n.category), ...latest()]
      .filter((x, i, arr) => x.id !== n.id && arr.findIndex(y => y.id === x.id) === i)
      .slice(0, 6);
    fill('#relatedGrid', related.map(r => `<div class="col-sm-6 col-lg-4">${tplCard(r, { size: 'sm' })}</div>`).join(''));
  }

  /** Category page: banner, featured story, grid and client-side pagination */
  function renderCategoryPage() {
    const PER_PAGE = 12;
    const slug = getParam('cat');
    const query = (getParam('q') || '').trim();
    let title, items;

    if (query) {
      title = `অনুসন্ধান: “${query}”`;
      items = latest().filter(n => n.title.includes(query) || catLabel(n.category).includes(query));
    } else {
      title = CATEGORIES[slug] || 'সর্বশেষ খবর';
      items = CATEGORIES[slug] ? byCategory(slug) : [];
      if (!items.length) items = latest();
      // Demo only: repeat items to simulate a long, paginated API result
      const base = items;
      for (let i = 1; items.length < 37; i++) {
        items = items.concat(base.map(n => ({ ...n, image: img(`${n.id}x${i}`), ts: n.ts - i * 3 * 3600000 })));
      }
      items = items.slice(0, 37);
    }

    document.title = `${title} | MRYG বাংলা`;
    fill('#catTitle', esc(title));
    fill('#catCrumb', esc(title));
    fill('#catDesc', query ? `${toBn(items.length)}টি খবর পাওয়া গেছে` : `${esc(title)} বিভাগের সর্বশেষ খবর, বিশ্লেষণ ও বিশেষ প্রতিবেদন।`);
    fill('#catIcon', `<i class="bi ${query ? 'bi-search' : (CAT_ICONS[slug] || 'bi-newspaper')}"></i>`);
    fill('#catStats', [
      `<li><i class="bi bi-journal-text"></i><span><strong>${toBn(items.length)}টি</strong> খবর</span></li>`,
      items.length ? `<li><i class="bi bi-clock-history"></i><span>আপডেট ${timeEl(Math.max(...items.map(n => n.ts)))}</span></li>` : '',
    ].join(''));
    fill('#catChips', MAIN_CATS.map(c => `<a href="${categoryUrl(c)}" class="${c === slug ? 'active' : ''}" ${c === slug ? 'aria-current="page"' : ''}><i class="bi ${CAT_ICONS[c]}" aria-hidden="true"></i>${CATEGORIES[c]}</a>`).join(''));
    // Phones: bring the current tab into view inside the strip (without moving the page)
    const track = $('#catChips'), on = $('#catChips .active');
    if (track && on) track.scrollLeft = on.offsetLeft - (track.clientWidth - on.offsetWidth) / 2;

    const grid = $('#catGrid');
    const pager = $('#pagination');
    const featureBox = $('#catFeature');
    if (!grid) return;

    // First story is featured above the grid (search results skip this)
    let list = items;
    if (!query && items.length) {
      fill(featureBox, tplFeature(items[0]));
      list = items.slice(1);
    }
    const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
    const adHtml = $('#adInfeed')?.innerHTML.trim() || '';

    const show = page => {
      page = Math.min(Math.max(1, page), pages);
      const slice = list.slice((page - 1) * PER_PAGE, page * PER_PAGE);
      if (featureBox) featureBox.hidden = page !== 1 || !!query;
      const cards = slice.map(n => `<div class="col-sm-6 col-lg-4 col-xl-3">${tplCard(n, { size: 'sm' })}</div>`);
      // Full-width in-feed ad after a complete row of stories (only when more follow):
      // phones/tablets (1–2 columns) after 4 cards, laptops (3 columns) after 6, desktops (4 columns) after 8.
      // Inserted from the back so the earlier positions stay correct.
      if (adHtml && cards.length > 8) {
        cards.splice(8, 0, `<div class="col-12 my-2 d-none d-xl-block">${adHtml}</div>`);
        cards.splice(6, 0, `<div class="col-12 my-2 d-none d-lg-block d-xl-none">${adHtml}</div>`);
        cards.splice(4, 0, `<div class="col-12 my-2 d-lg-none">${adHtml}</div>`);
      }
      grid.innerHTML = slice.length
        ? cards.join('')
        : `<div class="col-12"><div class="empty-state"><i class="bi bi-search fs-1 d-block mb-2"></i>কোনো খবর পাওয়া যায়নি।</div></div>`;

      if (pager) {
        let html = '';
        if (pages > 1) {
          html += `<li class="page-item ${page === 1 ? 'disabled' : ''}"><a class="page-link" href="#" data-page="${page - 1}">« আগের</a></li>`;
          for (let i = 1; i <= pages; i++) {
            html += `<li class="page-item ${i === page ? 'active' : ''}"><a class="page-link" href="#" data-page="${i}" ${i === page ? 'aria-current="page"' : ''}>${toBn(i)}</a></li>`;
          }
          html += `<li class="page-item ${page === pages ? 'disabled' : ''}"><a class="page-link" href="#" data-page="${page + 1}">পরের »</a></li>`;
        }
        pager.innerHTML = html;
      }
      const params = new URLSearchParams(location.search);
      params.set('page', page);
      history.replaceState(null, '', `${location.pathname}?${params}`);
    };

    if (pager) {
      pager.addEventListener('click', e => {
        const link = e.target.closest('[data-page]');
        if (!link || link.parentElement.classList.contains('disabled')) return;
        e.preventDefault();
        show(Number(link.dataset.page));
        (featureBox && !featureBox.hidden ? featureBox : grid).scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
    show(Number(getParam('page')) || 1);
  }

  /* ======================================================================
     5. BEHAVIOUR
     ====================================================================== */

  /** Dark mode toggle, saved in localStorage */
  function initTheme() {
    const btn = $('#themeToggle');
    const root = document.documentElement;
    const apply = dark => {
      root.setAttribute('data-theme', dark ? 'dark' : 'light');
      root.setAttribute('data-bs-theme', dark ? 'dark' : 'light');
      if (btn) {
        btn.innerHTML = dark ? '<i class="bi bi-sun-fill"></i>' : '<i class="bi bi-moon-stars"></i>';
        btn.setAttribute('aria-label', dark ? 'লাইট মোড চালু করুন' : 'ডার্ক মোড চালু করুন');
        btn.setAttribute('aria-pressed', String(dark));
      }
    };
    let dark = false;
    try { dark = localStorage.getItem('mryg-theme') === 'dark'; } catch (e) { /* storage blocked */ }
    apply(dark);
    if (btn) btn.addEventListener('click', () => {
      dark = !dark;
      apply(dark);
      try { localStorage.setItem('mryg-theme', dark ? 'dark' : 'light'); } catch (e) { /* ignore */ }
    });
  }

  /** Sticky header effect, back-to-top, reading progress */
  function initScroll() {
    const nav = $('#mainNav');
    const toTop = $('#backToTop');
    const progress = $('.read-progress');
    const body = $('.article-body');
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      if (nav) nav.classList.toggle('scrolled', y > 0 && nav.getBoundingClientRect().top <= 0);
      if (toTop) toTop.classList.toggle('show', y > 600);
      if (progress && body) {
        const r = body.getBoundingClientRect();
        const done = Math.min(1, Math.max(0, (window.innerHeight - r.top) / (r.height + window.innerHeight * 0.4)));
        progress.style.width = `${done * 100}%`;
      }
      ticking = false;
    };
    window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(update); ticking = true; } }, { passive: true });
    if (toTop) toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    update();
  }

  /** Prev/next arrows for horizontal scrollers; disabled at either end */
  function initScrollers() {
    $$('[data-scroll-target]').forEach(btn => {
      const target = $(btn.dataset.scrollTarget);
      if (!target) return;
      const dir = Number(btn.dataset.dir) || 1;
      const sync = () => {
        const max = target.scrollWidth - target.clientWidth - 2;
        btn.disabled = dir < 0 ? target.scrollLeft <= 2 : target.scrollLeft >= max;
      };
      btn.addEventListener('click', () => target.scrollBy({ left: dir * target.clientWidth * 0.8, behavior: 'smooth' }));
      target.addEventListener('scroll', sync, { passive: true });
      window.addEventListener('resize', sync);
      sync();
    });
  }

  /** "Live" feel: refresh every relative timestamp and the last-updated clock */
  function initLiveRefresh() {
    const stamp = $('#latestUpdated');
    const tick = () => {
      $$('[data-ts]').forEach(el => { el.textContent = ago(Number(el.dataset.ts)); });
      if (stamp) stamp.textContent = `আপডেট ${bnClock(new Date())}`;
    };
    tick();
    setInterval(tick, 30000);
  }

  /** Highlight the current menu item (desktop menu + mobile strip) */
  function initActiveNav() {
    const page = document.body.dataset.page;
    const cat = getParam('cat');
    $$('#mainMenu .nav-link[data-cat], .nav-quick a[data-cat], .nav-home[data-cat]').forEach(link => {
      const active = (page === 'home' && link.dataset.cat === 'home') || (page === 'category' && link.dataset.cat === cat);
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'page');
    });
    const strip = $('.nav-quick');
    const current = strip && strip.querySelector('a.active');
    if (current) strip.scrollLeft = current.offsetLeft - strip.clientWidth / 2 + current.offsetWidth / 2;
  }

  /** Font-size buttons on the article page (remembered) */
  function initFontTools() {
    const body = $('.article-body');
    if (!body) return;
    const MIN = 14, MAX = 26, DEFAULT = 18;
    let size = DEFAULT;
    try { size = Number(localStorage.getItem('mryg-article-fs')) || DEFAULT; } catch (e) { /* ignore */ }
    const apply = () => {
      body.style.setProperty('--article-fs', `${size}px`);
      try { localStorage.setItem('mryg-article-fs', size); } catch (e) { /* ignore */ }
    };
    $$('[data-font]').forEach(btn => btn.addEventListener('click', () => {
      const action = btn.dataset.font;
      if (action === 'inc') size = Math.min(MAX, size + 2);
      else if (action === 'dec') size = Math.max(MIN, size - 2);
      else size = DEFAULT;
      apply();
    }));
    apply();
  }

  /** Copy-link share button */
  function initCopyLink() {
    $$('[data-share="copy"]').forEach(btn => btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(location.href);
        btn.innerHTML = '<i class="bi bi-check-lg"></i>';
        btn.setAttribute('aria-label', 'লিঙ্ক কপি হয়েছে');
        setTimeout(() => { btn.innerHTML = '<i class="bi bi-link-45deg"></i>'; btn.setAttribute('aria-label', 'লিঙ্ক কপি করুন'); }, 1800);
      } catch (e) {
        prompt('লিঙ্কটি কপি করুন:', location.href);
      }
    }));
  }

  /** Newsletter form (front-end validation only) */
  function initNewsletter() {
    $$('.newsletter-form').forEach(form => form.addEventListener('submit', e => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const msg = form.querySelector('.form-msg');
      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
      msg.textContent = ok ? 'ধন্যবাদ! আপনার সাবস্ক্রিপশন সফল হয়েছে।' : 'অনুগ্রহ করে একটি সঠিক ইমেল ঠিকানা দিন।';
      msg.style.color = ok ? '#7CDB8A' : '#FFB3BD';
      input.setAttribute('aria-invalid', String(!ok));
      if (ok) form.reset();
    }));
  }

  /* ---------- Sign-in with Google ----------
     DEMO MODE (GOOGLE_CLIENT_ID empty): the Google button signs in a sample
     profile and keeps it in localStorage. No real account or password is used.

     TO GO LIVE: paste your OAuth "Web application" client ID below (Google Cloud
     Console → APIs & Services → Credentials) and add your site's address to its
     Authorised JavaScript origins. The page then loads Google Identity Services
     and shows Google's own button. Send the returned credential (an ID token) to
     your server and VERIFY it there before trusting it; the decoding here is
     only used to show the reader's name and photo. */
  const GOOGLE_CLIENT_ID = '';
  const AUTH_KEY = 'mryg-user';
  const DEMO_USER = { name: 'ডেমো পাঠক', email: 'demo.reader@example.com', picture: '', demo: true };


  function getUser() {
    try { return JSON.parse(localStorage.getItem(AUTH_KEY)); } catch { return null; }
  }
  function setUser(user) {
    try { user ? localStorage.setItem(AUTH_KEY, JSON.stringify(user)) : localStorage.removeItem(AUTH_KEY); } catch {}
    renderAccount();
  }

  function avatarHtml(user, cls) {
    if (user.picture) return `<img src="${esc(user.picture)}" alt="" class="${cls}" referrerpolicy="no-referrer">`;
    const initial = Array.from(user.name || user.email || '?')[0];
    return `<span class="${cls}" aria-hidden="true">${esc(initial)}</span>`;
  }

  function renderAccount() {
    const box = $('#account');
    if (!box) return;
    const user = getUser();
    if (!user) {
      box.innerHTML = `<button type="button" class="btn-login" data-bs-toggle="modal" data-bs-target="#loginModal" aria-label="লগইন"><i class="bi bi-person-circle"></i><span class="d-none d-sm-inline">লগইন</span></button>`;
      return;
    }
    const first = esc((user.name || '').split(' ')[0]);
    box.innerHTML = `
      <div class="dropdown">
        <button type="button" class="account-btn" data-bs-toggle="dropdown" aria-expanded="false" aria-label="আমার অ্যাকাউন্ট: ${esc(user.name)}">
          ${avatarHtml(user, 'avatar')}<span class="d-none d-md-inline">${first}</span><i class="bi bi-chevron-down small"></i>
        </button>
        <ul class="dropdown-menu dropdown-menu-end account-menu">
          <li class="account-head">
            ${avatarHtml(user, 'avatar avatar-lg')}
            <div class="min-w-0">
              <strong class="d-block text-truncate">${esc(user.name)}</strong>
              <span class="d-block text-truncate small text-body-secondary">${esc(user.email)}</span>
              ${user.demo ? '<span class="demo-pill">ডেমো অ্যাকাউন্ট</span>' : ''}
            </div>
          </li>
          <li><a class="dropdown-item" href="#"><i class="bi bi-bookmark me-2"></i>সেভ করা খবর</a></li>
          <li><a class="dropdown-item" href="#"><i class="bi bi-bell me-2"></i>নোটিফিকেশন</a></li>
          <li><a class="dropdown-item" href="#"><i class="bi bi-sliders me-2"></i>পছন্দের বিভাগ</a></li>
          <li><hr class="dropdown-divider"></li>
          <li><button type="button" class="dropdown-item text-danger" data-logout><i class="bi bi-box-arrow-right me-2"></i>লগআউট</button></li>
        </ul>
      </div>`;
  }

  /** Small status message at the bottom of the screen */
  function toast(text) {
    let el = $('#siteToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'siteToast';
      el.className = 'site-toast';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), 2600);
  }

  /** Decode a Google ID token's payload (display only; verify it on the server) */
  function decodeJwt(token) {
    const b64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const bin = atob(b64);
    return JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0))));
  }

  function initAuth() {
    renderAccount();
    const modalEl = $('#loginModal');
    const demoBtn = $('#googleDemoBtn');
    const closeModal = () => { if (modalEl && window.bootstrap) bootstrap.Modal.getOrCreateInstance(modalEl).hide(); };
    const welcome = user => toast(`স্বাগতম, ${(user.name || '').split(' ')[0]}! আপনি লগইন করেছেন।`);

    // Logout (menu is re-rendered, so listen on the container)
    $('#account')?.addEventListener('click', e => {
      if (!e.target.closest('[data-logout]')) return;
      if (GOOGLE_CLIENT_ID && window.google?.accounts?.id) google.accounts.id.disableAutoSelect();
      setUser(null);
      toast('আপনি লগআউট করেছেন।');
    });

    if (!GOOGLE_CLIENT_ID) {
      // Demo: pretend to talk to Google for a moment, then sign in the sample profile
      demoBtn?.addEventListener('click', () => {
        if (demoBtn.disabled) return;
        demoBtn.disabled = true;
        demoBtn.classList.add('is-loading');
        $('.btn-google-text', demoBtn).textContent = 'লগইন হচ্ছে…';
        setTimeout(() => {
          setUser(DEMO_USER);
          closeModal();
          welcome(DEMO_USER);
          demoBtn.disabled = false;
          demoBtn.classList.remove('is-loading');
          $('.btn-google-text', demoBtn).textContent = 'Google দিয়ে চালিয়ে যান';
        }, 900);
      });
      return;
    }

    // Live: Google Identity Services renders its own button
    demoBtn?.remove();
    $('#loginDemoNote')?.remove();
    const s = document.createElement('script');
    s.src = 'https://accounts.google.com/gsi/client';
    s.async = true;
    s.onload = () => {
      google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: res => {
          // TODO: POST res.credential to your server and verify it there.
          const p = decodeJwt(res.credential);
          const user = { name: p.name, email: p.email, picture: p.picture, demo: false };
          setUser(user);
          closeModal();
          welcome(user);
        },
      });
      google.accounts.id.renderButton($('#googleBtnSlot'), {
        theme: 'outline', size: 'large', shape: 'pill', text: 'continue_with', locale: 'bn', width: 300,
      });
    };
    document.head.appendChild(s);
  }

  /* ---------- MRYG পরিবার welcome popup (global, one component) ----------
     WHEN IT OPENS: when someone opens the site (new visit, typed URL, link from
     another site) and on every manual refresh. NOT when they move between pages
     of this site by clicking its own links, and not on browser Back/Forward.
     BRANDS: the same brands as the footer's "MRYG পরিবার" strip, with their real
     logos. `url: ''` = no official address known yet: the card is shown but not
     clickable ("শীঘ্রই আসছে") until you fill the address in. */
  const FAMILY = [
    { name: 'MRYG News', icon: 'bi-newspaper', url: 'https://mrygnews.com',
      logo: { src: 'images/brand/mryg-news/logo-256.png', round: true } },
    { name: 'MrygTrishna Production', icon: 'bi-camera-reels', url: '',
      logo: { src: 'images/brand/mrigtrishna/deer-black.png', srcDark: 'images/brand/mrigtrishna/deer-white.png' } },
    { name: 'Mryg Dhara', icon: 'bi-flower1', url: '',
      logo: { src: 'images/brand/mryg-dhara/logo-256.png', round: true } },
    { name: 'Mryg Store', icon: 'bi-bag', url: '', logo: null },   // no logo supplied yet: shows its icon
  ];
  const NAV_FLAG = 'mryg-internal-nav';

  /** Should the popup open on this page load? */
  function welcomeWanted() {
    const nav = performance.getEntriesByType?.('navigation')[0];
    const type = nav ? nav.type : (performance.navigation?.type === 1 ? 'reload' : 'navigate');
    let internal = false;
    try { internal = sessionStorage.getItem(NAV_FLAG) === '1'; sessionStorage.removeItem(NAV_FLAG); } catch {}
    if (type === 'reload') return true;            // manual refresh
    if (type === 'back_forward') return false;     // browser Back / Forward
    return !internal;                              // fresh open: yes; clicked one of our own links: no
  }

  /** Remember that the next page load comes from one of this site's own links */
  function markInternalNav() {
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href]');
      if (!a || a.target === '_blank' || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const href = a.getAttribute('href');
      if (!href || href.startsWith('#') || /^(mailto|tel|javascript):/i.test(href)) return;
      const url = new URL(a.href, location.href);
      const same = url.protocol === 'file:' ? location.protocol === 'file:' : url.origin === location.origin;
      if (same) { try { sessionStorage.setItem(NAV_FLAG, '1'); } catch {} }
    });
  }

  function familyCard(b) {
    const logo = b.logo
      ? `<img src="${esc(b.logo.src)}" alt="" class="${b.logo.srcDark ? 'logo-light' : ''}" loading="lazy">` +
        (b.logo.srcDark ? `<img src="${esc(b.logo.srcDark)}" alt="" class="logo-dark" loading="lazy">` : '')
      : `<i class="bi ${esc(b.icon)}" aria-hidden="true"></i>`;
    const inner = `
      <span class="fam-logo${b.logo?.round ? ' is-round' : ''}${b.logo ? '' : ' is-icon'}">${logo}</span>
      <span class="fam-name"><i class="bi ${esc(b.icon)}" aria-hidden="true"></i>${esc(b.name)}</span>
      <span class="fam-cta">${b.url ? 'ভিজিট করুন <i class="bi bi-box-arrow-up-right" aria-hidden="true"></i>' : 'শীঘ্রই আসছে'}</span>`;
    return b.url
      ? `<li><a class="fam-card" href="${esc(b.url)}" target="_blank" rel="noopener" aria-label="${esc(b.name)} (নতুন ট্যাবে খুলবে)">${inner}</a></li>`
      : `<li><div class="fam-card is-soon" aria-label="${esc(b.name)}: শীঘ্রই আসছে">${inner}</div></li>`;
  }

  function initWelcome() {
    markInternalNav();
    if (!window.bootstrap || !welcomeWanted()) return;

    const wrap = document.createElement('div');
    wrap.innerHTML = `
      <div class="modal fade welcome-modal" id="welcomeModal" tabindex="-1" aria-modal="true" role="dialog" aria-labelledby="welcomeTitle" aria-describedby="welcomeSub">
        <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable">
          <div class="modal-content">
            <button type="button" class="welcome-close" data-bs-dismiss="modal" aria-label="বন্ধ করুন"><i class="bi bi-x-lg" aria-hidden="true"></i></button>
            <header class="welcome-head">
              <img src="images/brand/logo-red.png" alt="MRYG বাংলা" width="640" height="232" class="welcome-logo logo-light">
              <img src="images/brand/logo-white.png" alt="MRYG বাংলা" width="640" height="232" class="welcome-logo logo-dark">
              <h2 class="welcome-title" id="welcomeTitle">আমাদের MRYG পরিবার</h2>
              <p class="welcome-sub" id="welcomeSub">এক ছাতার নিচে আমাদের সকল প্রতিষ্ঠান ও উদ্যোগ</p>
            </header>
            <div class="modal-body welcome-body">
              <ul class="fam-grid" style="--fam-count:${FAMILY.length}">${FAMILY.map(familyCard).join('')}</ul>
            </div>
          </div>
        </div>
      </div>`;
    const modalEl = wrap.firstElementChild;
    document.body.appendChild(modalEl);
    // Bootstrap gives: centring, Esc / outside-click / × to close, focus trap,
    // focus returned afterwards, and background scroll locked while open.
    modalEl.addEventListener('show.bs.modal', () => document.body.classList.add('welcome-open'));
    modalEl.addEventListener('hidden.bs.modal', () => { document.body.classList.remove('welcome-open'); modalEl.remove(); });
    modalEl.addEventListener('shown.bs.modal', () => modalEl.querySelector('.welcome-close')?.focus());

    let opened = false;
    const open = () => {
      if (opened) return;
      opened = true;
      if (document.querySelector('.modal.show')) return;   // never stack on another window
      bootstrap.Modal.getOrCreateInstance(modalEl).show();
    };
    // open once the page loader has gone (or straight away if there is none)
    if (!document.getElementById('pageLoader')) setTimeout(open, 200);
    else document.addEventListener('mryg:loaded', () => setTimeout(open, 150), { once: true });
  }

  /** Fit the hero to the screen: tell the CSS how far down the page it starts
   *  (header + nav + ticker, plus the banner on category pages). The CSS turns
   *  that into the hero height; see "Hero / featured story" in style.css. */
  function initHeroFit() {
    const set = () => $$('.feature-split').forEach(el => {
      const top = el.getBoundingClientRect().top + window.scrollY;
      el.style.setProperty('--hero-top', `${Math.round(top)}px`);
    });
    set();
    let t;
    window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(set, 120); });
    window.addEventListener('load', set, { once: true });
    document.fonts?.ready.then(set);
  }

  /** Lazy-load any image that doesn't set its own policy */
  function initLazyImages() {
    $$('img:not([loading]):not([fetchpriority])').forEach(im => { im.loading = 'lazy'; });
  }

  /** Close the mobile offcanvas after choosing a link */
  function initOffcanvasLinks() {
    const menu = $('#mainMenu');
    if (!menu || !window.bootstrap) return;
    // While the phone menu is open, lift the nav (which contains it) above the top bar
    menu.addEventListener('show.bs.offcanvas', () => document.body.classList.add('menu-open'));
    menu.addEventListener('hidden.bs.offcanvas', () => document.body.classList.remove('menu-open'));
    menu.addEventListener('click', e => {
      const link = e.target.closest('a.nav-link:not(.dropdown-toggle), a.dropdown-item');
      if (link && menu.classList.contains('show')) bootstrap.Offcanvas.getInstance(menu)?.hide();
    });
  }

  /** Focus the search box when the search panel opens */
  function initSearch() {
    const panel = $('#searchBar');
    if (!panel) return;
    const icon = $('.nav-search i');
    panel.addEventListener('shown.bs.collapse', () => panel.querySelector('input')?.focus());
    // search icon ↔ close icon
    panel.addEventListener('show.bs.collapse', () => { if (icon) icon.className = 'bi bi-x-lg'; });
    panel.addEventListener('hide.bs.collapse', () => { if (icon) icon.className = 'bi bi-search'; });
  }

  /** Page loader: fade out once everything has loaded (never longer than 4s) */
  function initLoader() {
    const el = $('#pageLoader');
    if (!el) return;
    let done = false;
    const hide = () => {
      if (done) return;
      done = true;
      el.classList.add('is-hidden');
      setTimeout(() => { el.remove(); document.dispatchEvent(new Event('mryg:loaded')); }, 600);
    };
    if (document.readyState === 'complete') hide();
    else window.addEventListener('load', hide, { once: true });
    setTimeout(hide, 4000);
  }

  /* ======================================================================
     6. INIT
     ====================================================================== */
  initLoader();   // runs as soon as the (deferred) script executes

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initAuth();
    renderTopbar();
    initActiveNav();
    renderTicker();

    const page = document.body.dataset.page;
    if (page === 'home') {
      renderHero();
      renderLive();
      renderBlocks();
      renderMarket();
      renderMedia();
    }
    if (page === 'article') renderArticle();
    if (page === 'category') renderCategoryPage();
    renderSidebar();

    initScroll();
    initScrollers();
    initLiveRefresh();
    initFontTools();
    initCopyLink();
    initNewsletter();
    initOffcanvasLinks();
    initSearch();
    initLazyImages();
    initHeroFit();
    initWelcome();
  });

  // Exposed for future API wiring / debugging
  window.MRYG = { CATEGORIES, NEWS, VIDEOS, PHOTOS, STORIES, SCHEDULE, MARKET, toBn, bnDate, ago, renderBlocks, renderSidebar };
})();
