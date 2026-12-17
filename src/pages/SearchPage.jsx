import { useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import Seo from '../components/common/Seo';
import ErrorState from '../components/common/ErrorState';
import { SkeletonGrid } from '../components/common/Skeletons';
import CategoryBanner from '../components/news/CategoryBanner';
import NewsCard from '../components/news/NewsCard';
import SearchBar from '../components/layout/SearchBar';
import { useCategories, useSearch } from '../hooks/queries';
import { useBodyPage } from '../hooks/usePageSetup';
import { toBn } from '../utils/bn';
import { tNow } from '../i18n/translate';

const COLS = 'col-sm-6 col-lg-4 col-xl-3';

/** Loads the next page when the sentinel scrolls into view (button stays as a fallback). */
function useInfiniteScroll(ref, { enabled, onLoad }) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver((entries) => { if (entries[0].isIntersecting) onLoad(); }, { rootMargin: '400px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, enabled, onLoad]);
}

/** /search?q= — results with infinite scroll. */
export default function SearchPage() {
  useBodyPage('category');
  const [params] = useSearchParams();
  const q = (params.get('q') || '').trim();
  const query = useSearch(q);
  const cats = useCategories();
  const sentinel = useRef(null);

  const pages = query.data?.pages || [];
  const items = pages.flatMap((p) => p.items);
  const total = pages[0]?.total;
  const loadMore = query.fetchNextPage;

  useInfiniteScroll(sentinel, { enabled: !!query.hasNextPage && !query.isFetchingNextPage, onLoad: loadMore });

  const title = q ? tNow('search.titleQ', { q }) : tNow('search.title');
  return (
    <main id="main">
      <Seo title={title} description={q ? tNow('search.seoQ', { q }) : tNow('search.seo')} noindex />
      <CategoryBanner
        title={title}
        description={q ? (total != null ? tNow('search.found', { n: total }) : tNow('search.searching')) : tNow('search.prompt')}
        icon="bi-search"
        categories={cats.data?.items}
      />
      <section className="container py-4" aria-label={tNow('search.results')}>
        <div className="search-page-form mb-4"><SearchBar id="q-page" withTags={!q} /></div>

        {!q ? null : query.isPending ? (
          <SkeletonGrid count={8} cols={COLS} />
        ) : query.isError && !items.length ? (
          <ErrorState title={tNow('search.error')} error={query.error} onRetry={query.refetch} />
        ) : items.length === 0 ? (
          <div className="empty-state"><i className="bi bi-search fs-1 d-block mb-2" />{tNow('search.empty')}</div>
        ) : (
          <>
            <div className="row g-3" id="catGrid">
              {items.map((n) => <div key={n.id} className={COLS}><NewsCard news={n} variant="small" /></div>)}
            </div>
            <div ref={sentinel} className="text-center mt-4">
              {query.isFetchingNextPage && <SkeletonGrid count={4} cols={COLS} />}
              {query.isFetchNextPageError && (
                <ErrorState compact title={tNow('search.loadMoreError')} error={query.error} onRetry={loadMore} />
              )}
              {query.hasNextPage && !query.isFetchingNextPage && !query.isFetchNextPageError && (
                <button type="button" className="btn btn-outline-danger px-4" onClick={() => loadMore()}>
                  {tNow('search.loadMore')} <i className="bi bi-arrow-down ms-1" />
                </button>
              )}
              {!query.hasNextPage && items.length > 12 && <p className="meta justify-content-center">{tNow('search.end')}</p>}
            </div>
          </>
        )}
      </section>
    </main>
  );
}
