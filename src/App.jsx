import { lazy } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './components/layout/Layout';
import { BASE_PATH } from './config';
import { DEFAULT_LANG } from './i18n/languages';
import { PREFIXED } from './i18n/paths';

// Every page is its own chunk (code splitting); Layout shows a skeleton while one loads.
const HomePage = lazy(() => import('./pages/HomePage'));
const CategoryPage = lazy(() => import('./pages/CategoryPage'));
const ArticlePage = lazy(() => import('./pages/ArticlePage'));
const SearchPage = lazy(() => import('./pages/SearchPage'));
const VideoPage = lazy(() => import('./pages/VideoPage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const LiveTvPage = lazy(() => import('./pages/LiveTvPage'));
const StaticPage = lazy(() => import('./pages/StaticPage'));
const BookmarksPage = lazy(() => import('./pages/BookmarksPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

/** The pages, shared by every language. */
const pages = [
  { index: true, element: <HomePage /> },
  { path: 'category/:slug', element: <CategoryPage /> },
  { path: 'news/:slug', element: <ArticlePage /> },
  { path: 'search', element: <SearchPage /> },
  { path: 'video/:slug', element: <VideoPage /> },
  { path: 'gallery/:slug', element: <GalleryPage /> },
  { path: 'live-tv', element: <LiveTvPage /> },
  { path: 'page/:slug', element: <StaticPage /> },
  { path: 'bookmarks', element: <BookmarksPage /> },
  { path: '*', element: <NotFoundPage /> },
];

/**
 * One route tree per language: Bengali at the root (/news/…), the others under
 * their code (/en/news/…, /hi/…, /ta/…, /te/…). The URL decides the language.
 */
const router = createBrowserRouter(
  [
    ...PREFIXED.map((lang) => ({ path: `/${lang}`, element: <Layout lang={lang} />, children: pages })),
    { path: '/', element: <Layout lang={DEFAULT_LANG} />, children: pages },
  ],
  { basename: BASE_PATH.replace(/\/$/, '') || '/' },
);

export default function App() {
  return <RouterProvider router={router} />;
}
