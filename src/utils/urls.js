import { BASE_PATH } from '../config';
import { localizePath } from '../i18n/paths';

/** Public file (in /public) → URL that works under any base path. Absolute URLs pass through. */
export const asset = (path = '') =>
  /^(https?:|data:|blob:|\/\/)/i.test(path) ? path : `${BASE_PATH}${String(path).replace(/^\/+/, '')}`;

const enc = (s) => encodeURIComponent(s ?? '');

/* Router paths (relative to the router basename), in the current language:
   Bengali has no prefix, other languages get /en, /hi, /ta, /te (see i18n/paths.js). */
const L = (path) => localizePath(path);
export const homeUrl = () => L('/');
export const articleUrl = (n) => L(`/news/${enc(n?.slug)}`);
export const categoryUrl = (slug) => L(`/category/${enc(slug)}`);
export const searchUrl = (q) => L(`/search?q=${enc(q)}`);
export const videoUrl = (v) => L(`/video/${enc(v?.slug)}`);
export const galleryUrl = (g) => L(`/gallery/${enc(g?.slug)}`);
export const pageUrl = (slug) => L(`/page/${enc(slug)}`);
export const liveTvUrl = () => L('/live-tv');
export const bookmarksUrl = () => L('/bookmarks');
