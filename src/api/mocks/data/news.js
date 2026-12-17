/**
 * Mock news. 72 hand-written stories across all 17 categories, plus older
 * "archive" copies so category pages and search have enough items to paginate.
 * Every object has exactly the shape the real API will return (see DATA-MODEL.md).
 */
import { CATEGORIES } from './categories';

const NOW = Date.now();
const img = (seed, w = 800, h = 450) => `https://picsum.photos/seed/mryg${seed}/${w}/${h}`;

/* [id, category, slug, title, minutesAgo, flags?, summary?]
   flags: f = featured, b = breaking, l = live, v = has video */
const RAW = [
  // রাজ্য
  [1, 'rajya', 'new-industrial-policy-announced', 'রাজ্যে নতুন শিল্পনীতি ঘোষণা, কর্মসংস্থানের বড় সুযোগ তৈরির আশ্বাস', 4, 'fb',
    'নতুন নীতিতে ছোট ও মাঝারি শিল্পে বিশেষ ছাড়, জেলায় জেলায় শিল্পতালুক গড়ার পরিকল্পনা। আগামী তিন বছরে কয়েক লক্ষ কর্মসংস্থানের লক্ষ্য।'],
  [2, 'rajya', 'north-bengal-heavy-rain-alert', 'উত্তরবঙ্গে টানা বৃষ্টি, একাধিক জেলায় জারি সতর্কতা', 48, 'b'],
  [3, 'rajya', 'panchayat-digital-services-launched', 'পঞ্চায়েত স্তরে ডিজিটাল পরিষেবা চালু, উপকৃত হবেন লক্ষাধিক মানুষ', 130],
  [4, 'rajya', 'sundarbans-tourism-project-foundation', 'সুন্দরবনে নতুন পর্যটন প্রকল্পের শিলান্যাস', 260],
  [5, 'rajya', 'school-winter-holiday-list', 'রাজ্যের স্কুলগুলিতে শীতের ছুটির তালিকা প্রকাশ', 400],
  // কলকাতা
  [6, 'kolkata', 'metro-new-route-trial-run', 'মেট্রোর নতুন রুটে পরীক্ষামূলক যাত্রা শুরু, খুশি নিত্যযাত্রীরা', 12, 'f'],
  [7, 'kolkata', 'park-street-christmas-lights', 'বড়দিনের আগে আলোয় সাজছে পার্ক স্ট্রিট', 75],
  [8, 'kolkata', 'kolkata-temperature-drops-14-degrees', 'শহরে বাড়ছে শীতের আমেজ, পারদ নামল ১৪ ডিগ্রিতে', 190],
  [9, 'kolkata', 'kolkata-book-fair-theme-announced', 'কলকাতা বইমেলার প্রস্তুতি তুঙ্গে, ঘোষণা হল এবারের থিম দেশ', 320],
  [70, 'kolkata', 'kolkata-water-supply-shutdown', 'শহরে জলপ্রকল্পের কাজ, কয়েকটি এলাকায় বন্ধ থাকবে জল সরবরাহ', 15, 'b'],
  // দেশ
  [72, 'desh', 'live-parliament-winter-session', 'লাইভ আপডেট: সংসদের শীতকালীন অধিবেশনে উত্তপ্ত বিতর্ক', 2, 'bl',
    'অধিবেশনের প্রতিটি মুহূর্তের আপডেট। বিলের পক্ষে-বিপক্ষে কী বলছেন সাংসদেরা, জানুন সরাসরি।'],
  [10, 'desh', 'important-bill-tabled-winter-session', 'সংসদের শীতকালীন অধিবেশনে পেশ হল গুরুত্বপূর্ণ বিল', 20, 'f'],
  [11, 'desh', 'ten-new-high-speed-trains', 'দেশজুড়ে চালু হচ্ছে আরও দশটি দ্রুতগতির ট্রেন', 95],
  [12, 'desh', 'new-support-scheme-for-farmers', 'কৃষকদের জন্য নতুন সহায়তা প্রকল্প ঘোষণা কেন্দ্রের', 150],
  [13, 'desh', 'dense-fog-north-india-flights-trains', 'উত্তর ভারতে ঘন কুয়াশা, বিঘ্নিত বিমান ও রেল চলাচল', 300],
  [14, 'desh', 'successful-satellite-launch', 'মহাকাশ গবেষণায় নতুন সাফল্য, সফল উপগ্রহ উৎক্ষেপণ', 520],
  // বিদেশ
  [15, 'bidesh', 'climate-summit-consensus', 'জলবায়ু সম্মেলনে ঐকমত্যে পৌঁছল বিশ্বের শীর্ষ দেশগুলি', 33, 'b'],
  [16, 'bidesh', 'europe-heavy-snowfall', 'ইউরোপে তীব্র তুষারপাত, জনজীবন বিপর্যস্ত', 110],
  [17, 'bidesh', 'international-trade-deal-final-stage', 'আন্তর্জাতিক বাণিজ্য চুক্তি নিয়ে আলোচনা চূড়ান্ত পর্যায়ে', 240],
  [18, 'bidesh', 'mild-earthquake-southeast-asia', 'দক্ষিণ-পূর্ব এশিয়ায় মৃদু ভূমিকম্প, ক্ষয়ক্ষতির খবর নেই', 610],
  [71, 'bidesh', 'new-visa-rules-for-indians-abroad', 'প্রবাসী ভারতীয়দের জন্য নতুন ভিসা নিয়ম, জেনে নিন কী বদলাল', 220],
  // খেলা
  [19, 'khela', 'last-over-thriller-india-lead-series', 'শেষ ওভারে রুদ্ধশ্বাস জয়, সিরিজে এগিয়ে গেল ভারত', 8, 'fb'],
  [20, 'khela', 'derby-camps-confident', 'ডার্বির আগে চাঙ্গা দুই প্রধানের শিবির', 60],
  [21, 'khela', 'three-state-athletes-national-camp', 'জাতীয় প্রস্তুতি শিবিরে ডাক পেলেন রাজ্যের তিন অ্যাথলিট', 170],
  [22, 'khela', 'bengali-girl-reaches-tennis-final', 'টেনিসে নতুন ইতিহাস, প্রথমবার ফাইনালে বাঙালি তরুণী', 350],
  [23, 'khela', 'new-cricket-selection-committee', 'ক্রিকেটে নতুন নির্বাচক কমিটি ঘোষণা', 700],
  // বিনোদন
  [24, 'binodon', 'most-awaited-bengali-film-christmas-release', 'বড়দিনে মুক্তি পাচ্ছে বছরের সবচেয়ে প্রতীক্ষিত বাংলা ছবি', 25],
  [25, 'binodon', 'bengali-director-wins-international-award', 'আন্তর্জাতিক চলচ্চিত্র উৎসবে পুরস্কৃত বাঙালি পরিচালক', 88],
  [26, 'binodon', 'new-web-series-trailer-released', 'নতুন ওয়েব সিরিজের ট্রেলার প্রকাশ, সোশ্যাল মিডিয়ায় ঝড়', 210],
  [27, 'binodon', 'young-artists-music-fair', 'সঙ্গীতমেলায় মাতলেন শহরের তরুণ শিল্পীরা', 380],
  [28, 'binodon', 'big-twist-in-popular-serial', 'জনপ্রিয় ধারাবাহিকে আসছে বড় চমক', 800],
  // ব্যবসা
  [29, 'byabsa', 'stock-market-record-high', 'শেয়ার বাজারে রেকর্ড উত্থান, সূচক ছুঁল নতুন উচ্চতা', 40, '',
    'বিদেশি লগ্নির জোরে দিনভর ঊর্ধ্বমুখী বাজার। ব্যাঙ্ক ও তথ্যপ্রযুক্তি সংস্থার শেয়ারে সবচেয়ে বেশি লাভ।'],
  [30, 'byabsa', 'gold-price-falls-wedding-season', 'সোনার দামে বড় পতন, বিয়ের মরসুমে স্বস্তি ক্রেতাদের', 125],
  [31, 'byabsa', 'startup-investment-east-india', 'স্টার্টআপে বিনিয়োগ বাড়ছে, এগিয়ে পূর্ব ভারত', 280],
  [32, 'byabsa', 'petrol-diesel-prices-unchanged', 'পেট্রোল-ডিজেলের দাম অপরিবর্তিত, জানাল তেল সংস্থাগুলি', 450],
  [33, 'byabsa', 'central-bank-interest-rate-decision', 'সুদের হার নিয়ে নতুন সিদ্ধান্ত শীর্ষ ব্যাঙ্কের', 900],
  // প্রযুক্তি
  [34, 'projukti', 'new-smartphone-launch-price-features', 'বাজারে এল নতুন স্মার্টফোন, জেনে নিন দাম ও ফিচার', 55, '',
    'উন্নত ক্যামেরা, দীর্ঘস্থায়ী ব্যাটারি আর দ্রুত চার্জিং — মাঝারি বাজেটে কতটা টেক্কা দিতে পারবে নতুন ফোনটি?'],
  [35, 'projukti', 'ai-changing-work-survey', 'কৃত্রিম বুদ্ধিমত্তায় বদলাচ্ছে কাজের ধরন, বলছে সমীক্ষা', 140],
  [36, 'projukti', '5g-reaches-remote-villages', '৫জি পরিষেবা এবার রাজ্যের প্রত্যন্ত গ্রামেও', 330],
  [37, 'projukti', 'rules-to-avoid-cyber-fraud', 'সাইবার প্রতারণা থেকে বাঁচতে মেনে চলুন এই নিয়মগুলি', 480],
  [38, 'projukti', 'ev-demand-new-charging-stations', 'বৈদ্যুতিক গাড়ির চাহিদা বাড়ছে, শহরে নতুন চার্জিং স্টেশন', 1000],
  // লাইফস্টাইল
  [39, 'lifestyle', 'five-home-remedies-winter-skin-care', 'শীতে ত্বকের যত্নে ঘরোয়া পাঁচটি উপায়', 70],
  [40, 'lifestyle', 'easy-christmas-cake-recipe', 'বড়দিনের কেক বাড়িতেই বানান সহজ রেসিপিতে', 160],
  [41, 'lifestyle', 'weekend-getaways-near-city', 'সপ্তাহান্তে ঘুরে আসুন শহরের কাছের এই জায়গাগুলি থেকে', 360],
  [42, 'lifestyle', 'foods-for-healthy-daily-diet', 'সুস্থ থাকতে রোজের খাদ্যতালিকায় রাখুন এই খাবারগুলি', 560],
  [43, 'lifestyle', 'easy-yoga-to-reduce-stress', 'মানসিক চাপ কমাতে যোগব্যায়ামের সহজ কৌশল', 1440],
  // শিক্ষা
  [44, 'shiksha', 'madhyamik-exam-schedule-published', 'মাধ্যমিকের সময়সূচি প্রকাশ, ফেব্রুয়ারিতে শুরু পরীক্ষা', 65],
  [45, 'shiksha', 'new-higher-education-scholarship', 'উচ্চশিক্ষায় নতুন বৃত্তি প্রকল্প, আবেদন শুরু আগামী মাসে', 210],
  [46, 'shiksha', 'smart-classrooms-in-500-schools', 'স্কুলে স্মার্ট ক্লাসরুম, প্রথম ধাপে পাঁচশো বিদ্যালয়', 420],
  [47, 'shiksha', 'university-admission-rules-change', 'বিশ্ববিদ্যালয়ে ভর্তির নিয়মে বড় বদল', 980],
  // স্বাস্থ্য
  [48, 'swasthya', 'winter-cold-cough-doctors-advice', 'শীতে বাড়ছে সর্দি-কাশি, কী বলছেন চিকিৎসকেরা', 35],
  [49, 'swasthya', 'district-hospital-cancer-centre', 'জেলা হাসপাতালে চালু হল আধুনিক ক্যানসার চিকিৎসা কেন্দ্র', 230],
  [50, 'swasthya', 'five-daily-habits-diabetes-control', 'ডায়াবেটিস নিয়ন্ত্রণে রাখতে রোজের পাঁচ অভ্যাস', 510],
  [51, 'swasthya', 'child-vaccination-special-drive', 'শিশুদের টিকাকরণে বিশেষ অভিযান শুরু রাজ্যে', 1200],
  // চাকরি
  [52, 'chakri', '10000-teacher-recruitment-notice', 'রাজ্যে দশ হাজার শিক্ষক নিয়োগের বিজ্ঞপ্তি প্রকাশ', 50, 'b'],
  [53, 'chakri', 'railway-recruitment-last-date', 'রেলে বিভিন্ন পদে নিয়োগ, জেনে নিন আবেদনের শেষ তারিখ', 270],
  [54, 'chakri', 'it-sector-hiring-report', 'তথ্যপ্রযুক্তি ক্ষেত্রে নতুন বছরে বাড়বে নিয়োগ, বলছে রিপোর্ট', 600],
  [55, 'chakri', 'bank-clerk-exam-result', 'ব্যাঙ্কে কেরানি পদে পরীক্ষার ফল প্রকাশ', 1500],
  // জ্যোতিষ
  [56, 'jyotish', 'daily-horoscope-today', 'আজকের রাশিফল: কেমন যাবে আপনার দিন', 90],
  [57, 'jyotish', 'weekly-horoscope-career', 'সাপ্তাহিক রাশিফল: কর্মক্ষেত্রে সুখবর পেতে পারেন যাঁরা', 720],
  [58, 'jyotish', 'new-year-horoscope-forecast', 'নতুন বছরে কোন রাশির ভাগ্য খুলবে', 1800],
  // ধর্ম
  [59, 'dharma', 'christmas-churches-decorated', 'বড়দিন উপলক্ষে সেজে উঠছে শহরের গির্জাগুলি', 100],
  [60, 'dharma', 'gangasagar-mela-preparations', 'গঙ্গাসাগর মেলার প্রস্তুতি শুরু, থাকছে বিশেষ ব্যবস্থা', 480],
  [61, 'dharma', 'tarapith-devotees-crowd', 'তারাপীঠে ভক্তদের ভিড়, পুজো দিতে দীর্ঘ লাইন', 1100],
  // ভিডিও (video stories: the article shows a player)
  [62, 'video', 'video-metro-new-route-first-day', 'ভিডিও: মেট্রোর নতুন রুটে প্রথম দিনের যাত্রা', 30, 'v'],
  [63, 'video', 'video-last-over-thriller-highlights', 'ভিডিও: শেষ ওভারের রোমাঞ্চ, দেখুন ম্যাচের সেরা মুহূর্ত', 140, 'v'],
  [64, 'video', 'video-park-street-christmas-lights', 'ভিডিও: বড়দিনের আলোয় পার্ক স্ট্রিট', 400, 'v'],
  // ফটো
  [65, 'photo', 'photos-foggy-city-morning', 'ছবিতে: কুয়াশার চাদরে ঢাকা শহরের ভোর', 80],
  [66, 'photo', 'photos-book-fair-preparations', 'ছবিতে: বইমেলার প্রস্তুতি', 380],
  [67, 'photo', 'photos-winter-vegetable-market', 'ছবিতে: শীতের সবজি বাজার', 900],
  // ওয়েব স্টোরি
  [68, 'webstory', 'webstory-winter-travel-destinations', 'শীতে ঘোরার সেরা ৭ জায়গা', 150],
  [69, 'webstory', 'webstory-restaurant-style-biryani', 'ঘরেই রেস্তোরাঁর স্বাদের বিরিয়ানি', 700],
];

