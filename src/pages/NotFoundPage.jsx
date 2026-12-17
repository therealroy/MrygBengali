import { Link } from 'react-router-dom';
import Seo from '../components/common/Seo';
import NewsCard from '../components/news/NewsCard';
import SearchBar from '../components/layout/SearchBar';
import { useLatest } from '../hooks/queries';
import { tNow } from '../i18n/translate';
import { homeUrl, liveTvUrl } from '../utils/urls';

/** Bengali 404 with search and the latest stories, so the reader is never stuck. */
export default function NotFoundPage({ message = tNow('notFound.text') }) {
  const { data } = useLatest(16);
  return (
    <main id="main" className="container py-5">
      <Seo title={tNow('notFound.seo')} noindex />
      <div className="not-found">
        <span className="nf-code" aria-hidden="true">{tNow('notFound.code')}</span>
        <h1 className="nf-title">{tNow('notFound.title')}</h1>
        <p className="nf-text">{message}</p>
        <div className="d-flex flex-wrap gap-2 justify-content-center">
          <Link to={homeUrl()} className="btn btn-danger px-4"><i className="bi bi-house-door-fill me-2" />{tNow('notFound.home')}</Link>
          <Link to={liveTvUrl()} className="btn btn-outline-secondary px-4"><i className="bi bi-broadcast me-2" />{tNow('notFound.live')}</Link>
        </div>
        <div className="nf-search"><SearchBar id="q-404" withTags /></div>
      </div>
      {data?.items?.length > 0 && (
        <section className="mt-5" aria-labelledby="sec-nf-latest">
          <div className="sec-head"><h2 className="sec-title" id="sec-nf-latest">{tNow('notFound.latest')}</h2></div>
          <div className="row g-3">
            {data.items.slice(0, 4).map((n) => (
              <div key={n.id} className="col-sm-6 col-lg-3"><NewsCard news={n} variant="small" /></div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
