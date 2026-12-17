/* Mock site-wide data: live TV, trending tags, ads, weather, market, static pages. */

export const LIVE = {
  isLive: true,
  channelName: 'MRYG বাংলা',
  streamUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
  poster: 'https://picsum.photos/seed/mryglive/1280/720',
  viewers: 12400,
  schedule: [
    { time: '06:00', title: 'সুপ্রভাত বাংলা', desc: 'দিনের শুরুতে খবর, আবহাওয়া ও যানজটের আপডেট' },
    { time: '08:00', title: 'সকালের শিরোনাম', desc: 'রাজ্য ও দেশের গুরুত্বপূর্ণ খবর এক জায়গায়' },
    { time: '10:00', title: 'খবর সারাদিন', desc: 'সরাসরি সম্প্রচার, ঘটনাস্থল থেকে প্রতিনিধিরা' },
    { time: '13:00', title: 'দুপুরের খবর', desc: 'দিনের প্রথম ভাগের সব খবরের সারসংক্ষেপ' },
    { time: '16:00', title: 'খেলার দুনিয়া', desc: 'মাঠের খবর, বিশ্লেষণ ও তারকাদের সাক্ষাৎকার' },
    { time: '18:00', title: 'সন্ধ্যার বৈঠক', desc: 'দিনের বড় ইস্যু নিয়ে বিশেষজ্ঞদের আলোচনা' },
    { time: '20:00', title: 'প্রাইম টাইম', desc: 'দিনের সবচেয়ে বড় খবরের গভীর বিশ্লেষণ' },
    { time: '22:00', title: 'রাতের খবর', desc: 'দিনশেষে সব খবরের পূর্ণাঙ্গ আপডেট' },
  ],
};

export const TRENDING_TAGS = [
  { id: 1, label: 'মেট্রো', query: 'মেট্রো' },
  { id: 2, label: 'ক্রিকেট', query: 'ভারত' },
  { id: 3, label: 'শেয়ার বাজার', query: 'শেয়ার' },
  { id: 4, label: 'বড়দিন', query: 'বড়দিন' },
  { id: 5, label: 'বইমেলা', query: 'বইমেলা' },
  { id: 6, label: 'শীত', query: 'শীত' },
];

const LANDSCAPE = {
  type: 'landscape',
  imageUrl: 'images/ads/bacbpl-landscape.webp',
  width: 526,
  height: 296,
  linkUrl: 'https://www.bacbpl.in',
  alt: 'BACBPL — লাইভ টিভি, মুভি, সিরিজ ও স্পোর্টস',
  label: 'বিজ্ঞাপন: BACBPL কেবল ও ব্রডব্যান্ড (নতুন ট্যাবে খুলবে)',
};
const PORTRAIT = {
  type: 'portrait',
  imageUrl: 'images/ads/bacbpl-portrait.jpg',
  width: 374,
  height: 534,
  linkUrl: 'https://www.bacbpl.in',
  alt: 'BACBPL অফার — ১০০ এমবিপিএস ইন্টারনেট, ওটিটি প্যাক ও টেলিফোন পরিষেবা মাত্র ৭০০ টাকায়',
  label: 'বিজ্ঞাপন: BACBPL ইন্টারনেট অফার (নতুন ট্যাবে খুলবে)',
};

export const ADS = [
  { id: 1, position: 'home-top-mobile', ...LANDSCAPE },
  { id: 2, position: 'home-infeed', ...LANDSCAPE },
  { id: 3, position: 'sidebar', ...PORTRAIT },
  { id: 4, position: 'article-inline', ...LANDSCAPE },
  { id: 5, position: 'category-infeed', ...LANDSCAPE },
];

export const WEATHER = { city: 'কলকাতা', temp: 18, text: 'হালকা কুয়াশা', icon: 'bi-cloud-fog2', updatedAt: new Date().toISOString() };

export const MARKET = [
  { name: 'সেনসেক্স', value: 82410.35, change: 0.62, prefix: '' },
  { name: 'নিফটি', value: 24890.1, change: 0.48, prefix: '' },
  { name: 'সোনা (১০ গ্রাম)', value: 76450, change: -0.35, prefix: '₹' },
  { name: 'রুপো (কেজি)', value: 91200, change: -0.2, prefix: '₹' },
  { name: 'ডলার', value: 84.92, change: 0.05, prefix: '₹' },
];

