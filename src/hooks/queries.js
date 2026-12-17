/**
 * TanStack Query hooks: the only way components read API data.
 * Query keys are centralised in `qk` so mutations can invalidate precisely.
 *
 * Every key gets the content language appended as its LAST element
 * (['news', 'detail', slug, 'en']), so each language is cached separately and
 * prefix-based invalidation (`qk.bookmarks`) still matches all languages.
 */
import {
  keepPreviousData,
  useInfiniteQuery as useInfiniteQueryBase,
  useQuery as useQueryBase,
} from '@tanstack/react-query';
import { getLang } from '../i18n/languages';

const withLang = (options) => ({ ...options, queryKey: [...options.queryKey, getLang()] });
const useQuery = (options) => useQueryBase(withLang(options));
const useInfiniteQuery = (options) => useInfiniteQueryBase(withLang(options));
import { endpoints } from '../api/endpoints';
import { FALLBACK_CATEGORIES } from '../utils/constants';

const MIN = 60 * 1000;

export const qk = {
  categories: ['categories'],
  breaking: ['breaking'],
  trendingTags: ['trending-tags'],
  homepage: ['homepage'],
  live: ['live'],
  weather: ['weather'],
  ads: (position) => ['ads', position],
  newsList: (p) => ['news', 'list', p],
  latest: (limit) => ['news', 'latest', limit],
  mostRead: (limit) => ['news', 'most-read', limit],
  featured: (limit) => ['news', 'featured', limit],
  news: (slug) => ['news', 'detail', slug],
  related: (slug) => ['news', 'related', slug],
  search: (q) => ['search', q],
  videos: (p) => ['videos', p],
  video: (slug) => ['video', slug],
  galleries: (p) => ['galleries', p],
  gallery: (slug) => ['gallery', slug],
  webStories: (p) => ['web-stories', p],
  page: (slug) => ['page', slug],
  me: ['auth', 'me'],
  bookmarks: ['user', 'bookmarks'],
};

const FALLBACK_CATEGORY_LIST = {
  items: FALLBACK_CATEGORIES, page: 1, limit: 100, total: FALLBACK_CATEGORIES.length, totalPages: 1,
};

/* ---------- site ---------- */
/**
 * Menu renders instantly from the built-in list, then updates from the API.
 * If /categories fails the built-in list stays, so navigation never disappears.
 */
export const useCategories = () => {
  const query = useQuery({
    queryKey: qk.categories,
    queryFn: endpoints.categories,
    staleTime: 30 * MIN,
    placeholderData: FALLBACK_CATEGORY_LIST,
  });
  return query.data ? query : { ...query, data: FALLBACK_CATEGORY_LIST, isFallback: true };
};

/** Breaking ticker: refreshed every 60 seconds. */
export const useBreaking = () =>
  useQuery({ queryKey: qk.breaking, queryFn: () => endpoints.breaking(8), refetchInterval: MIN, staleTime: 30 * 1000 });

export const useTrendingTags = () =>
  useQuery({ queryKey: qk.trendingTags, queryFn: endpoints.trendingTags, staleTime: 10 * MIN });

export const useHomepage = () =>
  useQuery({ queryKey: qk.homepage, queryFn: endpoints.homepage, staleTime: MIN });

export const useLive = () => useQuery({ queryKey: qk.live, queryFn: endpoints.live, staleTime: 5 * MIN });

export const useWeather = () => useQuery({ queryKey: qk.weather, queryFn: endpoints.weather, staleTime: 15 * MIN });

export const useAds = (position) =>
  useQuery({ queryKey: qk.ads(position), queryFn: () => endpoints.ads(position), staleTime: 10 * MIN, retry: 0 });

/* ---------- news ---------- */
export const useNewsList = ({ category, page = 1, limit = 12 }, options = {}) =>
  useQuery({
    queryKey: qk.newsList({ category, page, limit }),
    queryFn: () => endpoints.newsList({ category, page, limit }),
    // keep the old page on screen while the next page loads, but never show
    // another category's stories under this category's banner
    placeholderData: (prev, prevQuery) => (prevQuery?.queryKey?.[2]?.category === category ? prev : undefined),
    ...options,
  });

/** Latest: refreshed every 60 seconds like the static site's live timeline. */
export const useLatest = (limit = 16) =>
  useQuery({ queryKey: qk.latest(limit), queryFn: () => endpoints.latest(limit), refetchInterval: MIN });

export const useMostRead = (limit = 10) =>
  useQuery({ queryKey: qk.mostRead(limit), queryFn: () => endpoints.mostRead(limit), staleTime: 5 * MIN });

export const useFeatured = (limit = 4) =>
  useQuery({ queryKey: qk.featured(limit), queryFn: () => endpoints.featured(limit) });

export const useNews = (slug) =>
  useQuery({ queryKey: qk.news(slug), queryFn: () => endpoints.news(slug), enabled: !!slug });

export const useRelated = (slug, limit = 6) =>
  useQuery({ queryKey: qk.related(slug), queryFn: () => endpoints.related(slug, limit), enabled: !!slug });

/** Search results with infinite scroll. */
export const useSearch = (q, limit = 12) =>
  useInfiniteQuery({
    queryKey: qk.search(q),
    queryFn: ({ pageParam }) => endpoints.search({ q, page: pageParam, limit }),
    initialPageParam: 1,
    getNextPageParam: (last) => (last.page < last.totalPages ? last.page + 1 : undefined),
    enabled: !!q,
  });

/* ---------- media ---------- */
export const useVideos = ({ page = 1, limit = 12 } = {}, options = {}) =>
  useQuery({ queryKey: qk.videos({ page, limit }), queryFn: () => endpoints.videos({ page, limit }), placeholderData: keepPreviousData, ...options });

export const useVideo = (slug) =>
  useQuery({ queryKey: qk.video(slug), queryFn: () => endpoints.video(slug), enabled: !!slug });

export const useGalleries = ({ page = 1, limit = 8 } = {}, options = {}) =>
  useQuery({ queryKey: qk.galleries({ page, limit }), queryFn: () => endpoints.galleries({ page, limit }), placeholderData: keepPreviousData, ...options });

export const useGallery = (slug) =>
  useQuery({ queryKey: qk.gallery(slug), queryFn: () => endpoints.gallery(slug), enabled: !!slug });

export const useWebStories = ({ page = 1, limit = 12 } = {}, options = {}) =>
  useQuery({ queryKey: qk.webStories({ page, limit }), queryFn: () => endpoints.webStories({ page, limit }), placeholderData: keepPreviousData, ...options });

/* ---------- pages & user ---------- */
export const usePage = (slug) =>
  useQuery({ queryKey: qk.page(slug), queryFn: () => endpoints.page(slug), enabled: !!slug, staleTime: 30 * MIN });

export const useBookmarks = (enabled) =>
  useQuery({ queryKey: qk.bookmarks, queryFn: () => endpoints.bookmarks({ limit: 100 }), enabled });
