/**
 * Supported languages. To add one:
 *   1. add a row here,
 *   2. add src/i18n/locales/<code>.js (copy en.js and translate),
 *   3. generate its logo with scripts/make-logos.mjs,
 *   4. (mock only) add src/api/mocks/data/i18n/<code>.js.
 *
 * `pick` is the first-visit picker's title in that language (shown in all
 * languages at once, so it lives here rather than in the lazy-loaded locale).
 * `fonts` are Google Fonts families loaded when the language is chosen;
 * `body` / `head` become --font-body / --font-head.
 */
export const LANGUAGES = [
  {
    code: 'bn', name: 'বাংলা', pick: 'আপনার ভাষা বেছে নিন', english: 'Bengali', locale: 'bn-IN', ogLocale: 'bn_IN',
    logo: { red: 'images/brand/logo-red.png', white: 'images/brand/logo-white.png' },
    fonts: null, // already in index.html
  },
  {
    code: 'en', name: 'English', pick: 'Choose your language', english: 'English', locale: 'en-IN', ogLocale: 'en_IN',
    logo: { red: 'images/brand/logo-red-en.png', white: 'images/brand/logo-white-en.png' },
    fonts: null, // Hind Siliguri and Baloo Da 2 include Latin
  },
  {
    code: 'hi', name: 'हिंदी', pick: 'अपनी भाषा चुनें', english: 'Hindi', locale: 'hi-IN', ogLocale: 'hi_IN',
    logo: { red: 'images/brand/logo-red-hi.png', white: 'images/brand/logo-white-hi.png' },
    fonts: 'family=Baloo+2:wght@500;600;700;800&family=Hind:wght@400;500;600;700',
  },
  {
    code: 'ta', name: 'தமிழ்', pick: 'உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்', english: 'Tamil', locale: 'ta-IN', ogLocale: 'ta_IN',
    logo: { red: 'images/brand/logo-red-ta.png', white: 'images/brand/logo-white-ta.png' },
    fonts: 'family=Baloo+Thambi+2:wght@500;600;700;800&family=Hind+Madurai:wght@400;500;600;700',
  },
  {
    code: 'te', name: 'తెలుగు', pick: 'మీ భాషను ఎంచుకోండి', english: 'Telugu', locale: 'te-IN', ogLocale: 'te_IN',
    logo: { red: 'images/brand/logo-red-te.png', white: 'images/brand/logo-white-te.png' },
    fonts: 'family=Baloo+Tammudu+2:wght@500;600;700;800&family=Hind+Guntur:wght@400;500;600;700',
  },
];

export const DEFAULT_LANG = 'bn';
export const LANG_KEY = 'mryg-lang';

export const getLanguage = (code) => LANGUAGES.find((l) => l.code === code) || LANGUAGES[0];
export const isSupported = (code) => LANGUAGES.some((l) => l.code === code);

/* ---- current language, readable outside React (axios, error messages) ---- */
/** Language prefix of the address bar (/MrygBengali/en/news/x → 'en'), or null for Bengali. */
export function langInUrl() {
  try {
    const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
    let p = window.location.pathname;
    if (base && p.startsWith(base)) p = p.slice(base.length);
    const code = p.split('/')[1];
    return code !== DEFAULT_LANG && isSupported(code) ? code : null;
  } catch { return null; }
}

// The URL decides: /en/… is English, an address without a prefix is Bengali.
// (index.html has already sent readers with a saved language to their prefix.)
let current = langInUrl() || DEFAULT_LANG;
let fromUrl = !!langInUrl();
try {
  // arriving on /en/… counts as choosing English
  if (fromUrl) localStorage.setItem(LANG_KEY, current);
} catch { fromUrl = false; }

export const getLang = () => current;
export const setCurrentLang = (code) => { current = code; };

/** Has the reader picked a language yet? (first-visit picker) */
export const hasChosenLang = () => {
  if (fromUrl) return true;
  try { return isSupported(localStorage.getItem(LANG_KEY)); } catch { return true; }
};
