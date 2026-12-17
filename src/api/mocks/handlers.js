/**
 * MSW handlers: one per endpoint in API.md, answering with the same JSON the
 * ASP.NET Core API will return. Turn off with VITE_USE_MOCK=false.
 *
 * Language: every request carries ?lang=bn|en|hi|ta|te (and Accept-Language);
 * each resolver receives `lang`, the dataset `D` in that language and `t()`
 * for messages.
 *
 * Testing helpers (browser console):
 *   localStorage.setItem('mryg-mock-fail', '1')   → every request answers 500 (see the error states)
 *   localStorage.setItem('mryg-mock-delay', '2000') → slow network (see the skeletons)
 */
import { http, HttpResponse, delay } from 'msw';
import { API_BASE_URL } from '../../config';
import { translate } from '../../i18n/translate';
import { dataFor, MOCK_LANGS } from './data/localize';
import * as db from './db';

const url = (path) => `${API_BASE_URL}${path}`;

/* ---------- helpers ---------- */
const num = (value, fallback, max = 100) => {
  const n = parseInt(value, 10);
  return Number.isFinite(n) && n > 0 ? Math.min(n, max) : fallback;
};

/** The list envelope every list endpoint returns. */
function paginate(all, searchParams, defaultLimit = 12) {
  const limit = num(searchParams.get('limit'), defaultLimit);
  const total = all.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const page = num(searchParams.get('page'), 1, 100000);
  const items = all.slice((page - 1) * limit, page * limit);
  return { items, page, limit, total, totalPages };
}

/** List endpoints send news without the heavy `content` / `keyPoints` fields. */
const summary = ({ content, keyPoints, ...rest }) => rest;
const withoutPhotos = ({ photos, ...rest }) => rest;

const notFound = (message) => HttpResponse.json({ status: 404, message }, { status: 404 });
const badRequest = (message, errors) => HttpResponse.json({ status: 400, message, errors }, { status: 400 });
const unauthorized = (t) => HttpResponse.json({ status: 401, message: t('error.unauthorized') }, { status: 401 });

const params = (request) => new URL(request.url).searchParams;
const mostRead = (news) => [...news].filter((n) => n.id < 1000).sort((a, b) => b.views - a.views);

/** ?lang= first, then the first Accept-Language tag, then Bengali. */
function langOf(request) {
  const q = new URL(request.url).searchParams.get('lang');
  if (MOCK_LANGS.includes(q)) return q;
  const h = (request.headers.get('Accept-Language') || '').slice(0, 2).toLowerCase();
  return MOCK_LANGS.includes(h) ? h : 'bn';
}

/** Wraps a resolver with a realistic network delay, the optional failure switch and the request language. */
const mock = (resolver) => async (info) => {
  const lang = langOf(info.request);
  const D = await dataFor(lang); // also loads the language's UI strings
  const t = (key) => translate(lang, key);
  let extra = 0;
  let fail = false;
  try {
    extra = Number(localStorage.getItem('mryg-mock-delay')) || 0;
    fail = localStorage.getItem('mryg-mock-fail') === '1';
  } catch { /* ignore */ }
  await delay(extra || 150 + Math.round(Math.random() * 350));
  if (fail) return HttpResponse.json({ status: 500, message: `${t('error.server')} (mock)` }, { status: 500 });
  return resolver({ ...info, lang, t, D });
};

const sessionUser = (request) => {
  const auth = request.headers.get('Authorization') || '';
  return db.userForToken(auth.replace(/^Bearer\s+/i, ''));
};

