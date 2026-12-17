/* English translation of the mock content (keys match the Bengali source data). */
export default {
  /* News titles by story id (archive copies reuse their original's title) */
  news: {
    1: 'State announces new industrial policy, promises a big boost to jobs',
    2: 'Non-stop rain in North Bengal, alerts issued in several districts',
    3: 'Digital services launched at panchayat level, lakhs to benefit',
    4: 'Foundation stone laid for new tourism project in the Sundarbans',
    5: 'Winter holiday list published for the state’s schools',
    6: 'Trial run begins on new Metro route, commuters delighted',
    7: 'Park Street lights up ahead of Christmas',
    8: 'Winter chill sets in as the city’s mercury drops to 14 degrees',
    9: 'Kolkata Book Fair preparations in full swing, this year’s theme country announced',
    70: 'Water supply to be suspended in several areas for waterworks project',
    72: 'Live updates: heated debate in Parliament’s winter session',
    10: 'Important bill tabled in Parliament’s winter session',
    11: 'Ten more high-speed trains to run across the country',
    12: 'Centre announces new support scheme for farmers',
    13: 'Dense fog in North India disrupts flights and trains',
    14: 'New milestone in space research as satellite launch succeeds',
    15: 'World’s leading nations reach consensus at climate summit',
    16: 'Heavy snowfall in Europe brings life to a standstill',
    17: 'International trade deal talks reach final stage',
    18: 'Mild earthquake in South-East Asia, no damage reported',
    71: 'New visa rules for Indians abroad: here is what has changed',
    19: 'Last-over thriller: India go ahead in the series',
    20: 'Both big clubs’ camps upbeat ahead of the derby',
    21: 'Three athletes from the state called up for national camp',
    22: 'History in tennis as a Bengali woman reaches a final for the first time',
    23: 'New cricket selection committee announced',
    24: 'Year’s most awaited Bengali film to release on Christmas',
    25: 'Bengali director wins award at international film festival',
    26: 'New web series trailer released, takes social media by storm',
    27: 'Young artists light up the city’s music fair',
    28: 'Big twist coming up in popular TV serial',
    29: 'Stock market hits record high as index touches new peak',
    30: 'Gold prices fall sharply, relief for buyers in wedding season',
    31: 'Startup investment rising, East India leads the way',
    32: 'Petrol and diesel prices unchanged, say oil companies',
    33: 'Central bank’s new decision on interest rates',
    34: 'New smartphone hits the market: price and features',
    35: 'Artificial intelligence is changing the way we work, says survey',
    36: '5G service now reaches the state’s remote villages',
    37: 'Follow these rules to stay safe from cyber fraud',
    38: 'Demand for electric vehicles grows, new charging stations in the city',
    39: 'Five home remedies for winter skin care',
    40: 'Bake a Christmas cake at home with this easy recipe',
    41: 'Weekend getaways close to the city',
    42: 'Keep these foods in your daily diet to stay healthy',
    43: 'Simple yoga techniques to reduce stress',
    44: 'Madhyamik schedule published, exams begin in February',
    45: 'New scholarship for higher education, applications open next month',
    46: 'Smart classrooms in schools, 500 schools in the first phase',
    47: 'Major change in university admission rules',
    48: 'Colds and coughs on the rise this winter: what doctors say',
    49: 'Modern cancer treatment centre opens at district hospital',
    50: 'Five daily habits to keep diabetes under control',
    51: 'Special drive for child vaccination begins in the state',
    52: 'Notice published for recruitment of 10,000 teachers in the state',
    53: 'Railway recruitment for various posts: know the last date to apply',
    54: 'IT sector hiring to rise in the new year, says report',
    55: 'Bank clerk exam results announced',
    56: 'Today’s horoscope: how will your day go',
    57: 'Weekly horoscope: who may get good news at work',
    58: 'Which signs will see their luck change in the new year',
    59: 'City churches decked up for Christmas',
    60: 'Gangasagar Mela preparations begin, special arrangements planned',
    61: 'Devotees throng Tarapith, long queues to offer prayers',
    62: 'Video: first day on the new Metro route',
    63: 'Video: last-over thrills, watch the best moments of the match',
    64: 'Video: Park Street in Christmas lights',
    65: 'In pictures: the city at dawn under a blanket of fog',
    66: 'In pictures: Book Fair preparations',
    67: 'In pictures: the winter vegetable market',
    68: 'Top 7 places to visit this winter',
    69: 'Restaurant-style biryani at home',
  },
  summaries: {
    1: 'The new policy offers special concessions to small and medium industries and plans industrial parks in every district. The target is several lakh jobs in the next three years.',
    72: 'Every moment of the session as it happens. What MPs are saying for and against the bill — follow it live.',
    29: 'Foreign investment kept the market rising all day. Shares of banks and IT companies gained the most.',
    34: 'Better cameras, a long-lasting battery and fast charging — how well can the new phone compete in the mid-range?',
  },
  defaultSummary: 'Our correspondent brings you the details. Find out what everyone involved is saying and what happens next.',
  content: (dateline, summary) => `
<p><strong>${dateline}:</strong> ${summary} After a long wait, the big announcement has finally come. The matter was made clear at a press conference on Wednesday. According to those involved, the decision is set to bring significant changes to people’s daily lives in the days ahead.</p>
<p>Sources say discussions had been going on for several months. The final plan was drawn up after consultations at various levels. In the first phase, work will begin on a trial basis in a few districts and will then be extended everywhere step by step.</p>
<blockquote>“This step has been taken with people’s convenience in mind. We want every family to benefit from it.” — an official</blockquote>
<h2>What do the experts say?</h2>
<p>A section of experts has welcomed the initiative. In their view, if implemented properly it will have a positive impact in the long run. Some, however, have advised paying closer attention to infrastructure and transparency.</p>
<p>Public reaction, meanwhile, is mixed. Many in urban areas are hopeful, while residents of rural areas want the work to begin quickly. The local administration said all necessary preparations are being made and the aim is to finish the work on time.</p>
<h2>What next?</h2>
<p>A high-level meeting on the matter is expected next week, where the timeline and budget will be finalised. The opposition is also keeping a close watch.</p>
<p>This story will be updated as more information becomes available. Stay with MRYG for the latest updates on every story.</p>`.trim(),
  keyPoints: [
    'Work begins on a trial basis in a few districts in the first phase.',
    'Experts expect a positive impact in the long run.',
    'The administration aims to finish the work on time.',
  ],
  authors: ['Staff Reporter', 'Sudipta Basu', 'Ananya Mukherjee', 'Rahul Dutta', 'Shreya Chakraborty', 'Arindam Ghosh'],
  datelines: {
    rajya: 'Kolkata', kolkata: 'Kolkata', desh: 'New Delhi', bidesh: 'Our Correspondent', khela: 'Sports Reporter',
    binodon: 'Entertainment Desk', byabsa: 'Mumbai', lifestyle: 'Lifestyle Desk', projukti: 'Tech Desk',
    shiksha: 'Kolkata', swasthya: 'Health Desk', chakri: 'Jobs Desk', jyotish: 'Astrology Desk',
    dharma: 'Kolkata', video: 'Video Desk', photo: 'Photo Desk', webstory: 'Web Desk',
  },
  tags: {
    rajya: ['West Bengal', 'Administration'], kolkata: ['Kolkata', 'City'], desh: ['India', 'Centre'], bidesh: ['International', 'World'],
    khela: ['Cricket', 'Football'], binodon: ['Tollywood', 'Cinema'], byabsa: ['Shares', 'Economy'], lifestyle: ['Living', 'Recipes'],
    projukti: ['Gadgets', 'Internet'], shiksha: ['Exams', 'Studies'], swasthya: ['Health', 'Medicine'],
    chakri: ['Recruitment', 'Job news'], jyotish: ['Horoscope', 'Astrology'], dharma: ['Festivals', 'Puja'],
    video: ['Video'], photo: ['Photos'], webstory: ['Web Stories'],
  },
  latestTag: 'Latest news',
  fileCaption: (cat) => `${cat}: file photo`,
  caption: 'Representative image. Courtesy: MRYG',

  categoryDescriptions: {
    rajya: 'The latest on the state’s politics, administration and districts.',
    kolkata: 'Everyday news from Kolkata: traffic, weather and festivals.',
    desh: 'The country’s politics, Parliament and important national news.',
    bidesh: 'The latest international news from around the world.',
  },
  categoryDescription: (name) => `The latest ${name} news, analysis and special reports.`,

  /* Media, in the same order as the Bengali rows */
  videos: [
    'Morning headlines: all of today’s big stories at a glance',
    'Special report: a busy market in the winter city',
    'What did the captain say after the match? Listen',
    'Video of the first ride on the new Metro route',
    'Kitchen: winter pitha in five minutes',
    'Market analysis: where should you invest',
    'Tech review: how good is the new phone',
    'Face to face with a star: chat about the new film',
    'Ground report: last-minute preparations at the Book Fair grounds',
    'Expert analysis ahead of the derby',
    'Doctor’s advice: how to stay healthy in winter',
    'Gangasagar Mela preparations through a drone’s eye',
  ],
  videoDescription: (title) => `${title}. Watch the details in this MRYG video report: live reporting from the spot by our correspondent and views from experts.`,
  galleries: [
    'Christmas preparations in a city sparkling with lights',
    'Hills wrapped in a blanket of fog',
    'Joy in the stands, the moment of victory',
    'Photos of the Book Fair preparations',
    'The unknown face of the Sundarbans',
    'Stars dressed up on the red carpet',
    'Crowds at the winter vegetable market',
    'Morning light at a Ganga ghat',
    'Old Kolkata on a tram ride',
    'A day in Darjeeling’s tea gardens',
    'Busy days for Kumartuli’s artisans',
    'Migratory birds flock to the wetlands',
  ],
  galleryDescription: (title) => `${title} — special moments captured by MRYG’s photojournalists.`,
  photoCaptions: [
    'The city in a different light at dawn',
    'A moment caught on camera',
    'Crowds of eager people',
    'Last-minute preparations',
    'Colourful lights all around',
    'Seen up close',
    'Picture of the day',
    'The bustle caught in a frame',
  ],
  photoCredit: 'Photo: MRYG',
  stories: [
    ['Top 7 places to visit this winter', ['Darjeeling: the call of Kanchenjunga', 'Sundarbans: the mystery of the mangroves', 'Bishnupur: the terracotta town', 'Digha: the waves of the sea']],
    ['Make restaurant-style biryani at home', ['Choose good basmati rice', 'Marinate the meat for at least two hours', 'Slow dum cooking is the real secret', 'Kolkata biryani is incomplete without potato and egg']],
    ['5 tips to stop hair fall', ['Eat protein-rich food', 'Oil massage regularly', 'Use fewer chemicals', 'Enough sleep is essential']],
    ['Top 5 web series this week', ['Packed with mystery and thrills', 'A family story', 'A historical backdrop', 'A comedy series']],
    ['Easy ways to save money', ['Make a budget at the start of the month', 'Write down needless spending', 'Put money in a regular savings scheme', 'Build an emergency fund']],
    ['Tricks to save your phone’s battery', ['Lower the screen brightness', 'Close apps you do not need', 'Turn on battery saver', 'Use the original charger']],
    ['Christmas home decor ideas', ['Fairy lights', 'A little Christmas tree', 'Hand-made stars', 'The warmth of candles']],
    ['6 benefits of walking every day', ['Keeps your heart healthy', 'Keeps your weight in check', 'Lifts your mood', 'Helps you sleep better']],
    ['Heritage sweet shops of Kolkata', ['Rasgulla of North Kolkata', 'Sandesh of Bhowanipore', 'Mishti doi of Bowbazar', 'Winter’s nolen gur']],
    ['How to stay calm before exams', ['Study to a routine', 'Take short breaks', 'Breathe deeply', 'Do not stay up all night']],
    ['4 special winter recipes', ['Nolen gur payesh', 'Patishapta', 'Cauliflower roast', 'Green pea kochuri']],
    ['What to see in the December sky', ['Meteor shower', 'Bright Jupiter', 'Winter constellations', 'The longest night of the year']],
  ],

  live: {
    channelName: 'MRYG English',
    schedule: [
      ['Good Morning', 'News, weather and traffic updates to start the day'],
      ['Morning Headlines', 'The state’s and the country’s key news in one place'],
      ['News All Day', 'Live broadcast with correspondents on the spot'],
      ['Afternoon News', 'A round-up of all the news from the first half of the day'],
      ['World of Sports', 'News from the field, analysis and star interviews'],
      ['Evening Debate', 'Experts discuss the big issue of the day'],
      ['Prime Time', 'In-depth analysis of the day’s biggest story'],
      ['Night News', 'A complete update of all the news at the end of the day'],
    ],
  },
  trendingTags: [['Metro', 'Metro'], ['Cricket', 'India'], ['Stock market', 'Stock'], ['Christmas', 'Christmas'], ['Book Fair', 'Book Fair'], ['Winter', 'winter']],
  ads: {
    landscape: { alt: 'BACBPL — live TV, movies, series and sports', label: 'Advertisement: BACBPL cable and broadband (opens in a new tab)' },
    portrait: { alt: 'BACBPL offer — 100 Mbps internet, OTT pack and telephone service for just ₹700', label: 'Advertisement: BACBPL internet offer (opens in a new tab)' },
  },
  weather: { city: 'Kolkata', text: 'Light fog' },
  market: ['Sensex', 'Nifty', 'Gold (10 g)', 'Silver (kg)', 'Dollar'],
  pages: {
    about: {
      title: 'About us',
      metaDescription: 'MRYG — a 24-hour digital news outlet. Learn about our mission, values and team.',
      content: `<p><strong>MRYG</strong> is a 24-hour digital news outlet. Our aim is to bring readers the latest news, analysis, live TV, videos and photos from the state, the country and the world — fast, accurate and impartial.</p>
<h2>Our mission</h2>
<p>On the path of truth, first. We believe every citizen has the right to accurate information, so every story is checked against more than one source before it is published.</p>
<h2>Our values</h2>
<ul><li>Impartiality and transparency</li><li>Fast but accurate news</li><li>Respect for readers’ privacy</li><li>Quick corrections when we get something wrong</li></ul>
<h2>The MRYG family</h2>
<p>MRYG, MRYG News, MrygTrishna Production, Mryg Dhara and Mryg Store — all our companies and ventures under one umbrella.</p>`,
    },
    contact: {
      title: 'Contact',
      metaDescription: 'Contact MRYG — editorial, advertising and general enquiries.',
      content: `<p>Get in touch with your feedback, news tips or any question. We usually reply within two working days.</p>
<h2>Editorial</h2>
<p>Email: <a href="mailto:news@example.com">news@example.com</a></p>
<h2>Advertising</h2>
<p>Email: <a href="mailto:ads@example.com">ads@example.com</a></p>
<h2>Address</h2>
<p>MRYG, Kolkata, West Bengal, India.</p>
<blockquote>Want to send us a story? Email us with photos and details. Your identity as a source will be kept confidential.</blockquote>`,
    },
    privacy: {
      title: 'Privacy policy',
      metaDescription: 'How MRYG collects, uses and protects your information.',
      content: `<p>MRYG values your privacy. This policy explains what information we collect and how we use it.</p>
<h2>What we collect</h2>
<ul><li>Your name, email and profile photo when you log in with Google</li><li>The email address you give for the newsletter</li><li>Your saved stories and favourite sections</li></ul>
<h2>How we use it</h2>
<p>This information is used only to give you a better service. We never sell your personal information to third parties.</p>
<h2>Your rights</h2>
<p>You can ask us to delete your account and data at any time.</p>`,
    },
    terms: {
      title: 'Terms of use',
      metaDescription: 'Terms of use of the MRYG website.',
      content: `<p>By using this website you accept the terms below.</p>
<h2>Copyright</h2>
<p>All text, photos and videos on this site are the property of MRYG. Commercial use without permission is prohibited.</p>
<h2>Your responsibilities</h2>
<p>Do not misuse any part of the site, spread false information or violate the rights of others.</p>
<h2>Changes</h2>
<p>These terms may change when needed. Updated terms will be published on this page.</p>`,
    },
    advertise: {
      title: 'Advertise with us',
      metaDescription: 'Advertise on MRYG — reach lakhs of readers.',
      content: `<p>Lakhs of readers read and watch the news on MRYG every day. Bring your brand to them.</p>
<h2>Ad formats</h2>
<ul><li>Banners on the home page and story pages</li><li>Sidebar posters</li><li>Ads on live TV and videos</li><li>Sponsored stories and web stories</li></ul>
<h2>Contact</h2>
<p>For rates and details, email: <a href="mailto:ads@example.com">ads@example.com</a></p>`,
    },
    careers: {
      title: 'Careers',
      metaDescription: 'Work at MRYG — journalists, video editors, developers.',
      content: `<p>Want to work in news? MRYG is always looking for talented and enthusiastic people.</p>
<h2>Current openings</h2>
<ul><li>Sub-editor (English) — Kolkata</li><li>Video editor — Kolkata</li><li>District correspondent — North Bengal</li><li>Front-end developer — remote</li></ul>
<h2>How to apply</h2>
<p>Send your CV and work samples to: <a href="mailto:careers@example.com">careers@example.com</a></p>`,
    },
  },
};