const AUTHORS = [
  { name: 'নিজস্ব প্রতিবেদক', avatar: null },
  { name: 'সুদীপ্ত বসু', avatar: null },
  { name: 'অনন্যা মুখোপাধ্যায়', avatar: null },
  { name: 'রাহুল দত্ত', avatar: null },
  { name: 'শ্রেয়া চক্রবর্তী', avatar: null },
  { name: 'অরিন্দম ঘোষ', avatar: null },
];

const DATELINE = {
  rajya: 'কলকাতা', kolkata: 'কলকাতা', desh: 'নয়াদিল্লি', bidesh: 'নিজস্ব সংবাদদাতা', khela: 'ক্রীড়া প্রতিবেদক',
  binodon: 'বিনোদন ডেস্ক', byabsa: 'মুম্বই', lifestyle: 'লাইফস্টাইল ডেস্ক', projukti: 'প্রযুক্তি ডেস্ক',
  shiksha: 'কলকাতা', swasthya: 'স্বাস্থ্য ডেস্ক', chakri: 'কর্মসংস্থান ডেস্ক', jyotish: 'জ্যোতিষ ডেস্ক',
  dharma: 'কলকাতা', video: 'ভিডিও ডেস্ক', photo: 'ফটো ডেস্ক', webstory: 'ওয়েব ডেস্ক',
};

