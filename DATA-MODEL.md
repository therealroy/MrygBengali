# MRYG বাংলা — data model

Every entity and field the React frontend reads or sends, for designing the
database (phase 2) and the API DTOs (phase 3). Field names are the **JSON**
names (camelCase). Suggested SQL types assume SQL Server; adjust for PostgreSQL.

Legend: **R** = required in API output · *opt* = may be `null`/omitted ·
**DB-only** = stored but not sent to the frontend.

---

## 1. Category

| Field | Type | | Notes |
|---|---|---|---|
| `id` | int | R | PK |
| `slug` | string(40) | R | Unique, URL key. The 17 slugs below are linked from the design |
| `nameBn` | nvarchar(60) | R | Menu / heading label |
| `nameEn` | string(60) | *opt* | Admin use |
| `icon` | string(40) | R | Bootstrap Icons class, e.g. `bi-trophy` |
| `order` | int | R | Menu order |
| `showInNav` | bool | R | Appears in the navbar |
| `inMoreMenu` | bool | R | In the "আরও" dropdown instead of the main bar |
| `description` | nvarchar(300) | *opt* | Category banner text, meta description |
| `isActive` | bool | DB-only | Hide without deleting |

Seed slugs (in order): rajya, kolkata, desh, bidesh, khela, binodon, byabsa,
lifestyle, projukti, video, photo, shiksha, swasthya, chakri, jyotish, dharma, webstory.
The last six have `inMoreMenu = true`. `video`, `photo` and `webstory` category
pages list Videos, Galleries and WebStories respectively.

## 2. News (article)

| Field | Type | | Notes |
|---|---|---|---|
| `id` | int / bigint | R | PK. Used by bookmarks |
| `slug` | string(160) | R | Unique, ASCII, URL `/news/{slug}` |
| `title` | nvarchar(250) | R | |
| `summary` | nvarchar(600) | R | Standfirst, card excerpt, meta description |
| `content` | nvarchar(max) | R in detail | Sanitised HTML. **Not** in list responses |
| `image` | string(500) | R | Cover URL, 16:9 recommended (1200×675) |
| `imageCaption` | nvarchar(250) | *opt* | Default caption shown if empty |
| `category` | object | R | `{ nameBn, slug }`. DB: `categoryId` FK → Category |
| `author` | object | R | `{ name, avatar }`. DB: `authorId` FK → Author |
| `tags` | string[] | R | Can be `[]`. DB: Tag + NewsTag join table |
| `keyPoints` | string[] | *opt* | "এক নজরে" bullets. **Not** in lists. DB: NewsKeyPoint table or JSON column |
| `publishedAt` | datetime2 (UTC) | R | Sort key everywhere |
| `updatedAt` | datetime2 (UTC) | R | "শেষ আপডেট" shown when ≠ publishedAt |
| `views` | int / bigint | R | Most-read ranking, shown on cards |
| `isBreaking` | bool | R | Goes to the ticker first |
| `isLive` | bool | R | "লাইভ আপডেট" badge on the article |
| `isFeatured` | bool | R | Homepage hero / `/news/featured` |
| `videoUrl` | string(500) | *opt* | HLS `.m3u8` or MP4: article shows a player |
| `readTime` | int (minutes) | R | Compute on save (words ÷ 200) |
| `status` | enum | DB-only | `draft` · `scheduled` · `published` · `archived`. API returns only published with `publishedAt ≤ now` |
| `createdAt`, `createdBy` | | DB-only | Audit |

**NewsSummary** = News minus `content` and `keyPoints` (all list endpoints).

Suggested indexes: `slug` (unique) · `(categoryId, publishedAt desc)` ·
`publishedAt desc` · `(isFeatured, publishedAt desc)` · `(isBreaking, publishedAt desc)` ·
full-text on `title, summary` (Bengali-aware or n-gram) for `/search`.

## 3. Author

| Field | Type | | Notes |
|---|---|---|---|
| `id` | int | DB-only | PK |
| `name` | nvarchar(100) | R | Shown as "{name}, MRYG বাংলা" |
| `avatar` | string(500) | *opt* | Round image; brand logo used when null |
| `bio`, `email` | | DB-only | Future author pages |

## 4. Tag

| Field | Type | Notes |
|---|---|---|
| `id` | int | DB-only, PK |
| `name` | nvarchar(60) | Unique. Sent as plain strings in `news.tags`; links to `/search?q={name}` |

Join table **NewsTag** (`newsId`, `tagId`), PK on both.

