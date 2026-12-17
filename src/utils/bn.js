/*
 * Number, date and "time ago" helpers in the reader's language.
 * The names are historical (the site started Bengali-only); every helper now
 * formats for the current language: Bengali keeps ০–৯ digits, the others use
 * Intl with Western digits. See src/i18n/format.js.
 *
 * The app remounts its routes when the language changes, so plain calls to
 * these helpers always render in the new language.
 */
import { formatters, toBnDigits } from '../i18n/format';
import { getLang } from '../i18n/languages';

const f = () => formatters(getLang());

/** 0–9 → the language's digits (০–৯ for Bengali) */
export const toBn = (value) => f().digits(value);
/** Always Bengali digits, whatever the language. */
export const toBengaliDigits = toBnDigits;

/** "বুধবার, ১৬ ডিসেম্বর ২০২৬" / "Wednesday, 16 December 2026" */
export const bnDate = (d = new Date()) => f().date(d);
/** "১৬ ডিসেম্বর ২০২৬" / "16 December 2026" */
export const bnShortDate = (d) => f().shortDate(d);
/** "১০:৪৫" / "10:45" (24-hour) */
export const bnClock = (d = new Date()) => f().clock(d);
/** "১৬ ডিসেম্বর ২০২৬, ১০:৪৫" */
export const bnDateTime = (d) => f().dateTime(d);
/** "এইমাত্র" / "১০ মিনিট আগে" / "10 minutes ago" … */
export const timeAgo = (date, now = Date.now()) => f().ago(date, now);
/** 82410.35 → "৮২,৪১০.৩৫" / "82,410.35" */
export const bnNumber = (n, max = 2) => f().num(n, max);
/** 24000 → "২৪ হাজার" / "24K" */
export const bnCompact = (n) => f().compact(n);
/** 272 s → "৪:৩২" */
export const bnDuration = (seconds) => f().duration(seconds);

export { currentShowIndex } from '../i18n/format';