const DEFAULT_SUMMARY = 'ঘটনার বিস্তারিত তুলে ধরলেন আমাদের প্রতিনিধি। জানুন কী বলছেন সংশ্লিষ্ট সকলে এবং এরপর কী হতে চলেছে।';

const TAGS = {
  rajya: ['পশ্চিমবঙ্গ', 'প্রশাসন'], kolkata: ['কলকাতা', 'শহর'], desh: ['ভারত', 'কেন্দ্র'], bidesh: ['আন্তর্জাতিক', 'বিশ্ব'],
  khela: ['ক্রিকেট', 'ফুটবল'], binodon: ['টলিউড', 'সিনেমা'], byabsa: ['শেয়ার', 'অর্থনীতি'], lifestyle: ['জীবনযাপন', 'রেসিপি'],
  projukti: ['গ্যাজেট', 'ইন্টারনেট'], shiksha: ['পরীক্ষা', 'পড়াশোনা'], swasthya: ['স্বাস্থ্য', 'চিকিৎসা'],
  chakri: ['নিয়োগ', 'চাকরির খবর'], jyotish: ['রাশিফল', 'জ্যোতিষ'], dharma: ['উৎসব', 'পুজো'],
  video: ['ভিডিও'], photo: ['ছবি'], webstory: ['ওয়েব স্টোরি'],
};

