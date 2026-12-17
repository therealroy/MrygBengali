import { FALLBACK_CATEGORIES } from '../../../utils/constants';

const DESCRIPTIONS = {
  rajya: 'রাজ্যের রাজনীতি, প্রশাসন ও জেলার সর্বশেষ খবর।',
  kolkata: 'শহর কলকাতার প্রতিদিনের খবর, যানজট, আবহাওয়া ও উৎসব।',
  desh: 'দেশের রাজনীতি, সংসদ ও জাতীয় স্তরের গুরুত্বপূর্ণ খবর।',
  bidesh: 'বিশ্বের নানা প্রান্তের সর্বশেষ আন্তর্জাতিক খবর।',
};

/** Mock /categories: the fallback list plus a description per category. */
export const CATEGORIES = FALLBACK_CATEGORIES.map((c) => ({
  ...c,
  description: DESCRIPTIONS[c.slug] || `${c.nameBn} বিভাগের সর্বশেষ খবর, বিশ্লেষণ ও বিশেষ প্রতিবেদন।`,
}));
