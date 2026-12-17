/**
 * The mock database in every language.
 *
 * The Bengali data in news.js / media.js / site.js is the source; for the
 * other languages each record is rebuilt from a translation pack
 * (data/i18n/<lang>.js) keyed by the same ids and positions. The real API
 * will do the same from its translation tables (see DATA-MODEL.md).
 *
 * dataFor('en') → { categories, news, videos, galleries, stories, live, tags, ads, weather, market, pages }
 */
import { dictionaries, loadLocale } from '../../../i18n/translate';
import { CATEGORIES } from './categories';
import { NEWS, BASE_ID } from './news';
import { VIDEOS, GALLERIES, WEB_STORIES } from './media';
import { LIVE, TRENDING_TAGS, ADS, WEATHER, MARKET, PAGES } from './site';
/* translation packs, downloaded the first time a language is asked for */
const PACKS = {
  en: () => import('./i18n/en'),
  hi: () => import('./i18n/hi'),
  ta: () => import('./i18n/ta'),
  te: () => import('./i18n/te'),
};
export const MOCK_LANGS = ['bn', ...Object.keys(PACKS)];

const readTimeOf = (html) => {
  const words = html.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
};

/* Bengali: the source data, plus the localised `name` field every language returns. */
function bengali() {
  const withName = (c) => ({ ...c, name: c.nameBn });
  return {
    categories: CATEGORIES.map(withName),
    news: NEWS.map((n) => ({ ...n, category: withName(n.category) })),
    videos: VIDEOS,
    galleries: GALLERIES,
    stories: WEB_STORIES,
    live: LIVE,
    tags: TRENDING_TAGS,
    ads: ADS,
    weather: WEATHER,
    market: MARKET,
    pages: PAGES,
  };
}

function translated(lang, p) {
  const catName = (slug) => dictionaries[lang]?.cat?.[slug] || slug;

  const categories = CATEGORIES.map((c) => ({
    ...c,
    name: catName(c.slug),
    description: p.categoryDescriptions[c.slug] || p.categoryDescription(catName(c.slug)),
  }));

  const news = NEWS.map((n) => {
    const base = BASE_ID.get(n.id) ?? n.id;
    const slug = n.category.slug;
    const name = catName(slug);
    const summary = p.summaries[base] || p.defaultSummary;
    const content = p.content(p.datelines[slug] || p.datelines.kolkata, summary);
    return {
      ...n,
      title: p.news[base] || n.title,
      summary,
      content,
      imageCaption: n.id % 3 === 0 ? p.fileCaption(name) : p.caption,
      category: { ...n.category, name },
      author: { ...n.author, name: p.authors[n.id % p.authors.length] },
      tags: [name, ...(p.tags[slug] || []), p.latestTag],
      keyPoints: p.keyPoints,
      readTime: readTimeOf(content),
    };
  });

  const videos = VIDEOS.map((v, i) => {
    const title = p.videos[i] || v.title;
    return { ...v, title, description: p.videoDescription(title) };
  });

  const galleries = GALLERIES.map((g, i) => {
    const title = p.galleries[i] || g.title;
    return {
      ...g,
      title,
      description: p.galleryDescription(title),
      photos: g.photos.map((ph, k) => ({ ...ph, caption: p.photoCaptions[k % p.photoCaptions.length], credit: p.photoCredit })),
    };
  });

  const stories = WEB_STORIES.map((s, i) => {
    const [title, texts] = p.stories[i] || [s.title, []];
    return {
      ...s,
      title,
      slides: s.slides.map((sl, k) => ({ ...sl, text: k === 0 ? title : texts[k - 1] || sl.text })),
    };
  });

  return {
    categories,
    news,
    videos,
    galleries,
    stories,
    live: {
      ...LIVE,
      channelName: p.live.channelName,
      schedule: LIVE.schedule.map((s, i) => ({ ...s, title: p.live.schedule[i][0], desc: p.live.schedule[i][1] })),
    },
    tags: TRENDING_TAGS.map((t, i) => ({ ...t, label: p.trendingTags[i][0], query: p.trendingTags[i][1] })),
    ads: ADS.map((a) => ({ ...a, ...p.ads[a.type] })),
    weather: { ...WEATHER, ...p.weather },
    market: MARKET.map((m, i) => ({ ...m, name: p.market[i] })),
    pages: PAGES.map((pg) => ({ ...pg, ...p.pages[pg.slug] })),
  };
}

const cache = new Map();

/** The whole mock dataset in one language (built once, then cached). */
export function dataFor(lang) {
  const l = MOCK_LANGS.includes(lang) ? lang : 'bn';
  if (!cache.has(l)) {
    const built = l === 'bn'
      ? Promise.resolve(bengali())
      : Promise.all([PACKS[l](), loadLocale(l)]).then(([m]) => translated(l, m.default));
    cache.set(l, built.catch((err) => { cache.delete(l); throw err; }));
  }
  return cache.get(l);
}