## 5. BreakingItem (projection of News)

`{ id, slug, title, publishedAt, isLive }` — no separate table.

## 6. TrendingTag

| Field | Type | | Notes |
|---|---|---|---|
| `id` | int | R | |
| `label` | nvarchar(40) | R | Chip text |
| `query` | nvarchar(60) | R | Search term used |
| `order`, `isActive` | | DB-only | Editor-managed |

## 7. Video

| Field | Type | | Notes |
|---|---|---|---|
| `id` | int | R | |
| `slug` | string(160) | R | Unique, `/video/{slug}` |
| `title` | nvarchar(250) | R | |
| `description` | nvarchar(1000) | R | |
| `thumbnail` | string(500) | R | 16:9 |
| `videoUrl` | string(500) | R | HLS or MP4 |
| `duration` | int (seconds) | R | |
| `views` | int | R | |
| `category` | string (slug) | *opt* | DB: `categoryId` FK |
| `publishedAt` | datetime2 | R | |

## 8. Gallery and Photo

**Gallery**

| Field | Type | | Notes |
|---|---|---|---|
| `id` | int | R | |
| `slug` | string(160) | R | Unique, `/gallery/{slug}` |
| `title` | nvarchar(250) | R | |
| `description` | nvarchar(600) | *opt* | |
| `cover` | string(500) | R | |
| `count` | int | R | Number of photos (store, or compute) |
| `publishedAt` | datetime2 | R | |
| `photos` | Photo[] | detail only | Ordered |

**Photo** (`galleryId` FK)

| Field | Type | | Notes |
|---|---|---|---|
| `id` | int | R | |
| `url` | string(500) | R | |
| `caption` | nvarchar(300) | *opt* | |
| `credit` | nvarchar(100) | *opt* | |
| `width`, `height` | int | R | Prevents layout shift |
| `order` | int | DB-only | Sort order |

## 9. WebStory and Slide

**WebStory**: `id`, `slug` (unique), `title` nvarchar(120), `cover` (9:16),
`publishedAt`, `slides` (Slide[], always included).

**WebStorySlide** (`storyId` FK): `image` (9:16), `text` nvarchar(200), `order` (DB-only).

## 10. Ad

| Field | Type | | Notes |
|---|---|---|---|
| `id` | int | R | |
| `position` | enum string | R | `home-top-mobile` · `home-infeed` · `sidebar` · `article-inline` · `category-infeed` |
| `type` | enum string | R | `landscape` (16:9-ish) · `portrait` |
| `imageUrl` | string(500) | R | |
| `width`, `height` | int | R | Intrinsic size |
| `linkUrl` | string(500) | R | Opens in a new tab, `rel="sponsored"` |
| `alt` | nvarchar(250) | R | Image alt text |
| `label` | nvarchar(250) | R | Screen-reader label ("বিজ্ঞাপন: …") |
| `startsAt`, `endsAt`, `weight`, `isActive`, `advertiser` | | DB-only | Scheduling / rotation |
| `impressions`, `clicks` | | DB-only | Reporting (future) |

## 11. LiveTv (single row / settings)

| Field | Type | Notes |
|---|---|---|
| `isLive` | bool | |
| `channelName` | nvarchar(60) | |
| `streamUrl` | string(500) | HLS |
| `poster` | string(500) | |
| `viewers` | int | Can come from the streaming provider |
| `schedule` | ScheduleSlot[] | Ordered by time |

**ScheduleSlot**: `time` ("HH:mm", India time) · `title` nvarchar(80) ·
`desc` nvarchar(200) · DB-only `dayOfWeek` (null = every day), `order`.

## 12. Weather

`city` nvarchar(40) · `temp` int (°C) · `text` nvarchar(60) ·
`icon` (Bootstrap Icons class) · `updatedAt`.
Usually fetched from a weather provider and cached (15 min), not stored.

## 13. MarketQuote (inside `/homepage`)

`name` nvarchar(40) · `value` decimal(18,2) · `change` decimal(6,2) (percent) ·
`prefix` string(4) (`"₹"` or `""`). DB-only: `order`, `updatedAt`.

## 14. Homepage (composite, no table)

`featured` NewsSummary[4] · `sections` [{ `category`: { slug, nameBn, icon }, `items`: NewsSummary[] }] ·
`market` MarketQuote[] · `updatedAt`.

## 15. Page (static)