const KEY_POINTS = [
  'প্রথম পর্যায়ে কয়েকটি জেলায় পরীক্ষামূলকভাবে কাজ শুরু।',
  'বিশেষজ্ঞদের মতে দীর্ঘমেয়াদে ইতিবাচক প্রভাব পড়বে।',
  'নির্দিষ্ট সময়ের মধ্যে কাজ শেষ করার লক্ষ্য প্রশাসনের।',
];

const SAMPLE_VIDEOS = [
  'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
  'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
];

const buildContent = (category, summary) => `
<p><strong>${DATELINE[category] || 'কলকাতা'}:</strong> ${summary} দীর্ঘ প্রতীক্ষার পর অবশেষে বড় ঘোষণা। বুধবার এক সাংবাদিক সম্মেলনে বিষয়টি স্পষ্ট করা হয়। সংশ্লিষ্ট মহলের মতে, এই সিদ্ধান্তের ফলে আগামী দিনে সাধারণ মানুষের জীবনযাত্রায় উল্লেখযোগ্য পরিবর্তন আসতে চলেছে।</p>
<p>সূত্রের খবর, গত কয়েক মাস ধরেই এই নিয়ে আলোচনা চলছিল। বিভিন্ন স্তরে মতামত নেওয়ার পর চূড়ান্ত রূপরেখা তৈরি করা হয়েছে। প্রথম পর্যায়ে কয়েকটি জেলায় পরীক্ষামূলকভাবে কাজ শুরু হবে, পরে তা ধাপে ধাপে সর্বত্র ছড়িয়ে দেওয়া হবে।</p>
<blockquote>“মানুষের সুবিধার কথা মাথায় রেখেই এই পদক্ষেপ। আমরা চাই প্রতিটি পরিবার এর সুফল পাক।” — এক আধিকারিক</blockquote>
<h2>কী বলছেন বিশেষজ্ঞরা?</h2>
<p>বিশেষজ্ঞদের একাংশ এই উদ্যোগকে স্বাগত জানিয়েছেন। তাঁদের মতে, সঠিকভাবে রূপায়িত হলে এটি দীর্ঘমেয়াদে ইতিবাচক প্রভাব ফেলবে। তবে কেউ কেউ পরিকাঠামো ও স্বচ্ছতার বিষয়ে আরও নজর দেওয়ার পরামর্শ দিয়েছেন।</p>
<p>অন্যদিকে, সাধারণ মানুষের প্রতিক্রিয়াও মিশ্র। শহরাঞ্চলে অনেকেই আশাবাদী হলেও গ্রামাঞ্চলের বাসিন্দারা চাইছেন দ্রুত কাজ শুরু হোক। স্থানীয় প্রশাসন জানিয়েছে, প্রয়োজনীয় সব প্রস্তুতি নেওয়া হচ্ছে এবং নির্দিষ্ট সময়ের মধ্যেই কাজ শেষ করার লক্ষ্য রয়েছে।</p>
<h2>এরপর কী?</h2>
<p>আগামী সপ্তাহে এই বিষয়ে একটি উচ্চপর্যায়ের বৈঠক হওয়ার কথা। সেখানেই কাজের সময়সীমা ও বাজেট চূড়ান্ত হবে বলে জানা গিয়েছে। বিরোধীরাও বিষয়টির উপর নজর রাখছে।</p>
<p>এই বিষয়ে আরও তথ্য পাওয়া গেলে তা আপডেট করা হবে। সমস্ত খবরের সর্বশেষ আপডেট পেতে চোখ রাখুন MRYG বাংলায়।</p>`.trim();