/* ---------- handlers ---------- */
export const handlers = [
  /* Site */
  http.get(url('/categories'), mock(({ request, D }) =>
    HttpResponse.json(paginate(D.categories, params(request), 100)))),

  http.get(url('/breaking'), mock(({ request, D }) => {
    const items = D.news.filter((n) => n.isBreaking)
      .concat(D.news.filter((n) => !n.isBreaking && n.id < 1000))
      .slice(0, num(params(request).get('limit'), 8, 20))
      .map(({ id, slug, title, publishedAt, isLive }) => ({ id, slug, title, publishedAt, isLive }));
    return HttpResponse.json({ items, page: 1, limit: items.length, total: items.length, totalPages: 1 });
  })),

  http.get(url('/trending-tags'), mock(({ D }) =>
    HttpResponse.json({ items: D.tags, page: 1, limit: D.tags.length, total: D.tags.length, totalPages: 1 }))),

  http.get(url('/homepage'), mock(({ D }) => {
    const featured = D.news.filter((n) => n.isFeatured);
    const rest = D.news.filter((n) => !n.isFeatured && n.id < 1000);
    const section = (slug, count) => {
      const c = D.categories.find((x) => x.slug === slug);
      return {
        category: { slug: c.slug, name: c.name, nameBn: c.nameBn, icon: c.icon },
        items: D.news.filter((n) => n.category.slug === slug).slice(0, count).map(summary),
      };
    };
    return HttpResponse.json({
      featured: [...featured, ...rest].slice(0, 4).map(summary),
      sections: [
        section('rajya', 5), section('desh', 5), section('khela', 5),
        section('binodon', 5), section('byabsa', 4), section('projukti', 4),
      ],
      market: D.market,
      updatedAt: new Date().toISOString(),
    });
  })),

  http.get(url('/live'), mock(({ D }) => HttpResponse.json(D.live))),
  http.get(url('/weather'), mock(({ D }) => HttpResponse.json({ ...D.weather, updatedAt: new Date().toISOString() }))),

  http.get(url('/ads'), mock(({ request, D }) => {
    const position = params(request).get('position');
    const items = D.ads.filter((a) => !position || a.position === position);
    return HttpResponse.json({ items, page: 1, limit: items.length, total: items.length, totalPages: 1 });
  })),

  /* News: the fixed paths must come before /news/:slug */
  http.get(url('/news/latest'), mock(({ request, D }) => {
    const limit = num(params(request).get('limit'), 16, 50);
    const items = D.news.slice(0, limit).map(summary);
    return HttpResponse.json({ items, page: 1, limit, total: items.length, totalPages: 1 });
  })),

  http.get(url('/news/most-read'), mock(({ request, D }) => {
    const limit = num(params(request).get('limit'), 10, 50);
    const items = mostRead(D.news).slice(0, limit).map(summary);
    return HttpResponse.json({ items, page: 1, limit, total: items.length, totalPages: 1 });
  })),

  http.get(url('/news/featured'), mock(({ request, D }) => {
    const limit = num(params(request).get('limit'), 4, 20);
    const items = D.news.filter((n) => n.isFeatured).slice(0, limit).map(summary);
    return HttpResponse.json({ items, page: 1, limit, total: items.length, totalPages: 1 });
  })),

  http.get(url('/news'), mock(({ request, D, t }) => {
    const sp = params(request);
    const category = sp.get('category');
    if (category && !D.categories.some((c) => c.slug === category)) return notFound(t('error.notFound'));
    const list = category ? D.news.filter((n) => n.category.slug === category) : D.news;
    return HttpResponse.json(paginate(list.map(summary), sp));
  })),

  http.get(url('/news/:slug/related'), mock(({ params: p, request, D, t }) => {
    const n = D.news.find((x) => x.slug === p.slug);
    if (!n) return notFound(t('article.notFound'));
    const limit = num(params(request).get('limit'), 6, 20);
    // archive copies share the title; never suggest a copy of the story being read
    const seen = new Set([n.title]);
    const items = [...D.news.filter((x) => x.category.slug === n.category.slug), ...D.news]
      .filter((x) => (seen.has(x.title) ? false : seen.add(x.title)))
      .slice(0, limit)
      .map(summary);
    return HttpResponse.json({ items, page: 1, limit, total: items.length, totalPages: 1 });
  })),

  http.get(url('/news/:slug'), mock(({ params: p, D, t }) => {
    const n = D.news.find((x) => x.slug === p.slug);
    return n ? HttpResponse.json(n) : notFound(t('article.notFound'));
  })),

  http.get(url('/search'), mock(({ request, D, t }) => {
    const sp = params(request);
    const q = (sp.get('q') || '').trim().toLowerCase();
    if (!q) return badRequest(t('search.prompt'), { q: ['required'] });
    const has = (text) => String(text || '').toLowerCase().includes(q);
    const hits = D.news.filter((n) =>
      has(n.title) || has(n.summary) || has(n.category.name) || n.tags.some(has));
    return HttpResponse.json(paginate(hits.map(summary), sp));
  })),

  /* Media */
  http.get(url('/videos'), mock(({ request, D }) => HttpResponse.json(paginate(D.videos, params(request))))),
  http.get(url('/videos/:slug'), mock(({ params: p, D, t }) => {
    const v = D.videos.find((x) => x.slug === p.slug);
    return v ? HttpResponse.json(v) : notFound(t('video.notFound'));
  })),
  http.get(url('/galleries'), mock(({ request, D }) =>
    HttpResponse.json(paginate(D.galleries.map(withoutPhotos), params(request), 8)))),
  http.get(url('/galleries/:slug'), mock(({ params: p, D, t }) => {
    const g = D.galleries.find((x) => x.slug === p.slug);
    return g ? HttpResponse.json(g) : notFound(t('photo.notFound'));
  })),
  // Web stories carry their slides in the list too: the viewer opens straight from the row.
  http.get(url('/web-stories'), mock(({ request, D }) => HttpResponse.json(paginate(D.stories, params(request))))),

  /* Static pages */
  http.get(url('/pages/:slug'), mock(({ params: p, D, t }) => {
    const page = D.pages.find((x) => x.slug === p.slug);
    return page ? HttpResponse.json(page) : notFound(t('notFound.title'));
  })),

  /* Newsletter */
  http.post(url('/newsletter/subscribe'), mock(async ({ request, t }) => {
    const { email = '' } = await request.json().catch(() => ({}));
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return HttpResponse.json({ status: 422, message: t('newsletter.invalid'), errors: { email: ['invalid'] } }, { status: 422 });
    }
    if (!db.subscribe(email)) {
      return HttpResponse.json({ status: 409, message: t('newsletter.already') }, { status: 409 });
    }
    return HttpResponse.json({ message: t('newsletter.success') }, { status: 201 });
  })),

  /* Auth */
  http.post(url('/auth/google'), mock(async ({ request, t }) => {
    const { credential } = await request.json().catch(() => ({}));
    if (!credential) return badRequest(t('auth.failed'));
    const session = db.login(credential);
    if (!session) return unauthorized(t);
    await delay(500); // feels like a round-trip to Google
    return HttpResponse.json(session);
  })),

  http.post(url('/auth/logout'), mock(({ request }) => {
    const auth = request.headers.get('Authorization') || '';
    db.logout(auth.replace(/^Bearer\s+/i, ''));
    return new HttpResponse(null, { status: 204 });
  })),

  http.get(url('/auth/me'), mock(({ request, t }) => {
    const user = sessionUser(request);
    return user ? HttpResponse.json(user) : unauthorized(t);
  })),

  /* User */
  http.get(url('/user/bookmarks'), mock(({ request, D, t }) => {
    const user = sessionUser(request);
    if (!user) return unauthorized(t);
    const ids = db.bookmarkIds(user.id);
    const list = ids.map((id) => D.news.find((n) => n.id === id)).filter(Boolean).map(summary);
    return HttpResponse.json(paginate(list, params(request), 100));
  })),

  http.post(url('/user/bookmarks'), mock(async ({ request, D, t }) => {
    const user = sessionUser(request);
    if (!user) return unauthorized(t);
    const { newsId } = await request.json().catch(() => ({}));
    if (!D.news.some((n) => n.id === Number(newsId))) return notFound(t('article.notFound'));
    db.addBookmark(user.id, Number(newsId));
    return HttpResponse.json({ newsId: Number(newsId), createdAt: new Date().toISOString() }, { status: 201 });
  })),

  http.delete(url('/user/bookmarks/:newsId'), mock(({ request, params: p, t }) => {
    const user = sessionUser(request);
    if (!user) return unauthorized(t);
    db.removeBookmark(user.id, Number(p.newsId));
    return new HttpResponse(null, { status: 204 });
  })),

  http.put(url('/user/preferences'), mock(async ({ request, D, t }) => {
    const user = sessionUser(request);
    if (!user) return unauthorized(t);
    const body = await request.json().catch(() => ({}));
    const categories = Array.isArray(body.categories)
      ? body.categories.filter((s) => D.categories.some((c) => c.slug === s))
      : user.preferences.categories;
    const updated = db.updatePreferences(user.id, {
      categories,
      theme: ['light', 'dark'].includes(body.theme) ? body.theme : user.preferences.theme,
      notifications: typeof body.notifications === 'boolean' ? body.notifications : user.preferences.notifications,
    });
    return HttpResponse.json(updated);
  })),
];
