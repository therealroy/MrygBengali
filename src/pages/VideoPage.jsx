import { Link, useParams } from 'react-router-dom';
import Seo from '../components/common/Seo';
import ErrorState from '../components/common/ErrorState';
import VideoPlayer from '../components/common/VideoPlayer';
import TimeAgo from '../components/common/TimeAgo';
import ShareButtons from '../components/news/ShareButtons';
import VideoSection from '../components/home/VideoSection';
import Sidebar from '../components/sidebar/Sidebar';
import { useCategories, useVideo } from '../hooks/queries';
import { useBodyPage } from '../hooks/usePageSetup';
import { bnCompact, bnDateTime, bnDuration } from '../utils/bn';
import { catName } from '../utils/constants';
import { categoryUrl, homeUrl } from '../utils/urls';
import NotFoundPage from './NotFoundPage';
import { tNow } from '../i18n/translate';

/** /video/:slug */
export default function VideoPage() {
  useBodyPage('article');
  const { slug } = useParams();
  const query = useVideo(slug);
  const cats = useCategories();
  const v = query.data;

  if (query.isError && query.error?.status === 404) return <NotFoundPage message={tNow('video.notFound')} />;

  return (
    <main id="main">
      {v && (
        <Seo
          title={v.title}
          description={v.description}
          image={v.thumbnail}
          type="video.other"
          publishedTime={v.publishedAt}
          jsonLd={{
            '@context': 'https://schema.org',
            '@type': 'VideoObject',
            name: v.title,
            description: v.description,
            thumbnailUrl: [v.thumbnail],
            uploadDate: v.publishedAt,
            duration: `PT${Math.floor(v.duration / 60)}M${v.duration % 60}S`,
            contentUrl: v.videoUrl,
          }}
        />
      )}
      <div className="container py-4">
        <div className="row g-4">
          <div className="col-lg-8">
            {query.isPending && (
              <div className="article-wrap" aria-busy="true">
                <span className="sk sk-block d-block" style={{ aspectRatio: '16 / 9' }} />
                <span className="sk sk-line mt-3" style={{ height: 30 }} />
                <span className="sk sk-line" style={{ width: '60%' }} />
              </div>
            )}
            {query.isError && !v && <ErrorState title={tNow('video.loadError')} error={query.error} onRetry={query.refetch} />}
            {v && (
              <article className="article-wrap">
                <nav aria-label="breadcrumb">
                  <ol className="breadcrumb">
                    <li className="breadcrumb-item"><Link to={homeUrl()}><i className="bi bi-house-door-fill" /> {tNow('common.home')}</Link></li>
                    <li className="breadcrumb-item"><Link to={categoryUrl('video')}>{tNow('cat.video')}</Link></li>
                    <li className="breadcrumb-item active text-truncate" aria-current="page" style={{ maxWidth: 280 }}>{v.title}</li>
                  </ol>
                </nav>
                <div className="ratio ratio-16x9 article-video mb-3">
                  <VideoPlayer src={v.videoUrl} poster={v.thumbnail} title={v.title} />
                </div>
                {v.category && <Link to={categoryUrl(v.category)} className="tag">{catName(v.category, cats.data?.items)}</Link>}
                <h1 className="article-title">{v.title}</h1>
                <div className="author-row d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">
                  <div className="meta">
                    <span><i className="bi bi-calendar3" />{bnDateTime(v.publishedAt)}</span>
                    <span><i className="bi bi-clock" /><TimeAgo date={v.publishedAt} /></span>
                    <span><i className="bi bi-stopwatch" />{bnDuration(v.duration)}</span>
                    <span><i className="bi bi-eye" />{tNow('video.views', { n: bnCompact(v.views) })}</span>
                  </div>
                  <ShareButtons title={v.title} />
                </div>
                <p className="article-body mb-0">{v.description}</p>
              </article>
            )}
          </div>
          <Sidebar />
        </div>
      </div>
      <VideoSection title={tNow('video.more')} excludeSlug={slug} headingId="sec-more-videos" />
    </main>
  );
}
