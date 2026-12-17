import bn from './locales/bn';
import { getLang } from './languages';
import { formatters } from './format';

/**
 * Bengali is built in (it is the default and every language falls back to it);
 * the others are separate files, downloaded the first time they are needed.
 */
const LOADERS = {
  en: () => import('./locales/en'),
  hi: () => import('./locales/hi'),
  ta: () => import('./locales/ta'),
  te: () => import('./locales/te'),
};

export const dictionaries = { bn };
const pending = {};

/** Makes sure the language's strings are here (resolves at once when they already are). */
export function loadLocale(lang) {
  if (dictionaries[lang] || !LOADERS[lang]) return Promise.resolve();
  pending[lang] ??= LOADERS[lang]()
    .then((m) => { dictionaries[lang] = m.default; })
    .catch((err) => { delete pending[lang]; throw err; });
  return pending[lang];
}

const lookup = (dict, key) => key.split('.').reduce((o, k) => (o == null ? o : o[k]), dict);

/**
 * translate('bn', 'search.found', { n: 12 }) → "১২টি খবর পাওয়া গেছে"
 * Missing keys fall back to Bengali, then to the key itself.
 * Numeric placeholders get the language's digits (Bengali ০–৯).
 */
export function translate(lang, key, vars) {
  let s = lookup(dictionaries[lang], key);
  if (s == null) s = lookup(dictionaries.bn, key);
  if (s == null) return key;
  if (!vars) return s;
  const { digits } = formatters(lang);
  return String(s).replace(/\{(\w+)\}/g, (m, name) => {
    const v = vars[name];
    if (v == null) return m;
    return typeof v === 'number' ? digits(v) : String(v);
  });
}

/** For code outside React (axios errors, …): uses the current language. */
export const tNow = (key, vars) => translate(getLang(), key, vars);

/**
 * Category name in the current language: the API's localised `name`, else the
 * dictionary entry for the slug, else the Bengali name.
 */
export function catLabel(cat) {
  if (!cat) return '';
  const lang = getLang();
  return cat.name || dictionaries[lang]?.cat?.[cat.slug] || cat.nameBn || dictionaries.bn.cat[cat.slug] || cat.slug || '';
}
