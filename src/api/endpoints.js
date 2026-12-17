import { api } from './client';

/**
 * One function per API endpoint (see API.md). Each returns the response body.
 * Components never call axios directly; they use the hooks in src/hooks/queries.js.
 */
const get = (url, params) => api.get(url, { params }).then((r) => r.data);
const post = (url, body) => api.post(url, body).then((r) => r.data);
const put = (url, body) => api.put(url, body).then((r) => r.data);
const del = (url) => api.delete(url).then((r) => r.data);
const enc = encodeURIComponent;

export const endpoints = {
  /* Site */
  categories: () => get('/categories'),
  breaking: (limit = 8) => get('/breaking', { limit }),
  trendingTags: () => get('/trending-tags'),
  homepage: () => get('/homepage'),
  live: () => get('/live'),
  weather: () => get('/weather'),
  ads: (position) => get('/ads', { position }),

  /* News */
  newsList: ({ category, page = 1, limit = 12 } = {}) => get('/news', { category, page, limit }),
  latest: (limit = 16) => get('/news/latest', { limit }),
  mostRead: (limit = 10) => get('/news/most-read', { limit }),
  featured: (limit = 4) => get('/news/featured', { limit }),
  news: (slug) => get(`/news/${enc(slug)}`),
  related: (slug, limit = 6) => get(`/news/${enc(slug)}/related`, { limit }),
  search: ({ q, page = 1, limit = 12 }) => get('/search', { q, page, limit }),

  /* Media */
  videos: ({ page = 1, limit = 12 } = {}) => get('/videos', { page, limit }),
  video: (slug) => get(`/videos/${enc(slug)}`),
  galleries: ({ page = 1, limit = 8 } = {}) => get('/galleries', { page, limit }),
  gallery: (slug) => get(`/galleries/${enc(slug)}`),
  webStories: ({ page = 1, limit = 12 } = {}) => get('/web-stories', { page, limit }),

  /* Static pages */
  page: (slug) => get(`/pages/${enc(slug)}`),

  /* Newsletter */
  subscribe: (email) => post('/newsletter/subscribe', { email }),

  /* Auth */
  googleLogin: (credential) => post('/auth/google', { credential }),
  logout: () => post('/auth/logout'),
  me: () => get('/auth/me'),

  /* User */
  bookmarks: ({ page = 1, limit = 100 } = {}) => get('/user/bookmarks', { page, limit }),
  addBookmark: (newsId) => post('/user/bookmarks', { newsId }),
  removeBookmark: (newsId) => del(`/user/bookmarks/${enc(newsId)}`),
  updatePreferences: (preferences) => put('/user/preferences', preferences),
};
