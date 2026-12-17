import { lazy, Suspense, useRef, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import Seo from '../components/common/Seo';
import AdSlot from '../components/common/AdSlot';
import ErrorState from '../components/common/ErrorState';
import Pagination from '../components/common/Pagination';
import TimeAgo from '../components/common/TimeAgo';
import { SkeletonFeature, SkeletonGrid } from '../components/common/Skeletons';
import CategoryBanner from '../components/news/CategoryBanner';
import FeatureCard from '../components/news/FeatureCard';
import NewsCard from '../components/news/NewsCard';
import { GalleryTile, StoryCard, VideoCard } from '../components/news/MediaCards';
import { useCategories, useGalleries, useNewsList, useVideos, useWebStories } from '../hooks/queries';
import { useBodyPage } from '../hooks/usePageSetup';
import { toBn } from '../utils/bn';
import { AD_POSITIONS, PAGE_SIZE } from '../utils/constants';
import NotFoundPage from './NotFoundPage';
import { catLabel, tNow } from '../i18n/translate';

const StoryViewer = lazy(() => import('../components/common/StoryViewer'));

const COLS = 'col-sm-6 col-lg-4 col-xl-3';

/** In-feed ad after a full row of stories: 4 cards (phones/tablets), 6 (laptops), 8 (desktops). */
function withAds(cards) {
  if (cards.length <= 8) return cards;
  const ad = (cls, key) => (
    <div key={key} className={`col-12 my-2 ${cls}`}><AdSlot position={AD_POSITIONS.CATEGORY_INFEED} /></div>
  );
  const out = [...cards];
  out.splice(8, 0, ad('d-none d-xl-block', 'ad-xl'));
  out.splice(6, 0, ad('d-none d-lg-block d-xl-none', 'ad-lg'));
  out.splice(4, 0, ad('d-lg-none', 'ad-sm'));
  return out;
}

const Empty = ({ text = tNow('category.empty') }) => (
  <div className="col-12"><div className="empty-state"><i className="bi bi-search fs-1 d-block mb-2" />{text}</div></div>
);

/* ---------- one view per kind of category ---------- */

/** News categories: featured story on page 1, then a grid of cards with in-feed ads. */
function NewsGrid({ items, page, scrollRef }) {
  const showFeature = page === 1 && items.length > 0;
  const list = showFeature ? items.slice(1) : items;
  return (
    <>
      {showFeature && (
        <div id="catFeature" className="mb-4" ref={scrollRef} style={{ scrollMarginTop: 70 }}><FeatureCard news={items[0]} /></div>
      )}
      <div className="row g-3" id="catGrid" ref={showFeature ? undefined : scrollRef} style={{ scrollMarginTop: 70 }}>
        {list.length
          ? withAds(list.map((n) => <div key={n.id} className={COLS}><NewsCard news={n} variant="small" /></div>))
          : !showFeature && <Empty />}
      </div>
    </>
  );
}

/** Video: dark band with a video grid. */
const VideoGrid = ({ items, scrollRef }) => (
  <div className="video-section video-grid-band" ref={scrollRef}>
    <div className="row g-4">
      {items.map((v) => <div key={v.id} className={COLS}><VideoCard video={v} className="in-grid" /></div>)}
      {!items.length && <Empty text={tNow('video.empty')} />}
    </div>
  </div>
);

/** Photo: bento grid, 8 galleries a page. */
const PhotoGrid = ({ items, scrollRef }) => (
  <div className="bento" ref={scrollRef}>{items.map((g) => <GalleryTile key={g.id} gallery={g} />)}</div>
);

/** Web stories: wrap of covers that open the viewer. */
function StoryGrid({ items, scrollRef }) {
  const [open, setOpen] = useState(null);
  return (
    <>
      <div className="story-grid" ref={scrollRef}>{items.map((s) => <StoryCard key={s.id} story={s} onOpen={setOpen} />)}</div>
      {open && <Suspense fallback={null}><StoryViewer story={open} onClose={() => setOpen(null)} /></Suspense>}
    </>
  );
}

const KINDS = {
  news: { View: NewsGrid, unit: 'category.countNews', limit: PAGE_SIZE,
    skeleton: (page) => <>{page === 1 && <div className="mb-4"><SkeletonFeature /></div>}<SkeletonGrid count={8} cols={COLS} /></> },
  video: { View: VideoGrid, unit: 'category.countVideos', limit: PAGE_SIZE, skeleton: () => <SkeletonGrid count={8} cols={COLS} /> },
  photo: { View: PhotoGrid, unit: 'category.countGalleries', limit: 8,
    skeleton: () => <div className="bento">{Array.from({ length: 8 }, (_, i) => <span key={i} className="tile sk" />)}</div> },
  webstory: { View: StoryGrid, unit: 'category.countStories', limit: PAGE_SIZE,
    skeleton: () => <div className="story-grid">{Array.from({ length: 8 }, (_, i) => <span key={i} className="story sk" />)}</div> },
};

/** Picks the right endpoint for the category: /news, /videos, /galleries or /web-stories. */
function useListing(slug, page, enabled) {
  const kind = KINDS[slug] ? slug : 'news';
  const p = { page, limit: KINDS[kind].limit };
  const queries = {
    news: useNewsList({ category: slug, ...p }, { enabled: enabled && kind === 'news' }),
    video: useVideos(p, { enabled: enabled && kind === 'video' }),
    photo: useGalleries(p, { enabled: enabled && kind === 'photo' }),
    webstory: useWebStories(p, { enabled: enabled && kind === 'webstory' }),
  };
  return { kind, query: queries[kind] };
}

/** /category/:slug */
export default function CategoryPage() {
  useBodyPage('category');
  const { slug } = useParams();
  const [params, setParams] = useSearchParams();
  const page = Math.max(1, Number(params.get('page')) || 1);
  const scrollRef = useRef(null);
  const cats = useCategories();

  const category = cats.data?.items?.find((c) => c.slug === slug);
  const { kind, query } = useListing(slug, page, !!category);

  // Unknown slug → 404, but only once the real list has arrived (not the built-in fallback)
  if (!category) return cats.isPlaceholderData ? null : <NotFoundPage />;

  const onPage = (p) => {
    setParams(p > 1 ? { page: String(p) } : {});
    requestAnimationFrame(() => scrollRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };

  const { View, unit, skeleton } = KINDS[kind];
  const data = query.data;
  const name = catLabel(category);
  const description = category.description || tNow('category.desc', { name });
  const stats = [];
  if (data) stats.push({ icon: 'bi-journal-text', content: <strong>{tNow(unit, { n: data.total })}</strong> });
  if (data?.items?.[0]?.publishedAt) stats.push({ icon: 'bi-clock-history', content: <>{tNow('category.updated')} <TimeAgo date={data.items[0].publishedAt} /></> });

  return (
    <main id="main">
      <Seo title={page > 1 ? tNow('category.page', { name, n: page }) : name} description={description} />
      <CategoryBanner
        title={name}
        description={description}
        icon={category.icon || 'bi-newspaper'}
        stats={stats}
        activeSlug={slug}
        categories={cats.data?.items}
      />
      <section className="container py-4" aria-label={tNow('category.list')}>
        {query.isPending && skeleton(page)}
        {query.isError && !data && <ErrorState error={query.error} onRetry={query.refetch} />}
        {data && (
          <div className={query.isPlaceholderData ? 'is-refreshing' : undefined}>
            <View items={data.items} page={page} scrollRef={scrollRef} />
            <Pagination page={page} totalPages={data.totalPages} onChange={onPage} />
          </div>
        )}
      </section>
    </main>
  );
}
