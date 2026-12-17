# MRYG বাংলা — API contract (v1)

This is what the React frontend expects from the ASP.NET Core API (phase 3).
The mock in `src/api/mocks/handlers.js` implements exactly this, so the frontend
can be tested against either one.

## Conventions

| | |
|---|---|
| Base URL | `VITE_API_BASE_URL`, e.g. `https://api.mrygbangla.com/api/v1`. All paths below are relative to it |
| Format | JSON, UTF-8, **camelCase** property names (ASP.NET Core default) |
| Dates | ISO 8601 UTC strings, e.g. `"2026-12-17T05:12:00.000Z"` |
| Text | Text is sent as-is (UTF-8). Digits are plain `0–9`; the frontend converts them to `০–৯` for Bengali |
| Language | Every request carries `?lang=bn\|en\|hi\|ta\|te` **and** `Accept-Language` (e.g. `en-IN,en;q=0.9`). Return all text in that language: titles, summaries, content, captions, category `name`/`description`, schedule, tags, ad alt/label, page HTML **and error `message`s**. Unknown or missing language → Bengali. Slugs, ids, images and numbers are the same in every language. See *Languages* below |
| Images | Absolute URLs (CDN). Relative paths are also accepted and resolved against the site |
| Auth | `Authorization: Bearer <token>` on `/auth/me`, `/auth/logout` and `/user/*` |
| CORS | Allow the site origin, methods `GET POST PUT DELETE`, headers `Authorization, Content-Type` |
| Caching | Public `GET`s may send `Cache-Control: public, max-age=60` (breaking/latest: 30) |

### List response (every list endpoint)

```json
{ "items": [ ... ], "page": 1, "limit": 12, "total": 35, "totalPages": 3 }
```

* `page` is 1-based. `limit` is capped by the server (100 max).
* Out-of-range pages return `200` with `items: []`.
* Endpoints that are not really paged (categories, breaking, latest, …) still use
  this envelope with `page: 1`.

### Error response

```json
{ "status": 404, "message": "খবরটি খুঁজে পাওয়া যায়নি।", "errors": null }
```

| Status | When | Frontend behaviour |
|---|---|---|
| 400 | Bad query (e.g. empty search) | Shows `message` |
| 401 | Missing/expired token | Clears the token, signs the reader out |
| 404 | Unknown slug | Shows the Bengali 404 page |
| 409 | Already exists (newsletter) | Shows `message` |
| 422 | Validation (`errors`: `{ field: [messages] }`) | Shows `message` |
| 5xx | Server error | Error box with "আবার চেষ্টা করুন" (retried twice automatically) |

`message` should be **Bengali**: it is shown to readers as-is.

### NewsSummary vs News

List endpoints return **NewsSummary** = News **without** `content` and `keyPoints`
(lighter payload). Only `GET /news/{slug}` returns the full **News**.
See [DATA-MODEL.md](DATA-MODEL.md) for every field.

---

## Site

### `GET /categories`

All categories, in menu order. The navbar is built from this:
`showInNav && !inMoreMenu` → main links, `inMoreMenu` → "আরও" dropdown.

```json
{
  "items": [
    { "id": 1, "slug": "rajya", "nameBn": "রাজ্য", "nameEn": "State", "icon": "bi-map",
      "order": 1, "showInNav": true, "inMoreMenu": false,
      "description": "রাজ্যের রাজনীতি, প্রশাসন ও জেলার সর্বশেষ খবর।" },
    { "id": 12, "slug": "shiksha", "nameBn": "শিক্ষা", "nameEn": "Education", "icon": "bi-mortarboard",
      "order": 12, "showInNav": true, "inMoreMenu": true,
      "description": "শিক্ষা বিভাগের সর্বশেষ খবর, বিশ্লেষণ ও বিশেষ প্রতিবেদন।" }
  ],
  "page": 1, "limit": 100, "total": 17, "totalPages": 1
}
```

