/**
 * Language in the URL (for SEO: one indexable address per language).
 *
 *   বাংলা (default)  /news/some-story
 *   English          /en/news/some-story
 *   हिंदी             /hi/news/some-story   (same for ta, te)
 *
 * Paths here are router paths (without the GitHub Pages base /MrygBengali/).
 */
import { DEFAULT_LANG, LANGUAGES, getLang } from './languages';

/** Languages that live under a /xx prefix (every one except the default). */
export const PREFIXED = LANGUAGES.map((l) => l.code).filter((c) => c !== DEFAULT_LANG);

const PREFIX_RE = new RegExp(`^/(${PREFIXED.join('|')})(?=/|$)`);

/** '/en/news/x' → 'en', '/news/x' → null */
export const langFromPath = (pathname = '') => pathname.match(PREFIX_RE)?.[1] || null;

/** '/en/news/x' → '/news/x', '/en' → '/' */
export const stripLang = (pathname = '/') => pathname.replace(PREFIX_RE, '') || '/';

/** ('/news/x', 'en') → '/en/news/x'; ('/', 'en') → '/en'; Bengali has no prefix. */
export function localizePath(path = '/', lang = getLang()) {
  if (lang === DEFAULT_LANG) return path;
  const [p, rest = ''] = path.split(/(?=[?#])/);
  return `/${lang}${p === '/' ? '' : p}${rest}`;
}

/** The same page in another language. */
export const switchLangPath = ({ pathname, search = '', hash = '' }, lang) =>
  localizePath(stripLang(pathname), lang) + search + hash;