| Field | Type | Notes |
|---|---|---|
| `slug` | string(40) | Unique: about, contact, privacy, terms, advertise, careers |
| `title` | nvarchar(120) | |
| `metaDescription` | nvarchar(300) | |
| `content` | nvarchar(max) | Sanitised HTML |
| `updatedAt` | datetime2 | |

## 16. User

| Field | Type | | Notes |
|---|---|---|---|
| `id` | string / guid | R | |
| `name` | nvarchar(120) | R | From Google |
| `email` | string(254) | R | Unique |
| `avatar` | string(500) | *opt* | Google picture URL |
| `isDemo` | bool | R | Always `false` from the real API |
| `preferences` | object | R | See below. DB: columns or a JSON column |
| `createdAt` | datetime2 | R | |
| `googleSub` | string(64) | DB-only | Google `sub` claim, unique: the real identity key |
| `lastLoginAt`, `isBlocked` | | DB-only | |

**UserPreferences**: `categories` string[] (category slugs) · `theme` `"light" | "dark"` ·
`notifications` bool.

## 17. Session / token

The frontend only stores the `token` string (`localStorage` key `mryg-token`) and
sends it as `Bearer`. Stateless JWT or a DB **Session** table
(`token hash`, `userId`, `expiresAt`, `revokedAt`) both work. `/auth/logout` must revoke it.

## 18. Bookmark

| Field | Type | Notes |
|---|---|---|
| `userId` | FK → User | PK part |
| `newsId` | FK → News | PK part |
| `createdAt` | datetime2 | Sort: newest first |

## 19. NewsletterSubscriber

| Field | Type | Notes |
|---|---|---|
| `id` | int | |
| `email` | string(254) | Unique, lower-cased |
| `createdAt` | datetime2 | |
| `confirmedAt`, `unsubscribedAt`, `source` | | DB-only (double opt-in) |

---

## Relationships

```
Category 1───* News *───1 Author
News *───* Tag            (NewsTag)
User *───* News           (Bookmark)
Category 1───* Video      (optional)
Gallery 1───* Photo
WebStory 1───* WebStorySlide
LiveTv 1───* ScheduleSlot
```

## Things the frontend computes itself (no fields needed)

* Bengali digits (০–৯), Bengali dates, "১০ মিনিট আগে"
* "নতুন" badge (published < 15 min ago)
* Current live show (from `schedule` + clock)
* Image fallback colour, skeletons, reading progress, dark mode, article font size (all in `localStorage`)


## Languages (translation tables)

Content exists in five languages: `bn` (source/default), `en`, `hi`, `ta`, `te`.
Keep the language-neutral columns (ids, slugs, images, dates, counts, flags) in
the main tables and put every translatable text in a `…Translation` table keyed
by `(parentId, lang)`. The API joins the requested language and falls back to
`bn` per field.

| Table | Key | Translated columns |
|---|---|---|
| `Language` | `code` CHAR(2) PK | `nativeName`, `englishName`, `locale` (bn-IN…), `isActive`, `sortOrder` |
| `CategoryTranslation` | `categoryId, lang` | `name`, `description` |
| `NewsTranslation` | `newsId, lang` | `title`, `summary`, `content` (HTML), `imageCaption`, `keyPoints` (JSON), `metaDescription` |
| `AuthorTranslation` | `authorId, lang` | `name` |
| `TagTranslation` | `tagId, lang` | `name` |
| `TrendingTagTranslation` | `trendingTagId, lang` | `label`, `query` |
| `VideoTranslation` | `videoId, lang` | `title`, `description` |
| `GalleryTranslation` / `PhotoTranslation` | `galleryId/photoId, lang` | `title`, `description` / `caption`, `credit` |
| `WebStoryTranslation` / `WebStorySlideTranslation` | `storyId/slideId, lang` | `title` / `text` |
| `ScheduleSlotTranslation` | `slotId, lang` | `title`, `desc` |
| `AdTranslation` | `adId, lang` | `alt`, `label` |
| `PageTranslation` | `pageId, lang` | `title`, `metaDescription`, `content` (HTML), `updatedAt` |
| `MarketQuoteTranslation` | `quoteId, lang` | `name` |

Notes:

* `Category.nameBn` stays (the API still returns it); the API adds `name` = the
  translation for the requested language.
* Slugs are shared by all languages, so a link works in every language.
* A story may be published in some languages only: add `isPublished` to
  `NewsTranslation` and skip unpublished rows in lists for that language.
* `User.preferences` may later store `language` if the choice should follow the
  account across devices (today it is kept in the browser: `localStorage["mryg-lang"]`).