`icon` is a [Bootstrap Icons](https://icons.getbootstrap.com) class name.

### `GET /breaking?limit=8`

Ticker items, newest first. Breaking stories first, then the latest stories as
filler. Polled every 60 s.

```json
{
  "items": [
    { "id": 72, "slug": "live-parliament-winter-session",
      "title": "লাইভ আপডেট: সংসদের শীতকালীন অধিবেশনে উত্তপ্ত বিতর্ক",
      "publishedAt": "2026-12-17T05:10:00.000Z", "isLive": true }
  ],
  "page": 1, "limit": 8, "total": 8, "totalPages": 1
}
```

### `GET /trending-tags`

"জনপ্রিয়" chips in the search panel. `query` is what gets searched.

```json
{
  "items": [
    { "id": 1, "label": "মেট্রো", "query": "মেট্রো" },
    { "id": 2, "label": "ক্রিকেট", "query": "ভারত" }
  ],
  "page": 1, "limit": 6, "total": 6, "totalPages": 1
}
```

### `GET /homepage`

Everything the homepage needs in one call. `featured[0]` is the lead story;
`featured[1..3]` are the cards under it. If there are fewer than 4 featured
stories, fill with the latest ones. `sections` are fixed by the design: rajya 5,
desh 5, khela 5, binodon 5, byabsa 4, projukti 4 items.

```json
{
  "featured": [ NewsSummary, NewsSummary, NewsSummary, NewsSummary ],
  "sections": [
    { "category": { "slug": "rajya", "nameBn": "রাজ্য", "icon": "bi-map" },
      "items": [ NewsSummary, "… 5 items" ] },
    { "category": { "slug": "desh", "nameBn": "দেশ", "icon": "bi-flag" }, "items": [ "…" ] }
  ],
  "market": [
    { "name": "সেনসেক্স", "value": 82410.35, "change": 0.62, "prefix": "" },
    { "name": "সোনা (১০ গ্রাম)", "value": 76450, "change": -0.35, "prefix": "₹" }
  ],
  "updatedAt": "2026-12-17T05:12:00.000Z"
}
```

`change` is a percentage (`0.62` = ▲ ০.৬২%).

### `GET /live`

Live TV. The frontend works out the "now on air" show from `schedule` and the
reader's clock (India time). `streamUrl` is HLS (`.m3u8`) or MP4.

```json
{
  "isLive": true,
  "channelName": "MRYG বাংলা",
  "streamUrl": "https://cdn.example.com/live/master.m3u8",
  "poster": "https://cdn.example.com/live/poster.jpg",
  "viewers": 12400,
  "schedule": [
    { "time": "06:00", "title": "সুপ্রভাত বাংলা", "desc": "দিনের শুরুতে খবর, আবহাওয়া ও যানজটের আপডেট" },
    { "time": "10:00", "title": "খবর সারাদিন", "desc": "সরাসরি সম্প্রচার, ঘটনাস্থল থেকে প্রতিনিধিরা" }
  ]
}
```

### `GET /weather`  *(added: needed by the top bar on every page)*

```json
{ "city": "কলকাতা", "temp": 18, "text": "হালকা কুয়াশা", "icon": "bi-cloud-fog2",
  "updatedAt": "2026-12-17T05:00:00.000Z" }
```

### `GET /ads?position={position}`

Active ads for one slot. The frontend shows `items[0]`, so the server may rotate
or weight them.

Positions: `home-top-mobile`, `home-infeed`, `sidebar`, `article-inline`, `category-infeed`.

```json
{
  "items": [
    { "id": 3, "position": "sidebar", "type": "portrait",
      "imageUrl": "https://cdn.example.com/ads/bacbpl-portrait.jpg", "width": 374, "height": 534,
      "linkUrl": "https://www.bacbpl.in",
      "alt": "BACBPL অফার — ১০০ এমবিপিএস ইন্টারনেট, ওটিটি প্যাক ও টেলিফোন পরিষেবা মাত্র ৭০০ টাকায়",
      "label": "বিজ্ঞাপন: BACBPL ইন্টারনেট অফার (নতুন ট্যাবে খুলবে)" }
  ],
  "page": 1, "limit": 1, "total": 1, "totalPages": 1
}
```

`type`: `landscape` | `portrait`. `label` is the screen-reader text.
No ad → `items: []` (the slot is hidden).

---

## News

> Route order matters: `/news/latest`, `/news/most-read` and `/news/featured`
> must be matched **before** `/news/{slug}`.

### `GET /news?category={slug}&page=1&limit=12`

Newest first. `category` is optional (omit it for all news).
Unknown category → `404`. Category page: `limit=12`; page 1 shows `items[0]` as
the featured story.

```json
{ "items": [ NewsSummary, "…" ], "page": 1, "limit": 12, "total": 35, "totalPages": 3 }
```

### `GET /news/latest?limit=16`

Newest first (সর্বশেষ timeline and sidebar). Polled every 60 s.

### `GET /news/most-read?limit=10`

By `views`, descending. Ideally counted over the last 24–48 h. Sidebar uses
1–5 (ট্রেন্ডিং) and 6–10 (সর্বাধিক পঠিত).

### `GET /news/featured?limit=4`

Stories with `isFeatured = true`, newest first.

All three return `{ items: NewsSummary[], page: 1, limit, total, totalPages: 1 }`.

### `GET /news/{slug}`

One full article. `404` if not found or not published.
The server should increment `views` here (or via a separate beacon).

```json
{
  "id": 1,
  "slug": "new-industrial-policy-announced",
  "title": "রাজ্যে নতুন শিল্পনীতি ঘোষণা, কর্মসংস্থানের বড় সুযোগ তৈরির আশ্বাস",
  "summary": "নতুন নীতিতে ছোট ও মাঝারি শিল্পে বিশেষ ছাড়, জেলায় জেলায় শিল্পতালুক গড়ার পরিকল্পনা।",
  "content": "<p><strong>কলকাতা:</strong> …</p><blockquote>…</blockquote><h2>কী বলছেন বিশেষজ্ঞরা?</h2><p>…</p>",
  "image": "https://cdn.example.com/news/1/cover.jpg",
  "imageCaption": "প্রতীকী ছবি। সৌজন্যে: MRYG বাংলা",
  "category": { "nameBn": "রাজ্য", "slug": "rajya" },
  "author": { "name": "সুদীপ্ত বসু", "avatar": null },
  "tags": ["রাজ্য", "পশ্চিমবঙ্গ", "প্রশাসন", "সর্বশেষ খবর"],
  "keyPoints": [
    "প্রথম পর্যায়ে কয়েকটি জেলায় পরীক্ষামূলকভাবে কাজ শুরু।",
    "বিশেষজ্ঞদের মতে দীর্ঘমেয়াদে ইতিবাচক প্রভাব পড়বে।"
  ],
  "publishedAt": "2026-12-17T05:08:00.000Z",
  "updatedAt": "2026-12-17T05:12:00.000Z",
  "views": 8919,
  "isBreaking": true,
  "isLive": false,
  "isFeatured": true,
  "videoUrl": null,
  "readTime": 2
}
```

* `content` is HTML. Allowed tags: `p, h2, h3, strong, em, a, ul, ol, li, blockquote, img, figure, figcaption, br`.
  The frontend sanitises it anyway (DOMPurify) and places an ad after the 2nd `</p>`.
* `videoUrl` set → the article shows a player (HLS or MP4) instead of the image.
* `readTime` is in minutes (≈ 200 words/minute).

### `GET /news/{slug}/related?limit=6`

Same category first, then latest. Never the article itself.
Returns `{ items: NewsSummary[], … }`. `404` if the slug is unknown.

### `GET /search?q={text}&page=1&limit=12`

Matches title, summary, tags and category name. Newest first (or by relevance).
Empty `q` → `400`. Used with infinite scroll: the frontend asks for
`page + 1` while `page < totalPages`.

```json
{ "items": [ NewsSummary, "…" ], "page": 1, "limit": 12, "total": 64, "totalPages": 6 }
```

---

## Media

### `GET /videos?page=1&limit=12`

```json
{
  "items": [
    { "id": 101, "slug": "morning-headlines-at-a-glance",
      "title": "সকালের শিরোনাম: এক নজরে আজকের সব বড় খবর",
      "description": "…",
      "thumbnail": "https://cdn.example.com/videos/101.jpg",
      "videoUrl": "https://cdn.example.com/videos/101/master.m3u8",
      "duration": 272, "views": 24000, "category": "rajya",
      "publishedAt": "2026-12-17T04:52:00.000Z" }
  ],
  "page": 1, "limit": 12, "total": 12, "totalPages": 1
}
```

`duration` is in seconds (shown as `৪:৩২`). `category` is a category slug (optional).

### `GET /videos/{slug}`

One video (same object). `404` if not found.

### `GET /galleries?page=1&limit=8`

List **without** `photos`:

```json
{
  "items": [
    { "id": 201, "slug": "city-christmas-preparations",
      "title": "আলোয় ঝলমলে শহরে বড়দিনের প্রস্তুতি",
      "description": "…", "cover": "https://cdn.example.com/galleries/201/cover.jpg",
      "count": 12, "publishedAt": "2026-12-17T04:42:00.000Z" }
  ],
  "page": 1, "limit": 8, "total": 12, "totalPages": 2
}
```

### `GET /galleries/{slug}`

Same object **with** `photos`:

```json
{
  "id": 201, "slug": "city-christmas-preparations", "title": "…", "description": "…",
  "cover": "…", "count": 12, "publishedAt": "…",
  "photos": [
    { "id": 20101, "url": "https://cdn.example.com/galleries/201/1.jpg",
      "caption": "ভোরের আলোয় অন্য রূপে শহর।", "credit": "ছবি: MRYG বাংলা",
      "width": 1200, "height": 800 }
  ]
}
```

### `GET /web-stories?page=1&limit=12`

Slides are included in the list: tapping a cover opens the viewer without another request.

```json
{
  "items": [
    { "id": 301, "slug": "winter-travel-top-7", "title": "শীতে ঘুরতে যাওয়ার সেরা ৭ জায়গা",
      "cover": "https://cdn.example.com/stories/301/cover.jpg",
      "publishedAt": "2026-12-17T04:32:00.000Z",
      "slides": [
        { "image": "https://cdn.example.com/stories/301/1.jpg", "text": "দার্জিলিং: কাঞ্চনজঙ্ঘার হাতছানি" }
      ] }
  ],
  "page": 1, "limit": 12, "total": 12, "totalPages": 1
}
```

Covers 9:16 (e.g. 360×640); slide images 9:16 (720×1280).

---

## Static pages

### `GET /pages/{slug}`

Slugs: `about`, `contact`, `privacy`, `terms`, `advertise`, `careers`. `404` otherwise.

```json
{
  "slug": "about",
  "title": "আমাদের সম্পর্কে",
  "metaDescription": "MRYG বাংলা — ২৪ ঘণ্টার ডিজিটাল বাংলা সংবাদমাধ্যম। …",
  "content": "<p><strong>MRYG বাংলা</strong> একটি ২৪ ঘণ্টার ডিজিটাল সংবাদমাধ্যম। …</p><h2>আমাদের লক্ষ্য</h2>…",
  "updatedAt": "2026-12-01T10:00:00.000Z"
}
```

---

## Newsletter

### `POST /newsletter/subscribe`

```json
// request
{ "email": "reader@example.com" }
// 201
{ "message": "ধন্যবাদ! আপনার সাবস্ক্রিপশন সফল হয়েছে।" }
// 422
{ "status": 422, "message": "অনুগ্রহ করে একটি সঠিক ইমেল ঠিকানা দিন।", "errors": { "email": ["অবৈধ ইমেল"] } }
// 409
{ "status": 409, "message": "এই ইমেলটি আগেই সাবস্ক্রাইব করা আছে।" }
```

Store emails lower-cased; consider double opt-in and rate limiting.

---

## Auth (Google sign-in)

Flow: Google Identity Services gives the browser an **ID token** → the frontend
posts it to `/auth/google` → the API **verifies it with Google** (signature,
`aud` = your client ID, `iss`, `exp`), finds or creates the user, and returns its
own token.

### `POST /auth/google`

```json
// request
{ "credential": "<Google ID token (JWT)>" }
// 200
{
  "token": "<API access token, e.g. JWT>",
  "expiresAt": "2026-12-24T05:12:00.000Z",
  "user": User
}
// 401: token invalid/expired
{ "status": 401, "message": "Google লগইন যাচাই করা যায়নি।" }
```

> Demo mode: when `VITE_GOOGLE_CLIENT_ID` is empty the frontend sends
> `"credential": "demo"`. Only the mock accepts it; **the real API must reject it**
> (or accept it only in Development).

### `GET /auth/me`  *(Bearer)*

```json
// 200
{
  "id": "u_1f2e…",
  "name": "ডেমো পাঠক",
  "email": "demo.reader@example.com",
  "avatar": "https://lh3.googleusercontent.com/…",
  "isDemo": false,
  "preferences": { "categories": ["khela", "projukti"], "theme": "light", "notifications": false },
  "createdAt": "2026-12-10T08:00:00.000Z"
}
```

`401` if the token is missing or expired: the frontend then signs the reader out.

### `POST /auth/logout`  *(Bearer)*

Revokes the token. `204 No Content`.

---

## User  *(all Bearer; `401` without a valid token)*

### `GET /user/bookmarks?page=1&limit=100`

The reader's saved stories, newest bookmark first, as NewsSummary.
The frontend loads up to 100 to know which articles are saved.

```json
{ "items": [ NewsSummary ], "page": 1, "limit": 100, "total": 3, "totalPages": 1 }
```

### `POST /user/bookmarks`

```json
// request
{ "newsId": 29 }
// 201 (idempotent: saving twice is fine)
{ "newsId": 29, "createdAt": "2026-12-17T05:20:00.000Z" }
```

`404` if the news id does not exist.

### `DELETE /user/bookmarks/{newsId}`

`204 No Content` (also when it was not bookmarked).

### `PUT /user/preferences`

Full replace of the preferences object. Unknown category slugs are dropped.

```json
// request
{ "categories": ["khela", "projukti"], "notifications": true }
// 200: the updated User (same shape as /auth/me)
```

---

## Endpoint summary

| Method | Path | Auth | Returns |
|---|---|---|---|
| GET | `/categories` | – | List&lt;Category&gt; |
| GET | `/breaking?limit` | – | List&lt;BreakingItem&gt; |
| GET | `/trending-tags` | – | List&lt;TrendingTag&gt; |
| GET | `/homepage` | – | Homepage |
| GET | `/live` | – | LiveTv |
| GET | `/weather` | – | Weather *(added)* |
| GET | `/ads?position` | – | List&lt;Ad&gt; |
| GET | `/news?category&page&limit` | – | List&lt;NewsSummary&gt; |
| GET | `/news/latest?limit` | – | List&lt;NewsSummary&gt; |
| GET | `/news/most-read?limit` | – | List&lt;NewsSummary&gt; |
| GET | `/news/featured?limit` | – | List&lt;NewsSummary&gt; |
| GET | `/news/{slug}` | – | News |
| GET | `/news/{slug}/related?limit` | – | List&lt;NewsSummary&gt; |
| GET | `/search?q&page&limit` | – | List&lt;NewsSummary&gt; |
| GET | `/videos?page&limit` | – | List&lt;Video&gt; |
| GET | `/videos/{slug}` | – | Video |
| GET | `/galleries?page&limit` | – | List&lt;Gallery&gt; (no photos) |
| GET | `/galleries/{slug}` | – | Gallery (with photos) |
| GET | `/web-stories?page&limit` | – | List&lt;WebStory&gt; |
| GET | `/pages/{slug}` | – | Page |
| POST | `/newsletter/subscribe` | – | `{ message }` |
| POST | `/auth/google` | – | `{ token, expiresAt, user }` |
| POST | `/auth/logout` | Bearer | 204 |
| GET | `/auth/me` | Bearer | User |
| GET | `/user/bookmarks?page&limit` | Bearer | List&lt;NewsSummary&gt; |
| POST | `/user/bookmarks` | Bearer | `{ newsId, createdAt }` |
| DELETE | `/user/bookmarks/{newsId}` | Bearer | 204 *(id in path)* |
| PUT | `/user/preferences` | Bearer | User |


## Languages

The site is available in বাংলা (`bn`, default), English (`en`), हिंदी (`hi`),
தமிழ் (`ta`) and తెలుగు (`te`). The reader picks one on the first visit; it is
saved in the browser and sent with **every** request:

```
GET /api/v1/news/new-industrial-policy-announced?lang=en
Accept-Language: en-IN,en;q=0.9
```

Rules for the API:

* Read `lang` from the query string first, then `Accept-Language`, else `bn`.
* Translatable fields are returned **already translated** (one language per
  response, no `{ bn, en, … }` objects). If a translation is missing, fall back to
  Bengali for that field.
* Categories carry a localised **`name`** next to `nameBn` (kept for
  compatibility). The frontend shows `name` and falls back to `nameBn`.
  The same `name` appears in `news.category` and in `/homepage` sections.
* Search (`/search?q=`) matches the text of the requested language
  (case-insensitive for English).
* Responses vary by language: send `Vary: Accept-Language` and include `lang` in
  any server or CDN cache key.
* Slugs are the same in every language: the frontend's addresses are
  `/news/{slug}` (Bengali) and `/{lang}/news/{slug}` (en, hi, ta, te), and it
  always sends the language as `?lang=`, never inside the API path.
* For SEO the API (or the server that hosts the site) should also produce a
  `sitemap.xml` listing each story's five addresses with `hreflang` alternates.
* Interface labels (menus, buttons, dates) are translated in the frontend
  (`src/i18n/locales/*.js`); the API only translates content.
