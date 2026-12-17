import Seo from '../components/common/Seo';
import ErrorState from '../components/common/ErrorState';
import { SkeletonGrid } from '../components/common/Skeletons';
import CategoryBanner from '../components/news/CategoryBanner';
import NewsCard from '../components/news/NewsCard';
import BookmarkButton from '../components/news/BookmarkButton';
import { useAuth } from '../context/AuthContext';
import { useBookmarks } from '../hooks/queries';
import { useBodyPage } from '../hooks/usePageSetup';
import { toBn } from '../utils/bn';
import { catLabel, tNow } from '../i18n/translate';

const COLS = 'col-sm-6 col-lg-4 col-xl-3';

/** /bookmarks — the reader's saved stories (GET /user/bookmarks). */
export default function BookmarksPage() {
  useBodyPage('category');
  const { isAuthenticated, status, openLogin } = useAuth();
  const query = useBookmarks(isAuthenticated);
  const items = query.data?.items || [];

  return (
    <main id="main">
      <Seo title={tNow('bookmark.title')} noindex />
      <CategoryBanner
        title={tNow('bookmark.title')}
        icon="bi-bookmark-fill"
        tabs={false}
        description={isAuthenticated && query.data ? tNow('bookmark.count', { n: items.length }) : tNow('bookmark.sub')}
      />
      <section className="container py-4">
        {status === 'loading' || (isAuthenticated && query.isPending) ? (
          <SkeletonGrid count={4} cols={COLS} />
        ) : !isAuthenticated ? (
          <div className="empty-state">
            <i className="bi bi-person-lock fs-1 d-block mb-2" />
            <p>{tNow('bookmark.loginPrompt')}</p>
            <button type="button" className="btn btn-danger px-4" onClick={openLogin}>{tNow('bookmark.loginButton')}</button>
          </div>
        ) : query.isError ? (
          <ErrorState error={query.error} onRetry={query.refetch} />
        ) : items.length === 0 ? (
          <div className="empty-state">
            <i className="bi bi-bookmark fs-1 d-block mb-2" />
            {tNow('bookmark.emptyBefore')} <i className="bi bi-bookmark" /> {tNow('bookmark.emptyAfter')}
          </div>
        ) : (
          <div className="row g-3">
            {items.map((n) => (
              <div key={n.id} className={`${COLS} position-relative`}>
                <NewsCard news={n} variant="small" />
                <BookmarkButton newsId={n.id} className="card-bookmark" />
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
