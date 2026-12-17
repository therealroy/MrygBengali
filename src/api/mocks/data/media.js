/* Mock videos, photo galleries and web stories. */

const NOW = Date.now();
const img = (seed, w = 800, h = 450) => `https://picsum.photos/seed/mryg${seed}/${w}/${h}`;
const ago = (minutes) => new Date(NOW - minutes * 60000).toISOString();

const HLS = 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8';
const MP4 = 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';

/* [slug, title, seconds, views, category, minutesAgo] */
const VIDEO_ROWS = [
  ['morning-headlines-at-a-glance', 'সকালের শিরোনাম: এক নজরে আজকের সব বড় খবর', 272, 24000, 'rajya', 20],
  ['special-report-busy-winter-market', 'বিশেষ প্রতিবেদন: শীতের শহরে ব্যস্ত বাজার', 370, 12000, 'kolkata', 75],
  ['what-captain-said-after-match', 'ম্যাচ শেষে কী বললেন অধিনায়ক? শুনুন', 165, 41000, 'khela', 110],
  ['first-ride-new-metro-route', 'নতুন মেট্রো রুটের প্রথম যাত্রার ভিডিও', 198, 9000, 'kolkata', 160],
  ['winter-pitha-in-five-minutes', 'রান্নাঘর: পাঁচ মিনিটে শীতের পিঠে', 302, 18000, 'lifestyle', 240],
  ['market-analysis-where-to-invest', 'বাজার বিশ্লেষণ: কোথায় বিনিয়োগ করবেন', 520, 7000, 'byabsa', 330],
  ['tech-review-new-phone', 'প্রযুক্তি রিভিউ: নতুন ফোন কেমন হল', 435, 15000, 'projukti', 420],
  ['face-to-face-with-star', 'তারকার মুখোমুখি: নতুন ছবি নিয়ে আড্ডা', 725, 33000, 'binodon', 600],
  ['book-fair-preparations-ground-report', 'গ্রাউন্ড রিপোর্ট: বইমেলার মাঠে শেষ মুহূর্তের প্রস্তুতি', 288, 11000, 'kolkata', 800],
  ['derby-preview-expert-talk', 'ডার্বির আগে বিশেষজ্ঞদের বিশ্লেষণ', 610, 27000, 'khela', 1000],
  ['winter-health-tips-doctor', 'চিকিৎসকের পরামর্শ: শীতে সুস্থ থাকার উপায়', 345, 8000, 'swasthya', 1300],
  ['gangasagar-mela-drone-view', 'ড্রোনের চোখে গঙ্গাসাগর মেলার প্রস্তুতি', 210, 19000, 'dharma', 1700],
];

export const VIDEOS = VIDEO_ROWS.map(([slug, title, duration, views, category, minutes], i) => ({
  id: 101 + i,
  slug,
  title,
  description: `${title}। বিস্তারিত দেখুন MRYG বাংলার এই ভিডিও প্রতিবেদনে। ঘটনাস্থল থেকে আমাদের প্রতিনিধির সরাসরি রিপোর্ট ও বিশেষজ্ঞদের মতামত।`,
  thumbnail: img(`v${i + 1}`),
  videoUrl: i % 2 === 0 ? HLS : MP4,
  duration,
  views,
  category,
  publishedAt: ago(minutes),
}));

const CAPTIONS = [
  'ভোরের আলোয় অন্য রূপে শহর',
  'ক্যামেরাবন্দি মুহূর্ত',
  'উৎসাহী মানুষের ভিড়',
  'শেষ মুহূর্তের প্রস্তুতি',
  'রঙিন আলোয় সেজেছে চারপাশ',
  'কাছ থেকে দেখা',
  'দিনের সেরা ছবি',
  'ফ্রেমে ধরা পড়ল ব্যস্ততা',
];

/* [slug, title, photoCount, minutesAgo] */
const GALLERY_ROWS = [
  ['city-christmas-preparations', 'আলোয় ঝলমলে শহরে বড়দিনের প্রস্তুতি', 12, 30],
  ['hills-wrapped-in-fog', 'কুয়াশার চাদরে মোড়া পাহাড়', 8, 120],
  ['gallery-celebrates-victory', 'গ্যালারিতে উচ্ছ্বাস, জয়ের মুহূর্ত', 15, 200],
  ['book-fair-preparations-photos', 'বইমেলার প্রস্তুতির ছবি', 10, 300],
  ['unknown-face-of-sundarbans', 'সুন্দরবনের অজানা রূপ', 9, 420],
  ['stars-on-red-carpet', 'লাল কার্পেটে তারকাদের সাজ', 20, 520],
  ['winter-vegetable-market-crowd', 'শীতের সবজি বাজারে ভিড়', 7, 700],
  ['morning-light-at-ganga-ghat', 'গঙ্গার ঘাটে ভোরের আলো', 11, 900],
  ['tram-ride-through-old-kolkata', 'ট্রামে চেপে পুরনো কলকাতা', 9, 1200],
  ['tea-gardens-of-darjeeling', 'দার্জিলিংয়ের চা-বাগানে একদিন', 10, 1500],
  ['potters-of-kumartuli', 'কুমোরটুলির শিল্পীদের ব্যস্ততা', 8, 1900],
  ['migratory-birds-in-wetlands', 'জলাভূমিতে পরিযায়ী পাখির ভিড়', 12, 2400],
];