const UPDATED = '2026-12-01T10:00:00.000Z';

export const PAGES = [
  {
    slug: 'about',
    title: 'আমাদের সম্পর্কে',
    metaDescription: 'MRYG বাংলা — ২৪ ঘণ্টার ডিজিটাল বাংলা সংবাদমাধ্যম। আমাদের লক্ষ্য, মূল্যবোধ ও দল সম্পর্কে জানুন।',
    updatedAt: UPDATED,
    content: `<p><strong>MRYG বাংলা</strong> একটি ২৪ ঘণ্টার ডিজিটাল সংবাদমাধ্যম। রাজ্য, দেশ ও বিশ্বের সর্বশেষ খবর, বিশ্লেষণ, লাইভ টিভি, ভিডিও ও ছবি — দ্রুত, নির্ভুল ও নিরপেক্ষভাবে পাঠকের কাছে পৌঁছে দেওয়াই আমাদের লক্ষ্য।</p>
<h2>আমাদের লক্ষ্য</h2>
<p>সত্যের পথে, সবার আগে। আমরা বিশ্বাস করি, সঠিক তথ্য পাওয়া প্রত্যেক নাগরিকের অধিকার। তাই প্রতিটি খবর একাধিক সূত্রে যাচাই করে তবেই প্রকাশ করা হয়।</p>
<h2>আমাদের মূল্যবোধ</h2>
<ul><li>নিরপেক্ষতা ও স্বচ্ছতা</li><li>দ্রুত কিন্তু নির্ভুল সংবাদ</li><li>পাঠকের গোপনীয়তার প্রতি সম্মান</li><li>ভুল হলে দ্রুত সংশোধন</li></ul>
<h2>MRYG পরিবার</h2>
<p>MRYG বাংলা, MRYG News, MrygTrishna Production, Mryg Dhara ও Mryg Store — এক ছাতার নিচে আমাদের সকল প্রতিষ্ঠান ও উদ্যোগ।</p>`,
  },
  {
    slug: 'contact',
    title: 'যোগাযোগ',
    metaDescription: 'MRYG বাংলার সঙ্গে যোগাযোগ করুন — সম্পাদকীয় বিভাগ, বিজ্ঞাপন ও সাধারণ জিজ্ঞাসা।',
    updatedAt: UPDATED,
    content: `<p>আপনার মতামত, খবরের সূত্র বা যে কোনো জিজ্ঞাসার জন্য আমাদের সঙ্গে যোগাযোগ করুন। আমরা সাধারণত দুই কার্যদিবসের মধ্যে উত্তর দিই।</p>
<h2>সম্পাদকীয় বিভাগ</h2>
<p>ইমেল: <a href="mailto:news@example.com">news@example.com</a></p>
<h2>বিজ্ঞাপন</h2>
<p>ইমেল: <a href="mailto:ads@example.com">ads@example.com</a></p>
<h2>ঠিকানা</h2>
<p>MRYG বাংলা, কলকাতা, পশ্চিমবঙ্গ, ভারত।</p>
<blockquote>খবর পাঠাতে চান? ছবি ও বিবরণসহ আমাদের ইমেল করুন। সূত্রের পরিচয় গোপন রাখা হবে।</blockquote>`,
  },
  {
    slug: 'privacy',
    title: 'গোপনীয়তা নীতি',
    metaDescription: 'MRYG বাংলা কীভাবে আপনার তথ্য সংগ্রহ, ব্যবহার ও সুরক্ষিত রাখে।',
    updatedAt: UPDATED,
    content: `<p>MRYG বাংলা আপনার গোপনীয়তাকে গুরুত্ব দেয়। এই নীতিতে জানানো হয়েছে আমরা কী তথ্য সংগ্রহ করি এবং কীভাবে তা ব্যবহার করি।</p>
<h2>আমরা কী তথ্য সংগ্রহ করি</h2>
<ul><li>Google দিয়ে লগইন করলে আপনার নাম, ইমেল ও প্রোফাইল ছবি</li><li>নিউজলেটারের জন্য দেওয়া ইমেল ঠিকানা</li><li>সেভ করা খবর ও পছন্দের বিভাগ</li></ul>
<h2>তথ্যের ব্যবহার</h2>
<p>এই তথ্য শুধুমাত্র আপনাকে উন্নত পরিষেবা দেওয়ার জন্য ব্যবহার করা হয়। আমরা কোনো তৃতীয় পক্ষের কাছে আপনার ব্যক্তিগত তথ্য বিক্রি করি না।</p>
<h2>আপনার অধিকার</h2>
<p>যে কোনো সময় আপনার অ্যাকাউন্ট ও তথ্য মুছে ফেলার অনুরোধ জানাতে পারেন।</p>`,
  },
  {
    slug: 'terms',
    title: 'শর্তাবলী',
    metaDescription: 'MRYG বাংলা ওয়েবসাইট ব্যবহারের শর্তাবলী।',
    updatedAt: UPDATED,
    content: `<p>এই ওয়েবসাইট ব্যবহার করে আপনি নিচের শর্তাবলী মেনে নিচ্ছেন।</p>
<h2>বিষয়বস্তুর স্বত্ব</h2>
<p>এই সাইটের সমস্ত লেখা, ছবি ও ভিডিওর স্বত্ব MRYG বাংলার। অনুমতি ছাড়া বাণিজ্যিক ব্যবহার নিষিদ্ধ।</p>
<h2>ব্যবহারকারীর দায়িত্ব</h2>
<p>সাইটের কোনো অংশের অপব্যবহার, ভুয়ো তথ্য ছড়ানো বা অন্যের অধিকার লঙ্ঘন করা যাবে না।</p>
<h2>পরিবর্তন</h2>
<p>প্রয়োজনে এই শর্তাবলী পরিবর্তন করা হতে পারে। পরিবর্তিত শর্তাবলী এই পাতায় প্রকাশ করা হবে।</p>`,
  },
  {
    slug: 'advertise',
    title: 'বিজ্ঞাপন দিন',
    metaDescription: 'MRYG বাংলায় বিজ্ঞাপন দিন — লক্ষাধিক বাঙালি পাঠকের কাছে পৌঁছন।',
    updatedAt: UPDATED,
    content: `<p>প্রতিদিন লক্ষাধিক বাঙালি পাঠক MRYG বাংলায় খবর পড়েন ও দেখেন। আপনার ব্র্যান্ডকে তাঁদের কাছে পৌঁছে দিন।</p>
<h2>বিজ্ঞাপনের ধরন</h2>
<ul><li>হোমপেজ ও খবরের পাতায় ব্যানার</li><li>সাইডবার পোস্টার</li><li>লাইভ টিভি ও ভিডিওতে বিজ্ঞাপন</li><li>স্পনসর্ড প্রতিবেদন ও ওয়েব স্টোরি</li></ul>
<h2>যোগাযোগ</h2>
<p>বিজ্ঞাপনের হার ও বিস্তারিত জানতে ইমেল করুন: <a href="mailto:ads@example.com">ads@example.com</a></p>`,
  },
  {
    slug: 'careers',
    title: 'কর্মসংস্থান',
    metaDescription: 'MRYG বাংলায় কাজের সুযোগ — সাংবাদিক, ভিডিও এডিটর, ডেভেলপার।',
    updatedAt: UPDATED,
    content: `<p>সংবাদমাধ্যমে কাজ করতে চান? MRYG বাংলা সবসময় প্রতিভাবান ও উৎসাহী মানুষদের খোঁজে থাকে।</p>
<h2>বর্তমান শূন্যপদ</h2>
<ul><li>সাব-এডিটর (বাংলা) — কলকাতা</li><li>ভিডিও এডিটর — কলকাতা</li><li>জেলা প্রতিনিধি — উত্তরবঙ্গ</li><li>ফ্রন্টএন্ড ডেভেলপার — রিমোট</li></ul>
<h2>কীভাবে আবেদন করবেন</h2>
<p>আপনার বায়োডেটা ও কাজের নমুনা পাঠান: <a href="mailto:careers@example.com">careers@example.com</a></p>`,
  },
];
