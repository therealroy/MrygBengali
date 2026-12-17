/**
 * Language-aware number, date and "time ago" formatting.
 * Bengali keeps the site's original output exactly (০–৯ digits, "১০ মিনিট আগে");
 * the other languages use the browser's Intl APIs with Western digits, as
 * English, Hindi, Tamil and Telugu news sites do.
 */
import { getLanguage } from './languages';

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
const BN_DAYS = ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'];
const BN_MONTHS = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];

export const toBnDigits = (v) => String(v ?? '').replace(/\d/g, (d) => BN_DIGITS[d]);
const pad = (n) => String(n).padStart(2, '0');
const asDate = (d) => (d instanceof Date ? d : new Date(d));

const cache = new Map();

/** Formatters for one language (memoised). */
export function formatters(lang) {
  if (cache.has(lang)) return cache.get(lang);
  const { locale } = getLanguage(lang);
  const bn = lang === 'bn';
  const digits = bn ? toBnDigits : (v) => String(v ?? '');
  const intl = (opts) => new Intl.DateTimeFormat(locale, { numberingSystem: 'latn', ...opts });
  const longDate = intl({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const shortDateF = intl({ day: 'numeric', month: 'long', year: 'numeric' });
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'always', numberingSystem: 'latn' });
  const compactF = new Intl.NumberFormat(locale, { notation: 'compact', maximumFractionDigits: 1, numberingSystem: 'latn' });
  const justNow = { bn: 'এইমাত্র', en: 'just now', hi: 'अभी-अभी', ta: 'இப்போது', te: 'ఇప్పుడే' }[lang] || 'just now';

  const shortDate = (d) => {
    const x = asDate(d);
    return bn ? `${toBnDigits(x.getDate())} ${BN_MONTHS[x.getMonth()]} ${toBnDigits(x.getFullYear())}` : shortDateF.format(x);
  };
  const clock = (d = new Date()) => {
    const x = asDate(d);
    return digits(`${pad(x.getHours())}:${pad(x.getMinutes())}`);
  };

  const f = {
    lang,
    digits,
    /** 82410.35 → "৮২,৪১০.৩৫" / "82,410.35" */
    num: (n, max = 2) => digits(Number(n).toLocaleString('en-IN', { maximumFractionDigits: max })),
    /** "বুধবার, ১৬ ডিসেম্বর ২০২৬" / "Wednesday, 16 December 2026" */
    date: (d = new Date()) => {
      const x = asDate(d);
      return bn
        ? `${BN_DAYS[x.getDay()]}, ${toBnDigits(x.getDate())} ${BN_MONTHS[x.getMonth()]} ${toBnDigits(x.getFullYear())}`
        : longDate.format(x);
    },
    shortDate,
    clock,
    dateTime: (d) => `${shortDate(d)}, ${clock(d)}`,
    /** "১০ মিনিট আগে" / "10 minutes ago" / "10 मिनट पहले" … then a date after a week */
    ago: (date, now = Date.now()) => {
      const ts = asDate(date).getTime();
      if (Number.isNaN(ts)) return '';
      const mins = Math.max(0, Math.floor((now - ts) / 60000));
      if (mins < 1) return justNow;
      if (bn) {
        if (mins < 60) return `${toBnDigits(mins)} মিনিট আগে`;
        if (mins < 1440) return `${toBnDigits(Math.floor(mins / 60))} ঘণ্টা আগে`;
        if (mins < 10080) return `${toBnDigits(Math.floor(mins / 1440))} দিন আগে`;
        return shortDate(ts);
      }
      if (mins < 60) return rtf.format(-mins, 'minute');
      if (mins < 1440) return rtf.format(-Math.floor(mins / 60), 'hour');
      if (mins < 10080) return rtf.format(-Math.floor(mins / 1440), 'day');
      return shortDate(ts);
    },
    /** 24000 → "২৪ হাজার" / "24K" / "24 हज़ार" */
    compact: (n) => {
      const v = Number(n) || 0;
      if (!bn) return compactF.format(v);
      const fmt = (x) => toBnDigits(String(Math.round(x * 10) / 10));
      if (v >= 1e7) return `${fmt(v / 1e7)} কোটি`;
      if (v >= 1e5) return `${fmt(v / 1e5)} লক্ষ`;
      if (v >= 1e3) return `${fmt(v / 1e3)} হাজার`;
      return toBnDigits(v);
    },
    /** 272 s → "৪:৩২" / "4:32" */
    duration: (seconds) => {
      const s = Math.max(0, Math.round(Number(seconds) || 0));
      const h = Math.floor(s / 3600);
      const m = Math.floor((s % 3600) / 60);
      return digits(h ? `${h}:${pad(m)}:${pad(s % 60)}` : `${m}:${pad(s % 60)}`);
    },
  };
  cache.set(lang, f);
  return f;
}

/** Index of the show on air right now (before the first slot → last night's show). */
export function currentShowIndex(schedule = [], now = new Date()) {
  if (!schedule.length) return -1;
  const minutes = now.getHours() * 60 + now.getMinutes();
  const toMin = (t) => { const [h, m] = String(t).split(':').map(Number); return h * 60 + m; };
  let idx = schedule.length - 1;
  schedule.forEach((s, i) => { if (toMin(s.time) <= minutes) idx = i; });
  return idx;
}