export const GALLERIES = GALLERY_ROWS.map(([slug, title, count, minutes], i) => ({
  id: 201 + i,
  slug,
  title,
  description: `${title} — MRYG বাংলার চিত্রসাংবাদিকদের ক্যামেরায় ধরা পড়া বিশেষ মুহূর্ত।`,
  cover: img(`p${i + 1}`, 900, 700),
  count,
  publishedAt: ago(minutes),
  photos: Array.from({ length: count }, (_, k) => ({
    id: (201 + i) * 100 + k + 1,
    url: img(`g${i + 1}-${k + 1}`, 1200, 800),
    caption: `${CAPTIONS[k % CAPTIONS.length]}।`,
    credit: 'ছবি: MRYG বাংলা',
    width: 1200,
    height: 800,
  })),
}));

/* [slug, title, minutesAgo, slide texts] */
const STORY_ROWS = [
  ['winter-travel-top-7', 'শীতে ঘুরতে যাওয়ার সেরা ৭ জায়গা', 40, ['দার্জিলিং: কাঞ্চনজঙ্ঘার হাতছানি', 'সুন্দরবন: ম্যানগ্রোভের রহস্য', 'বিষ্ণুপুর: টেরাকোটার শহর', 'দিঘা: সমুদ্রের ঢেউ']],
  ['restaurant-style-biryani-at-home', 'ঘরেই বানান রেস্তোরাঁর স্বাদের বিরিয়ানি', 90, ['ভালো বাসমতী চাল বেছে নিন', 'মাংস ম্যারিনেট করুন অন্তত দু’ঘণ্টা', 'দমে রান্নাই আসল রহস্য', 'আলু আর ডিম ছাড়া কলকাতা বিরিয়ানি অসম্পূর্ণ']],
  ['5-tips-stop-hair-fall', 'চুল পড়া রুখতে ৫ টিপস', 150, ['প্রোটিনযুক্ত খাবার খান', 'নিয়মিত তেল মালিশ', 'রাসায়নিক কম ব্যবহার করুন', 'পর্যাপ্ত ঘুম জরুরি']],
  ['top-5-web-series-this-week', 'এই সপ্তাহের সেরা ৫ ওয়েব সিরিজ', 220, ['রহস্য-রোমাঞ্চে ভরপুর', 'পারিবারিক গল্প', 'ঐতিহাসিক প্রেক্ষাপট', 'কমেডি সিরিজ']],
  ['easy-ways-to-save-money', 'সঞ্চয়ের সহজ উপায়', 300, ['মাসের শুরুতেই বাজেট করুন', 'অপ্রয়োজনীয় খরচ লিখে রাখুন', 'নিয়মিত সঞ্চয় প্রকল্পে টাকা রাখুন', 'জরুরি তহবিল তৈরি করুন']],
  ['save-phone-battery', 'ফোনের ব্যাটারি বাঁচানোর কৌশল', 380, ['স্ক্রিনের উজ্জ্বলতা কমান', 'অপ্রয়োজনীয় অ্যাপ বন্ধ রাখুন', 'ব্যাটারি সেভার চালু করুন', 'আসল চার্জার ব্যবহার করুন']],
  ['christmas-home-decor-ideas', 'বড়দিনের ঘর সাজানোর আইডিয়া', 460, ['আলোর মালা', 'ছোট্ট ক্রিসমাস ট্রি', 'হাতে তৈরি তারা', 'মোমবাতির উষ্ণতা']],
  ['6-benefits-of-daily-walk', 'রোজ হাঁটার ৬টি উপকারিতা', 540, ['হৃদযন্ত্র ভালো থাকে', 'ওজন নিয়ন্ত্রণে থাকে', 'মন ভালো রাখে', 'ঘুম ভালো হয়']],
  ['heritage-sweet-shops-of-kolkata', 'কলকাতার ঐতিহ্যবাহী মিষ্টির দোকান', 700, ['উত্তর কলকাতার রসগোল্লা', 'ভবানীপুরের সন্দেশ', 'বউবাজারের মিষ্টি দই', 'শীতের নলেন গুড়']],
  ['stay-calm-before-exams', 'পরীক্ষার আগে মন শান্ত রাখার উপায়', 900, ['রুটিন মেনে পড়ুন', 'ছোট ছোট বিরতি নিন', 'গভীর শ্বাস নিন', 'রাত জাগবেন না']],
  ['winter-special-recipes', 'শীতের বিশেষ ৪ রেসিপি', 1300, ['নলেন গুড়ের পায়েস', 'পাটিসাপটা', 'ফুলকপির রোস্ট', 'কড়াইশুঁটির কচুরি']],
  ['december-sky-events', 'ডিসেম্বরের আকাশে যা দেখবেন', 1800, ['উল্কাবৃষ্টি', 'উজ্জ্বল বৃহস্পতি', 'শীতের নক্ষত্রমণ্ডল', 'বছরের দীর্ঘতম রাত']],
];

export const WEB_STORIES = STORY_ROWS.map(([slug, title, minutes, texts], i) => ({
  id: 301 + i,
  slug,
  title,
  cover: img(`s${i + 1}`, 360, 640),
  publishedAt: ago(minutes),
  slides: [
    { image: img(`s${i + 1}`, 720, 1280), text: title },
    ...texts.map((text, k) => ({ image: img(`s${i + 1}-${k + 1}`, 720, 1280), text })),
  ],
}));
