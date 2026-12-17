import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import Seo from '../components/common/Seo';
import ErrorState from '../components/common/ErrorState';
import CategoryBanner from '../components/news/CategoryBanner';
import Sidebar from '../components/sidebar/Sidebar';
import { usePage } from '../hooks/queries';
import { useBodyPage } from '../hooks/usePageSetup';
import { bnShortDate } from '../utils/bn';
import { STATIC_PAGES } from '../utils/constants';
import { sanitizeHtml } from '../utils/sanitize';
import { pageUrl } from '../utils/urls';
import NotFoundPage from './NotFoundPage';
import { tNow } from '../i18n/translate';

/** /page/:slug — about, contact, privacy, terms, advertise, careers (GET /pages/:slug). */
export default function StaticPage() {
  useBodyPage('category');
  const { slug } = useParams();
  const query = usePage(slug);
  const page = query.data;
  const meta = STATIC_PAGES.find((p) => p.slug === slug);
  const html = useMemo(() => sanitizeHtml(page?.content || ''), [page?.content]);

  if (query.isError && query.error?.status === 404) return <NotFoundPage />;

  const title = page?.title || (meta ? tNow(meta.labelKey) : '…');
  return (
    <main id="main">
      <Seo title={page?.title || (meta && tNow(meta.labelKey))} description={page?.metaDescription} />
      <CategoryBanner title={title} icon={meta?.icon || 'bi-file-earmark-text'} tabs={false}
        description={page?.updatedAt ? tNow('pages.updated', { date: bnShortDate(page.updatedAt) }) : undefined} />
      <div className="container py-4">
        <div className="row g-4">
          <div className="col-lg-8">
            {query.isPending && (
              <div className="article-wrap" aria-busy="true">
                {[100, 92, 97, 40, 100, 88].map((w, i) => <span key={i} className="sk sk-line" style={{ width: `${w}%` }} />)}
              </div>
            )}
            {query.isError && !page && <ErrorState title={tNow('pages.loadError')} error={query.error} onRetry={query.refetch} />}
            {page && (
              <article className="article-wrap">
                <div className="article-body static-body" dangerouslySetInnerHTML={{ __html: html }} />
                <nav className="tag-list border-top pt-3 mt-3" aria-label={tNow('pages.others')}>
                  {STATIC_PAGES.filter((p) => p.slug !== slug).map((p) => (
                    <Link key={p.slug} to={pageUrl(p.slug)}>{tNow(p.labelKey)}</Link>
                  ))}
                </nav>
              </article>
            )}
          </div>
          <Sidebar />
        </div>
      </div>
    </main>
  );
}
