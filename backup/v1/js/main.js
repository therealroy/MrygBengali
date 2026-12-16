/* ==========================================================================
   MRYG বাংলা — main.js
   Vanilla JS. Sections:
     1. Data (dummy — replace with API calls later)
     2. Helpers (Bengali digits, dates, time-ago)
     3. Card templates
     4. Renderers (home, sidebar, article, category)
     5. UI behaviour (theme, sticky nav, back-to-top, ticker, scrollers)
     6. Init
   ========================================================================== */
(function () {
  'use strict';

  /* ======================================================================
     1. DATA
     Every list below has the same shape an API would return. To go live,
     replace these arrays with fetch() results and call the renderers.
     ====================================================================== */

  /** Category slug → Bengali label */
  const CATEGORIES = {
    rajya: 'রাজ্য', kolkata: 'কলকাতা', desh: 'দেশ', bidesh: 'বিদেশ',
    khela: 'খেলা', binodon: 'বিনোদন', byabsa: 'ব্যবসা', lifestyle: 'লাইফস্টাইল',
    projukti: 'প্রযুক্তি', video: 'ভিডিও', photo: 'ফটো',
    shiksha: 'শিক্ষা', swasthya: 'স্বাস্থ্য', jyotish: 'জ্যোতিষ',
    chakri: 'চাকরি', dharma: 'ধর্ম', webstory: 'ওয়েব স্টোরি'
  };

  /** Placeholder image (stable per seed) */
  const img = (seed, w = 800, h = 450) => `https://picsum.photos/seed/mryg${seed}/${w}/${h}`;

  /**
   * News items.
   * time  = minutes since published (an API would send an ISO date instead)
   * featured = shown in the homepage hero
   */
  const NEWS = [
    // রাজ্য
    { id: 1,  category: 'rajya', title: 'রাজ্যে নতুন শিল্পনীতি ঘোষণা, কর্মসংস্থানের বড় সুযোগ তৈরির আশ্বাস', image: img(1), time: 5, featured: true },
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
    { id: 15, category: 'bidesh', title: 'জলবায়ু সম্মেলনে ঐকমত্যে পৌঁছল বিশ্বের শীর্ষ দেশগুলি', image: img(15), time: 33, featured: true },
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
    { id: 24, category: 'binodon', title: 'বড়দিনে মুক্তি পাচ্ছে বছরের সবচেয়ে প্রতীক্ষিত বাংলা ছবি', image: img(24), time: 25 },
    { id: 25, category: 'binodon', title: 'আন্তর্জাতিক চলচ্চিত্র উৎসবে পুরস্কৃত বাঙালি পরিচালক', image: img(25), time: 88 },
    { id: 26, category: 'binodon', title: 'নতুন ওয়েব সিরিজের ট্রেলার প্রকাশ, সোশ্যাল মিডিয়ায় ঝড়', image: img(26), time: 210 },
    { id: 27, category: 'binodon', title: 'সঙ্গীতমেলায় মাতলেন শহরের তরুণ শিল্পীরা', image: img(27), time: 380 },
    { id: 28, category: 'binodon', title: 'জনপ্রিয় ধারাবাহিকে আসছে বড় চমক', image: img(28), time: 800 },
    // ব্যবসা
    { id: 29, category: 'byabsa', title: 'শেয়ার বাজারে রেকর্ড উত্থান, সূচক ছুঁল নতুন উচ্চতা', image: img(29), time: 40 },
    { id: 30, category: 'byabsa', title: 'সোনার দামে বড় পতন, বিয়ের মরসুমে স্বস্তি ক্রেতাদের', image: img(30), time: 125 },
    { id: 31, category: 'byabsa', title: 'স্টার্টআপে বিনিয়োগ বাড়ছে, এগিয়ে পূর্ব ভারত', image: img(31), time: 280 },
    { id: 32, category: 'byabsa', title: 'পেট্রোল-ডিজেলের দাম অপরিবর্তিত, জানাল তেল সংস্থাগুলি', image: img(32), time: 450 },
    { id: 33, category: 'byabsa', title: 'সুদের হার নিয়ে নতুন সিদ্ধান্ত শীর্ষ ব্যাঙ্কের', image: img(33), time: 900 },
    // প্রযুক্তি
    { id: 34, category: 'projukti', title: 'বাজারে এল নতুন স্মার্টফোন, জেনে নিন দাম ও ফিচার', image: img(34), time: 55 },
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

  // Demo view counts (an API would send these)
  NEWS.forEach(n => { if (n.views == null) n.views = (n.id * 7919) % 90000 + 1000; });

  const DEFAULT_EXCERPT = 'ঘটনার বিস্তারিত তুলে ধরলেন আমাদের প্রতিনিধি। জানুন কী বলছেন সংশ্লিষ্ট সকলে এবং এরপর কী হতে চলেছে।';

  const VIDEOS = [
    { id: 101, title: 'সকালের শিরোনাম: এক নজরে আজকের বড় খবর', image: img('v1'), duration: '4:32' },
    { id: 102, title: 'বিশেষ প্রতিবেদন: শীতের শহরে ব্যস্ত বাজার', image: img('v2'), duration: '6:10' },
    { id: 103, title: 'ম্যাচ শেষে কী বললেন অধিনায়ক? শুনুন', image: img('v3'), duration: '2:45' },
    { id: 104, title: 'নতুন মেট্রো রুটের প্রথম যাত্রার ভিডিও', image: img('v4'), duration: '3:18' },
    { id: 105, title: 'রান্নাঘর: পাঁচ মিনিটে শীতের পিঠে', image: img('v5'), duration: '5:02' },
    { id: 106, title: 'বাজার বিশ্লেষণ: কোথায় বিনিয়োগ করবেন', image: img('v6'), duration: '8:40' },
    { id: 107, title: 'প্রযুক্তি রিভিউ: নতুন ফোন কেমন হল', image: img('v7'), duration: '7:15' },
    { id: 108, title: 'তারকার মুখোমুখি: নতুন ছবি নিয়ে আড্ডা', image: img('v8'), duration: '12:05' }
  ];

  const PHOTOS = [
    { id: 201, title: 'আলোয় ঝলমলে শহরের বড়দিনের প্রস্তুতি', image: img('p1', 600, 800), count: 12 },
    { id: 202, title: 'কুয়াশার চাদরে মোড়া পাহাড়', image: img('p2', 600, 420), count: 8 },
    { id: 203, title: 'গ্যালারিতে উচ্ছ্বাস, জয়ের মুহূর্ত', image: img('p3', 600, 620), count: 15 },
    { id: 204, title: 'বইমেলার প্রস্তুতির ছবি', image: img('p4', 600, 720), count: 10 },
    { id: 205, title: 'সুন্দরবনের অজানা রূপ', image: img('p5', 600, 480), count: 9 },
    { id: 206, title: 'লাল কার্পেটে তারকাদের সাজ', image: img('p6', 600, 680), count: 20 },
    { id: 207, title: 'শীতের সবজি বাজারে ভিড়', image: img('p7', 600, 450), count: 7 },
    { id: 208, title: 'গঙ্গার ঘাটে ভোরের আলো', image: img('p8', 600, 760), count: 11 }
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

  /* ======================================================================
     2. HELPERS
     ====================================================================== */
  const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  const BN_DAYS = ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'];
  const BN_MONTHS = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /** Convert 0–9 to ০–৯ */
  const toBn = value => String(value).replace(/\d/g, d => BN_DIGITS[d]);

  /** Escape text before inserting into HTML (keeps API data safe) */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /** "বুধবার, ১৬ ডিসেম্বর ২০২৬" */
  const bnDate = (d = new Date()) =>
    `${BN_DAYS[d.getDay()]}, ${toBn(d.getDate())} ${BN_MONTHS[d.getMonth()]} ${toBn(d.getFullYear())}`;

  /** "১৬ ডিসেম্বর ২০২৬, ১০:৩৫" */
  const bnDateTime = d => {
    const pad = n => String(n).padStart(2, '0');
    return `${toBn(d.getDate())} ${BN_MONTHS[d.getMonth()]} ${toBn(d.getFullYear())}, ${toBn(pad(d.getHours()))}:${toBn(pad(d.getMinutes()))}`;
  };

  /** minutes → "৫ মিনিট আগে" / "২ ঘণ্টা আগে" / "১ দিন আগে" */
  const timeAgo = mins => {
    if (mins < 1) return 'এইমাত্র';
    if (mins < 60) return `${toBn(mins)} মিনিট আগে`;
    if (mins < 1440) return `${toBn(Math.floor(mins / 60))} ঘণ্টা আগে`;
    return `${toBn(Math.floor(mins / 1440))} দিন আগে`;
  };

  const catLabel = slug => CATEGORIES[slug] || 'খবর';
  const articleUrl = n => `article.html?id=${encodeURIComponent(n.id)}`;
  const categoryUrl = slug => `category.html?cat=${encodeURIComponent(slug)}`;
  const getParam = key => new URLSearchParams(location.search).get(key);

  const latest = (count = NEWS.length) => [...NEWS].sort((a, b) => a.time - b.time).slice(0, count);
  const byCategory = slug => latest().filter(n => n.category === slug);
  const mostViewed = () => [...NEWS].sort((a, b) => b.views - a.views);

  /* ======================================================================
     3. CARD TEMPLATES
     ====================================================================== */

  /** Big vertical card with image, tag, headline and excerpt */
  const tplBig = n => `
    <article class="news-card card-big">
      <a href="${articleUrl(n)}" class="thumb ratio ratio-16x9"><img src="${n.image}" alt="${esc(n.title)}" loading="lazy"></a>
      <div class="card-body-p">
        <a href="${categoryUrl(n.category)}" class="cat-tag">${catLabel(n.category)}</a>
        <h3 class="news-title"><a href="${articleUrl(n)}">${esc(n.title)}</a></h3>
        <p class="excerpt clamp-2">${esc(n.excerpt || DEFAULT_EXCERPT)}</p>
        <span class="meta"><i class="bi bi-clock me-1"></i>${timeAgo(n.time)}</span>
      </div>
    </article>`;

  /** Grid card (category page, related news) */
  const tplGrid = n => `
    <article class="news-card">
      <a href="${articleUrl(n)}" class="thumb ratio ratio-16x9"><img src="${n.image}" alt="${esc(n.title)}" loading="lazy"></a>
      <div class="card-body-p">
        <a href="${categoryUrl(n.category)}" class="cat-tag">${catLabel(n.category)}</a>
        <h3 class="news-title clamp-3"><a href="${articleUrl(n)}">${esc(n.title)}</a></h3>
        <span class="meta"><i class="bi bi-clock me-1"></i>${timeAgo(n.time)}</span>
      </div>
    </article>`;

  /** Small horizontal card: thumbnail left, headline right */
  const tplSmall = n => `
    <article class="news-card card-h">
      <a href="${articleUrl(n)}" class="thumb"><img src="${n.image}" alt="${esc(n.title)}" loading="lazy"></a>
      <div>
        <h4 class="news-title clamp-3"><a href="${articleUrl(n)}">${esc(n.title)}</a></h4>
        <span class="meta"><i class="bi bi-clock me-1"></i>${timeAgo(n.time)}</span>
      </div>
    </article>`;

  /** Image card with gradient overlay (hero) */
  const tplOverlay = (n, extraClass = '', eager = false) => `
    <a href="${articleUrl(n)}" class="card-overlay ${extraClass}">
      <img src="${n.image}" alt="${esc(n.title)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}>
      <div class="overlay-body">
        <span class="cat-tag">${catLabel(n.category)}</span>
        <h2 class="news-title">${esc(n.title)}</h2>
        <span class="meta"><i class="bi bi-clock me-1"></i>${timeAgo(n.time)}</span>
      </div>
    </a>`;

  const tplVideo = v => `
    <a href="${categoryUrl('video')}" class="video-card d-block">
      <div class="thumb">
        <img src="${v.image}" alt="${esc(v.title)}" loading="lazy">
        <span class="play-icon"><i class="bi bi-play-fill"></i></span>
        <span class="duration">${toBn(v.duration)}</span>
      </div>
      <h3 class="news-title clamp-2">${esc(v.title)}</h3>
    </a>`;

  const tplPhoto = p => `
    <a href="${categoryUrl('photo')}" class="photo-card">
      <img src="${p.image}" alt="${esc(p.title)}" loading="lazy">
      <span class="photo-count"><i class="bi bi-camera-fill me-1"></i>${toBn(p.count)}টি ছবি</span>
      <div class="overlay-body"><h3 class="news-title">${esc(p.title)}</h3></div>
    </a>`;

  const tplStory = s => `
    <a href="${categoryUrl('webstory')}" class="story-card">
      <img src="${s.image}" alt="${esc(s.title)}" loading="lazy">
      <span class="story-icon"><i class="bi bi-collection-play"></i></span>
      <h3 class="story-title">${esc(s.title)}</h3>
    </a>`;

  /* ======================================================================
     4. RENDERERS
     ====================================================================== */
  const fill = (sel, html) => { const el = typeof sel === 'string' ? $(sel) : sel; if (el) el.innerHTML = html; return el; };

  /** Breaking news ticker (list is duplicated so the CSS loop is seamless) */
  function renderTicker() {
    const track = $('#tickerTrack');
    if (!track) return;
    const items = latest(8).map(n => `<a href="${articleUrl(n)}">${esc(n.title)}</a>`).join('');
    track.innerHTML = items + items;
    // Keep a constant speed (~70px/s) whatever the content length
    requestAnimationFrame(() => {
      const seconds = Math.max(20, Math.round(track.scrollWidth / 2 / 70));
      track.style.setProperty('--ticker-duration', `${seconds}s`);
    });
  }

  /** Hero: lead story + 2×2 grid + latest list */
  function renderHero() {
    const featured = NEWS.filter(n => n.featured);
    const pool = [...featured, ...latest().filter(n => !n.featured)];
    const [lead, ...rest] = pool;
    fill('#heroLead', tplOverlay(lead, 'hero-lead', true));
    fill('#heroGrid', rest.slice(0, 4).map(n => `<div class="col-6">${tplOverlay(n)}</div>`).join(''));
  }

  function renderLatestList(sel, count = 12) {
    fill(sel, latest(count).map(n => `
      <li>
        <span class="time"><i class="bi bi-clock me-1"></i>${timeAgo(n.time)}</span>
        <a href="${articleUrl(n)}">${esc(n.title)}</a>
      </li>`).join(''));
  }

  function renderTopHeadlines() {
    fill('#topHeadlines', latest(6).map(n => `<li><a href="${articleUrl(n)}">${esc(n.title)}</a></li>`).join(''));
  }

  /** Every [data-render="cat-block"]: 1 big card + 4 small horizontal cards */
  function renderCategoryBlocks() {
    $$('[data-render="cat-block"]').forEach(el => {
      const items = byCategory(el.dataset.cat);
      if (!items.length) return;
      const [big, ...small] = items;
      el.innerHTML = `
        <div class="col-md-6">${tplBig(big)}</div>
        <div class="col-md-6 d-grid gap-2 align-content-start">${small.slice(0, 4).map(tplSmall).join('')}</div>`;
    });
  }

  function renderMedia() {
    fill('#videoScroll', VIDEOS.map(tplVideo).join(''));
    fill('#photoGrid', PHOTOS.map(tplPhoto).join(''));
    fill('#storyScroll', STORIES.map(tplStory).join(''));
  }

  /** Sidebar: trending, most-read tab, latest tab */
  function renderSidebar() {
    const ranked = mostViewed();
    fill('#trendingList', ranked.slice(0, 5).map((n, i) => `
      <li><span class="trending-num">${toBn(i + 1)}</span><a href="${articleUrl(n)}">${esc(n.title)}</a></li>`).join(''));
    fill('#mostReadList', ranked.slice(5, 10).map(tplSmall).join(''));
    fill('#sideLatestList', latest(5).map(tplSmall).join(''));
  }

  /** Article page: fill the template from ?id= */
  function renderArticle() {
    const id = Number(getParam('id'));
    const n = NEWS.find(x => x.id === id) || NEWS[0];
    const published = new Date(Date.now() - n.time * 60000);

    document.title = `${n.title} | MRYG বাংলা`;
    $$('[data-article="title"]').forEach(el => { el.textContent = n.title; });
    $$('[data-article="category"]').forEach(el => { el.textContent = catLabel(n.category); el.href = categoryUrl(n.category); });
    fill('[data-article="date"]', `<i class="bi bi-calendar3 me-1"></i>${bnDateTime(published)}`);
    fill('[data-article="ago"]', `<i class="bi bi-clock me-1"></i>${timeAgo(n.time)}`);
    const image = $('[data-article="image"]');
    if (image) { image.src = img(n.id, 1200, 675); image.alt = n.title; }

    // Share links
    const url = encodeURIComponent(location.href);
    const text = encodeURIComponent(n.title);
    const share = { fb: `https://www.facebook.com/sharer/sharer.php?u=${url}`, x: `https://twitter.com/intent/tweet?url=${url}&text=${text}`, wa: `https://wa.me/?text=${text}%20${url}` };
    Object.entries(share).forEach(([k, href]) => $$(`[data-share="${k}"]`).forEach(a => { a.href = href; }));

    // Related: same category first, then latest
    const related = [...byCategory(n.category), ...latest()].filter((x, i, arr) => x.id !== n.id && arr.findIndex(y => y.id === x.id) === i).slice(0, 6);
    fill('#relatedGrid', related.map(r => `<div class="col-sm-6 col-lg-4">${tplGrid(r)}</div>`).join(''));
  }

  /** Category page: banner, grid and client-side pagination */
  function renderCategoryPage() {
    const PER_PAGE = 12;
    const slug = getParam('cat');
    const query = (getParam('q') || '').trim();
    let title, items;

    if (query) {
      title = `অনুসন্ধান: “${query}”`;
      items = latest().filter(n => n.title.includes(query) || catLabel(n.category).includes(query));
    } else {
      title = CATEGORIES[slug] ? CATEGORIES[slug] : 'সর্বশেষ খবর';
      items = slug && CATEGORIES[slug] ? byCategory(slug) : [];
      if (!items.length) items = latest();
      // Demo only: repeat items to simulate a long, paginated API result
      const base = items;
      for (let i = 1; items.length < 36; i++) {
        items = items.concat(base.map(n => ({ ...n, image: img(`${n.id}x${i}`), time: n.time + i * 180 })));
      }
      items = items.slice(0, 36);
    }

    document.title = `${title} | MRYG বাংলা`;
    fill('#catTitle', esc(title));
    fill('#catCrumb', esc(title));
    fill('#catDesc', query ? `${toBn(items.length)}টি খবর পাওয়া গেছে` : `${esc(title)} বিভাগের সর্বশেষ খবর, বিশ্লেষণ ও বিশেষ প্রতিবেদন।`);

    const grid = $('#catGrid');
    const pager = $('#pagination');
    if (!grid) return;
    const pages = Math.max(1, Math.ceil(items.length / PER_PAGE));

    const show = page => {
      page = Math.min(Math.max(1, page), pages);
      const slice = items.slice((page - 1) * PER_PAGE, page * PER_PAGE);
      grid.innerHTML = slice.length
        ? slice.map(n => `<div class="col-sm-6 col-lg-4 col-xl-3">${tplGrid(n)}</div>`).join('')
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
        grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
    show(Number(getParam('page')) || 1);
  }

  /* ======================================================================
     5. UI BEHAVIOUR
     ====================================================================== */

  /** Bengali date in the top bar */
  function initDate() {
    $$('.js-date').forEach(el => { el.textContent = bnDate(); });
  }

  /** Dark mode toggle, saved in localStorage */
  function initTheme() {
    const btn = $('#themeToggle');
    const root = document.documentElement;
    const apply = dark => {
      root.setAttribute('data-theme', dark ? 'dark' : 'light');
      root.setAttribute('data-bs-theme', dark ? 'dark' : 'light');
      if (btn) {
        btn.innerHTML = dark ? '<i class="bi bi-sun-fill"></i>' : '<i class="bi bi-moon-stars"></i>';
        btn.setAttribute('aria-label', dark ? 'লাইট মোড' : 'ডার্ক মোড');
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

  /** Sticky navbar shadow + back-to-top button */
  function initScroll() {
    const nav = $('#mainNav');
    const toTop = $('#backToTop');
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      // Shadow only once the navbar is actually stuck to the top
      if (nav) nav.classList.toggle('scrolled', y > 0 && nav.getBoundingClientRect().top <= 0);
      if (toTop) toTop.classList.toggle('show', y > 500);
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) { requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
    if (toTop) toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    update();
  }

  /** Prev/next arrows for horizontal scrollers (video carousel, web stories) */
  function initScrollers() {
    $$('[data-scroll-target]').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = $(btn.dataset.scrollTarget);
        if (!target) return;
        const dir = Number(btn.dataset.dir) || 1;
        target.scrollBy({ left: dir * target.clientWidth * 0.8, behavior: 'smooth' });
      });
    });
  }

  /** Highlight the current menu item */
  function initActiveNav() {
    const page = document.body.dataset.page;
    const cat = getParam('cat');
    $$('#mainMenu .nav-link[data-cat], .nav-quick a[data-cat]').forEach(link => {
      const active = (page === 'home' && link.dataset.cat === 'home') || (page === 'category' && link.dataset.cat === cat);
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'page');
    });
    // Bring the active quick link into view on the mobile strip
    const strip = $('.nav-quick');
    const current = strip && strip.querySelector('a.active');
    if (current) strip.scrollLeft = current.offsetLeft - strip.clientWidth / 2 + current.offsetWidth / 2;
  }

  /** Font-size changer for the article body */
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
        setTimeout(() => { btn.innerHTML = '<i class="bi bi-link-45deg"></i>'; }, 1800);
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
      msg.style.color = ok ? '#7CDB8A' : '#FF8A8A';
      if (ok) form.reset();
    }));
  }

  /** Make sure every image without an explicit policy is lazy-loaded */
  function initLazyImages() {
    $$('img:not([loading]):not([fetchpriority])').forEach(im => { im.loading = 'lazy'; });
  }

  /** Close the mobile offcanvas after choosing a link */
  function initOffcanvasLinks() {
    const menu = $('#mainMenu');
    if (!menu || !window.bootstrap) return;
    menu.addEventListener('click', e => {
      const link = e.target.closest('a.nav-link:not(.dropdown-toggle), a.dropdown-item');
      if (link && menu.classList.contains('show')) bootstrap.Offcanvas.getInstance(menu)?.hide();
    });
  }

  /* ======================================================================
     6. INIT
     ====================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initDate();
    initActiveNav();
    renderTicker();

    const page = document.body.dataset.page;
    if (page === 'home') {
      renderHero();
      renderLatestList('#latestList', 15);
      renderTopHeadlines();
      renderCategoryBlocks();
      renderMedia();
    }
    if (page === 'article') renderArticle();
    if (page === 'category') renderCategoryPage();
    renderSidebar();

    initScroll();
    initScrollers();
    initFontTools();
    initCopyLink();
    initNewsletter();
    initOffcanvasLinks();
    initLazyImages();
  });

  // Expose data + renderers for future API wiring / debugging
  window.MRYG = { CATEGORIES, NEWS, VIDEOS, PHOTOS, STORIES, toBn, bnDate, timeAgo, renderCategoryBlocks, renderSidebar };
})();
