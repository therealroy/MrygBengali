# MRYG বাংলা — React frontend

The MRYG বাংলা news site (previously static HTML/CSS/JS) rebuilt as a React app,
with **the same design**: the original `style.css` is reused unchanged.

**Phase 1 of 3:** React frontend (this repo) → Database → ASP.NET Core API.
There is no backend yet. The app runs fully on **mock data** served by
[MSW](https://mswjs.io) in the browser. To move to the real API you only change
`.env`; no component code changes.

| | |
|---|---|
| Stack | React 18 · Vite · React Router 6 · TanStack Query 5 · Axios · Bootstrap 5 + Icons · react-helmet-async · Swiper · hls.js · MSW |
| API contract | [API.md](API.md): every endpoint with request/response JSON |
| Data model | [DATA-MODEL.md](DATA-MODEL.md): every entity and field the frontend uses |

---

## 1. Run it

Requires Node.js 20+.

```bash
npm install
cp .env.example .env        # Windows: copy .env.example .env
npm run dev                 # http://localhost:5173
```

| Command | What it does |
|---|---|
| `npm run dev` | Dev server at `/` with hot reload |
| `npm run build` | Production build in `dist/` for the `/MrygBengali/` sub-path, plus `404.html` |
| `npm run preview` | Serves the build at `http://localhost:4173/MrygBengali/` |

## 2. Environment (`.env`)

All values are read in one file, [src/config.js](src/config.js).

| Variable | Example | Meaning |
|---|---|---|
| `VITE_USE_MOCK` | `true` | `true` = mock API (MSW). `false` = real API |
| `VITE_API_BASE_URL` | `/api` · `https://api.example.com/api/v1` | API root, no trailing slash |
| `VITE_GOOGLE_CLIENT_ID` | `1234-abc.apps.googleusercontent.com` | Empty = demo login with a sample profile |
| `VITE_SITE_URL` | `https://therealroy.github.io/MrygBengali` | Used for canonical and share links |
| `VITE_BASE_PATH` | `/MrygBengali/` | Build sub-path (`/` for a custom domain) |

### Switching to the real API (phase 3)

```env
VITE_USE_MOCK=false
VITE_API_BASE_URL=https://api.your-domain.com/api/v1
```

Then rebuild. The API must:
1. implement [API.md](API.md) (same paths, same JSON shapes, camelCase);
2. allow CORS from the site's origin, including the `Authorization` header;
3. verify the Google ID token on `POST /auth/google`. The frontend never trusts it.

With mocks off, the mock code is not even downloaded: it is a separate chunk,
imported only when `VITE_USE_MOCK=true`.

## 3. Mock API

* Handlers: [src/api/mocks/handlers.js](src/api/mocks/handlers.js), one per endpoint.
* Data: [src/api/mocks/data/](src/api/mocks/data/). 72 hand-written Bengali stories
  across all 17 categories, plus older archive copies (≈580 items) so pagination
  and infinite scroll have something to page through. Also 12 videos, 12 galleries,
  12 web stories, 6 static pages, ads, the live TV schedule, weather and market data.
  Images come from picsum.photos.
* Login, bookmarks, preferences and newsletter sign-ups are stored in
  `localStorage` (`mryg-mock-db`), so they survive a reload.
* Realistic 150–500 ms delay per request.

Testing helpers (paste in the browser console, then reload):

```js
localStorage.setItem('mryg-mock-fail', '1')     // every request fails → see the Bengali error states
localStorage.setItem('mryg-mock-delay', '3000') // slow network → see the skeleton loaders
localStorage.removeItem('mryg-mock-fail'); localStorage.removeItem('mryg-mock-delay')
```

## 4. Routes

| Path | Page |
|---|---|
| `/` | Home |
| `/category/:slug` | Category. `video`, `photo` and `webstory` list media instead of articles |
| `/news/:slug` | Article |
| `/search?q=` | Search (infinite scroll) |
| `/video/:slug` | Video |
| `/gallery/:slug` | Photo gallery |
| `/live-tv` | Live TV (HLS) |
| `/page/:slug` | about · contact · privacy · terms · advertise · careers |
| `/bookmarks` | Saved stories (signed-in readers) |
| `*` | 404 (in the page's language) |

Every route also exists under a language prefix: `/en/…`, `/hi/…`, `/ta/…`,
`/te/…` (for example `/en/news/:slug`, `/hi/category/khela`). Bengali has no
prefix. See section 9.

Category slugs: rajya, kolkata, desh, bidesh, khela, binodon, byabsa, lifestyle,
projukti, video, photo, shiksha, swasthya, chakri, jyotish, dharma, webstory.

## 5. Folder structure

```
src/
  api/          client.js (axios + auth header + Bengali errors) · endpoints.js
    mocks/      browser.js · handlers.js · db.js · data/
  components/
    layout/     Layout, TopBar, Header, Navbar, SearchBar, TrendingTags, BreakingTicker, Footer, AccountMenu
    home/       HeroSection, LatestNews, LiveTvBlock, VideoSection, PhotoGallerySection, WebStories, MarketStrip, Carousel
    news/       NewsCard (large/medium/small/horizontal/overlay), FeatureCard, CategoryBlock, CategoryBanner,
                NumItem, MediaCards, ShareButtons, BookmarkButton, FontSizeControl
    sidebar/    Sidebar (TrendingWidget, TrendingTabs), NewsletterBox
    common/     Seo, Img, TimeAgo, Async, ErrorState, Skeletons, AdSlot, Pagination, SectionHead,
                VideoPlayer (hls.js), LoginModal, PreferencesModal, StoryViewer,
                Logo (wordmark per language), LanguagePicker (first visit)
    layout/     … + LanguageSwitcher (top bar)
  pages/        Home, Category, Article, Search, Video, Gallery, LiveTv, Static, Bookmarks, NotFound
  hooks/        queries.js (all TanStack Query hooks) · useNow · useScrollEffects · usePageSetup · useLocalStorage
  i18n/         languages.js · I18nContext (useI18n: t, lang, setLang) · translate.js · format.js · locales/{bn,en,hi,ta,te}.js
  lib/          bootstrap.js (only the Bootstrap plugins used: Collapse, Dropdown, Modal, Offcanvas)
  context/      ThemeContext (dark mode) · AuthContext · ToastContext
  utils/        bn.js (numbers, dates, "time ago" in the current language) · urls.js · constants.js · sanitize.js
  styles/       style.css (original, minus the removed welcome popup) · app.css (React-only additions)
```

## 6. How the original behaviour was carried over

| Static site (`js/main.js`) | React version |
|---|---|
| Hard-coded arrays | API → TanStack Query hooks |
| `tplCard / tplRow / tplOverlay / tplFeature / tplNum` | `NewsCard` variants, `FeatureCard`, `NumItem` |
| `LAYOUTS` (feature-grid, cards-list, mosaic, poster, split) | `CategoryBlock layout="…"` |
| Ticker / live timeline refresh | `refetchInterval: 60 s` + one shared 10 s clock (`useNow`) |
| `.h-scroll` + arrow buttons | Swiper with the same cards and the same `.scroll-btn` arrows |
| Bootstrap data attributes | Kept: offcanvas, dropdowns, collapse and modals still use Bootstrap JS |
| Dark mode, font size, page loader, hero fit, reading progress | Ported one-to-one (same `localStorage` keys) |

Also new: skeleton loaders, a Bengali error state with retry, lazy images, code
splitting per page (hls.js loads only when a video plays), per-page SEO tags with
JSON-LD, article HTML sanitised with DOMPurify, bookmarks, category preferences,
and a web-story viewer.

## 7. Deploy to GitHub Pages

1. Push this project to the `MrygBengali` repository (branch `main`).
2. In the repo, open **Settings → Pages → Source** and choose **GitHub Actions**.
3. Every push to `main` runs [.github/workflows/deploy.yml](.github/workflows/deploy.yml),
   which builds with base `/MrygBengali/` and publishes `dist/`.

**SPA 404 fallback:** GitHub Pages has no server routing, so a deep link like
`/MrygBengali/news/some-story` would normally show GitHub's 404 page. The build
copies `index.html` to `404.html` (a small plugin in [vite.config.js](vite.config.js)),
so GitHub serves the app for every path and React Router shows the right page,
or the Bengali 404.

To override env values in CI without editing files, set repository
**Variables** (Settings → Secrets and variables → Actions → Variables) with the same names.

> The deployed site runs on mocks (`VITE_USE_MOCK=true`) until phase 3. MSW
> runs as a service worker, which GitHub Pages (HTTPS) supports.

## 8. Notes

* **Theme: always dark, pure black.** The site has no light mode and no theme toggle.
  The colours are the dark-theme tokens in `src/styles/style.css` (`--bg: #000`,
  `--card: #0E0E0E`, `--navy*` set to black). Every blue-tinted grey in the
  stylesheets was converted to a neutral grey. Crimson and gold accents are unchanged.

* **React Router 6 advisories.** `npm audit` reports open advisories for React Router
  6.x (open redirect via `<Link>` with untrusted paths; ReDoS in path matching). Fixes
  exist only in v7. This app never builds links from untrusted input. Upgrading to
  `react-router` v7 is mostly a drop-in change and is recommended before launch.
* **Social share previews.** Meta tags are set in the browser. Google reads them,
  but Facebook and WhatsApp crawlers don't run JavaScript. For rich previews, add
  server-side rendering or pre-rendering of `/news/:slug` in phase 3, for example
  ASP.NET serving the meta tags.
* **Endpoints added beyond the original list:** `GET /weather` (top bar) and
  `DELETE /user/bookmarks/{newsId}`. The market strip is part of `GET /homepage`.
  See API.md.

* **Languages.** বাংলা (default), English, हिंदी, தமிழ், తెలుగు. See section 9.

## 9. Languages

**What the reader sees.** On the first visit a window asks *"আপনার ভাষা বেছে নিন /
Choose your language"*.
The 🌐 menu in the top bar changes it at any time. Everything switches: menus,
buttons, dates and numbers (Bengali keeps ০–৯, the others use 0–9), the news
itself, the page title and SEO tags, `<html lang>`, the fonts, and the logo
(**MRYG বাংলা / English / हिंदी / தமிழ் / తెలుగు**, also on the page loader).

**Addresses (SEO).** Each language has its own address, so search engines can
index every version:

| Language | Example |
|---|---|
| বাংলা (default) | `/MrygBengali/news/new-industrial-policy-announced` |
| English | `/MrygBengali/en/news/new-industrial-policy-announced` |
| हिंदी / தமிழ் / తెలుగు | `/MrygBengali/hi/…`, `/ta/…`, `/te/…` |

* **The address decides the language.** Opening `/en/…` shows English and saves
  English as the reader's choice (no picker). The language menu links to the same
  page in the other language, and Back/Forward work across languages.
* **Saved choice.** A reader who chose English and opens an address without a
  prefix (an old Bengali link, the bare home page) is sent to the `/en/` address
  by a small script in `index.html`, before anything loads. Crawlers have no saved
  choice, so they always get exactly the address they asked for.
* **SEO tags on every page:** `canonical` (the page's own language),
  `<link rel="alternate" hreflang="bn|en|hi|ta|te">` for all five versions, plus
  `hreflang="x-default"` (Bengali), `og:locale` + `og:locale:alternate`, and
  JSON-LD URLs in the page's language.

**How it works.**

* `src/i18n/locales/<lang>.js`: every interface text, under the same keys.
  `bn.js` is the reference; a missing key falls back to Bengali.
* `useI18n()` gives `t('key', { vars })`, `lang`, `setLang`, `catName`. Outside
  React, `tNow()` and the `utils/bn.js` helpers use the current language.
* Routing: `src/App.jsx` mounts the same pages under `/` (Bengali) and under
  `/en`, `/hi`, `/ta`, `/te`; `Layout` receives the route's language and the
  provider follows it before the page renders. `src/i18n/paths.js` adds/strips the
  prefix; every URL helper in `src/utils/urls.js` (`articleUrl`, `categoryUrl`, …)
  returns the address in the current language, so links never leave it.
* Switching language remounts the layout once, so every label re-renders, and
  every TanStack Query key ends with the language (`['news','detail',slug,'en']`):
  each language is fetched and cached on its own.
* Axios adds `?lang=` and `Accept-Language` to every request (API.md → *Languages*).
* Fonts: Hind / Baloo 2 (Hindi), Hind Madurai / Baloo Thambi 2 (Tamil) and Hind
  Guntur / Baloo Tammudu 2 (Telugu) load only when that language is chosen.
* Mock API: `src/api/mocks/data/i18n/<lang>.js` translates every mock story,
  video, gallery, story, schedule, page and ad; `data/localize.js` builds each
  language's dataset once.

**Add a language** (e.g. Marathi `mr`):

1. Add a row in `src/i18n/languages.js` (name, picker title `pick`, locale, logo files, Google Fonts).
2. Copy `src/i18n/locales/en.js` to `mr.js`, translate it, and add a line to `LOADERS` in
   `src/i18n/translate.js` (each language is its own file, downloaded only when chosen).
3. Add the logo: add a row to `LOGOS` in `scripts/make-logos.mjs`, then run
   `npm i --no-save puppeteer-core` and
   `node scripts/make-logos.mjs "<path to chrome.exe>"`. It writes
   `public/images/brand/logo-{red,white}-mr.png`.
4. Add `html[lang="mr"]` font variables (and, if words are long, nav sizes) in `src/styles/app.css`.
5. Mock only: add `src/api/mocks/data/i18n/mr.js` and a line to `PACKS` in `data/localize.js`.
6. Add the code to the two `(en|hi|ta|te)` patterns in the scripts in `index.html`
   (routes, links and `hreflang` tags pick the new language up from `languages.js`).

**Limits and next steps for SEO.**

* GitHub Pages has no server routing: a deep link such as `/en/news/x` is served by
  `404.html` (the app), **with HTTP status 404**. Browsers show the page fine, but
  search engines may not index deep links served that way. For real indexing,
  host on a server that returns `index.html` with status 200 for every route
  (the ASP.NET Core app in phase 3, Netlify/Vercel rewrites, or Nginx `try_files`).
* Titles and descriptions are set by JavaScript. Google renders it; most social
  crawlers do not (see Notes). Server rendering or pre-rendering fixes both.
* Phase 3: generate `sitemap.xml` from the database with all five addresses per
  story (`<xhtml:link rel="alternate" hreflang="…">`) and list it in `robots.txt`.