const readTimeOf = (html) => {
  const words = html.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
};

function makeNews([id, category, slug, title, minutesAgo, flags = '', summary], extra = {}) {
  const cat = CATEGORIES.find((c) => c.slug === category);
  const s = summary || DEFAULT_SUMMARY;
  const content = buildContent(category, s);
  const published = NOW - minutesAgo * 60000;
  return {
    id,
    slug,
    title,
    summary: s,
    content,
    image: img(extra.seed ?? id),
    imageCaption: id % 3 === 0 ? `${cat.nameBn}: ফাইল চিত্র` : 'প্রতীকী ছবি। সৌজন্যে: MRYG বাংলা',
    category: { nameBn: cat.nameBn, slug: cat.slug },
    author: AUTHORS[id % AUTHORS.length],
    tags: [cat.nameBn, ...(TAGS[category] || []), 'সর্বশেষ খবর'],
    keyPoints: KEY_POINTS,
    publishedAt: new Date(published).toISOString(),
    updatedAt: new Date(published + Math.min(minutesAgo, 30) * 60000).toISOString(),
    views: (id * 7919) % 90000 + 1000,
    isBreaking: flags.includes('b'),
    isLive: flags.includes('l'),
    isFeatured: flags.includes('f'),
    videoUrl: flags.includes('v') ? SAMPLE_VIDEOS[id % SAMPLE_VIDEOS.length] : null,
    readTime: readTimeOf(content),
  };
}

const BASE = RAW.map((r) => makeNews(r));

/** Older copies (different photo and date) so every category has ≥ 30 items to paginate. */
const ARCHIVE = [];
/** archive id → id of the story it copies (translations are keyed by the original id) */
export const BASE_ID = new Map();
let nextId = 1000;
CATEGORIES.forEach((cat) => {
  const own = RAW.filter((r) => r[1] === cat.slug);
  if (!own.length) return;
  for (let i = 0; own.length * (i + 1) < 30 + own.length; i += 1) {
    own.forEach((r) => {
      nextId += 1;
      BASE_ID.set(nextId, r[0]);
      const copy = [...r];
      copy[0] = nextId;
      copy[2] = `${r[2]}-${i + 2}`;
      copy[4] = r[4] + (i + 1) * 3 * 60 * 24; // i+1 × 3 days older
      copy[5] = (r[5] || '').includes('v') ? 'v' : ''; // keep video, drop featured/breaking/live
      ARCHIVE.push(makeNews(copy, { seed: `${r[0]}x${i + 1}` }));
    });
  }
});

export const NEWS = [...BASE, ...ARCHIVE].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
