import { catLabel, tNow } from '../i18n/translate';

/**
 * Static site settings. The category list below is only a FALLBACK used for the
 * first paint (and if /categories fails); the live list always comes from the API.
 */

export const FALLBACK_CATEGORIES = [
  { id: 1, slug: 'rajya', nameBn: 'রাজ্য', nameEn: 'State', icon: 'bi-map', order: 1, showInNav: true, inMoreMenu: false },
  { id: 2, slug: 'kolkata', nameBn: 'কলকাতা', nameEn: 'Kolkata', icon: 'bi-buildings', order: 2, showInNav: true, inMoreMenu: false },
  { id: 3, slug: 'desh', nameBn: 'দেশ', nameEn: 'India', icon: 'bi-flag', order: 3, showInNav: true, inMoreMenu: false },
  { id: 4, slug: 'bidesh', nameBn: 'বিদেশ', nameEn: 'World', icon: 'bi-globe2', order: 4, showInNav: true, inMoreMenu: false },
  { id: 5, slug: 'khela', nameBn: 'খেলা', nameEn: 'Sports', icon: 'bi-trophy', order: 5, showInNav: true, inMoreMenu: false },
  { id: 6, slug: 'binodon', nameBn: 'বিনোদন', nameEn: 'Entertainment', icon: 'bi-film', order: 6, showInNav: true, inMoreMenu: false },
  { id: 7, slug: 'byabsa', nameBn: 'ব্যবসা', nameEn: 'Business', icon: 'bi-currency-rupee', order: 7, showInNav: true, inMoreMenu: false },
  { id: 8, slug: 'lifestyle', nameBn: 'লাইফস্টাইল', nameEn: 'Lifestyle', icon: 'bi-stars', order: 8, showInNav: true, inMoreMenu: false },
  { id: 9, slug: 'projukti', nameBn: 'প্রযুক্তি', nameEn: 'Technology', icon: 'bi-cpu', order: 9, showInNav: true, inMoreMenu: false },
  { id: 10, slug: 'video', nameBn: 'ভিডিও', nameEn: 'Video', icon: 'bi-play-btn-fill', order: 10, showInNav: true, inMoreMenu: false },
  { id: 11, slug: 'photo', nameBn: 'ফটো', nameEn: 'Photo', icon: 'bi-camera-fill', order: 11, showInNav: true, inMoreMenu: false },
  { id: 12, slug: 'shiksha', nameBn: 'শিক্ষা', nameEn: 'Education', icon: 'bi-mortarboard', order: 12, showInNav: true, inMoreMenu: true },
  { id: 13, slug: 'swasthya', nameBn: 'স্বাস্থ্য', nameEn: 'Health', icon: 'bi-heart-pulse', order: 13, showInNav: true, inMoreMenu: true },
  { id: 14, slug: 'chakri', nameBn: 'চাকরি', nameEn: 'Jobs', icon: 'bi-briefcase', order: 14, showInNav: true, inMoreMenu: true },
  { id: 15, slug: 'jyotish', nameBn: 'জ্যোতিষ', nameEn: 'Astrology', icon: 'bi-moon-stars', order: 15, showInNav: true, inMoreMenu: true },
  { id: 16, slug: 'dharma', nameBn: 'ধর্ম', nameEn: 'Religion', icon: 'bi-flower1', order: 16, showInNav: true, inMoreMenu: true },
  { id: 17, slug: 'webstory', nameBn: 'ওয়েব স্টোরি', nameEn: 'Web Stories', icon: 'bi-phone', order: 17, showInNav: true, inMoreMenu: true },
];

/** Section tabs on the category page (same order as the static site) */
export const MAIN_CATS = ['rajya', 'kolkata', 'desh', 'bidesh', 'khela', 'binodon', 'byabsa', 'projukti', 'lifestyle'];

/** Category slugs whose page lists media instead of articles */
export const MEDIA_CATEGORIES = { video: 'video', photo: 'photo', webstory: 'webstory' };

export const catIcon = (slug, categories = FALLBACK_CATEGORIES) =>
  categories.find((c) => c.slug === slug)?.icon || 'bi-newspaper';

/** Category name in the current language (API `name` → dictionary → Bengali). */
export const catName = (slug, categories = FALLBACK_CATEGORIES) => {
  const c = categories.find((x) => x.slug === slug) || FALLBACK_CATEGORIES.find((x) => x.slug === slug);
  return c ? catLabel(c) : tNow('common.news');
};

/** Footer: two category columns, exactly as on the static site */
export const FOOTER_CATS_1 = ['rajya', 'kolkata', 'desh', 'bidesh', 'khela', 'binodon'];
export const FOOTER_CATS_2 = ['byabsa', 'projukti', 'lifestyle', 'video', 'photo', 'webstory'];

/** Static pages (/page/:slug). Label: t(page.labelKey) */
export const STATIC_PAGES = [
  { slug: 'about', labelKey: 'pages.about', icon: 'bi-info-circle' },
  { slug: 'contact', labelKey: 'pages.contact', icon: 'bi-envelope' },
  { slug: 'advertise', labelKey: 'pages.advertise', icon: 'bi-megaphone' },
  { slug: 'careers', labelKey: 'pages.careers', icon: 'bi-briefcase' },
  { slug: 'privacy', labelKey: 'pages.privacy', icon: 'bi-shield-lock' },
  { slug: 'terms', labelKey: 'pages.terms', icon: 'bi-file-earmark-text' },
];

export const SOCIAL_LINKS = [
  { label: 'Facebook', icon: 'bi-facebook', href: '#' },
  { label: 'YouTube', icon: 'bi-youtube', href: '#' },
  { label: 'X', icon: 'bi-twitter-x', href: '#' },
  { label: 'Instagram', icon: 'bi-instagram', href: '#' },
  { label: 'WhatsApp', icon: 'bi-whatsapp', href: '#' },
];

/**
 * MRYG family of brands (footer strip).
 * `url: ''` = no official address yet: shown as "coming soon".
 */
export const FAMILY = [
  { name: 'MRYG News', icon: 'bi-newspaper', url: 'https://mrygnews.com', footerLogo: 'images/brand/mryg-news/logo-64.png' },
  { name: 'MrygTrishna Production', icon: 'bi-camera-reels', url: '',
    footerLogo: 'images/brand/mrigtrishna/deer-white.png' },
  { name: 'Mryg Dhara', icon: 'bi-flower1', url: '', footerLogo: 'images/brand/mryg-dhara/logo-64.png' },
  { name: 'Mryg Store', icon: 'bi-bag', url: '', footerLogo: null },
];

/** Ad positions understood by GET /ads?position= */
export const AD_POSITIONS = {
  HOME_TOP_MOBILE: 'home-top-mobile',
  HOME_INFEED: 'home-infeed',
  SIDEBAR: 'sidebar',
  ARTICLE_INLINE: 'article-inline',
  CATEGORY_INFEED: 'category-infeed',
};

export const PAGE_SIZE = 12;
