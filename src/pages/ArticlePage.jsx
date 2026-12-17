import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import Seo from '../components/common/Seo';
import AdSlot from '../components/common/AdSlot';
import Async from '../components/common/Async';
import ErrorState from '../components/common/ErrorState';
import Img from '../components/common/Img';
import TimeAgo from '../components/common/TimeAgo';
import VideoPlayer from '../components/common/VideoPlayer';
import SectionHead from '../components/common/SectionHead';
import { SkeletonGrid } from '../components/common/Skeletons';
import NewsCard from '../components/news/NewsCard';
import ShareButtons from '../components/news/ShareButtons';
import FontSizeControl, { useArticleFontSize } from '../components/news/FontSizeControl';
import Sidebar from '../components/sidebar/Sidebar';
import { useNews, useRelated } from '../hooks/queries';
import { useBodyPage } from '../hooks/usePageSetup';
import { bnDateTime, toBn } from '../utils/bn';
import { AD_POSITIONS } from '../utils/constants';
import { sanitizeHtml, splitAfterParagraph } from '../utils/sanitize';
import { articleUrl, asset, categoryUrl, searchUrl, homeUrl } from '../utils/urls';
import { SITE_URL } from '../config';
import NotFoundPage from './NotFoundPage';
import { catLabel, tNow } from '../i18n/translate';
import { getLang, getLanguage } from '../i18n/languages';

function ArticleSkeleton() {
  return (
    <article className="article-wrap" aria-busy="true">
      <span className="visually-hidden">{tNow('site.loading')}</span>
      <span className="sk sk-line" style={{ width: '35%' }} />
      <span className="sk sk-line" style={{ width: '15%', height: 22, marginTop: 14 }} />
      <span className="sk sk-line" style={{ height: 38 }} />
      <span className="sk sk-line" style={{ width: '70%', height: 38 }} />
      <span className="sk sk-line" style={{ width: '90%', marginTop: 16 }} />
      <span className="sk sk-block my-3" style={{ aspectRatio: '16 / 9', display: 'block' }} />
      {[100, 95, 98, 60].map((w, i) => <span key={i} className="sk sk-line" style={{ width: `${w}%` }} />)}
    </article>
  );
}

function RelatedNews({ slug }) {
  const query = useRelated(slug, 6);
  return (
    <section className="mt-5" aria-labelledby="sec-related">
      <SectionHead id="sec-related" title={tNow('article.related')} />
      <Async query={query} skeleton={<SkeletonGrid count={3} cols="col-sm-6 col-lg-4" />} compact>
        {(data) => (
          <div className="row g-3" id="relatedGrid">
            {data.items.map((r) => <div key={r.id} className="col-sm-6 col-lg-4"><NewsCard news={r} variant="small" /></div>)}
          </div>
        )}
      </Async>
    </section>
  );
}

function Article({ n }) {
  const font = useArticleFontSize();
  const [before, after] = useMemo(() => splitAfterParagraph(sanitizeHtml(n.content), 2), [n.content]);
  const author = tNow('article.byline', { name: n.author?.name || tNow('article.staff') });

  return (
    <article className="article-wrap">
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><Link to={homeUrl()}><i className="bi bi-house-door-fill" /> {tNow('common.home')}</Link></li>
          <li className="breadcrumb-item"><Link to={categoryUrl(n.category.slug)}>{catLabel(n.category)}</Link></li>
          <li className="breadcrumb-item active text-truncate" aria-current="page" style={{ maxWidth: 280 }}>{n.title}</li>
        </ol>
      </nav>

      <Link to={categoryUrl(n.category.slug)} className="tag">{catLabel(n.category)}</Link>
      {n.isLive && <span className="tag tag-live ms-2"><span className="pulse" />{tNow('article.liveUpdates')}</span>}
      <h1 className="article-title">{n.title}</h1>
      {n.summary && <p className="standfirst">{n.summary}</p>}

      {/* Author, date, share */}
      <div className="author-row d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">
        <div className="d-flex align-items-center gap-2">
          <span className="author-avatar">
            <img src={n.author?.avatar ? asset(n.author.avatar) : asset('images/brand/icon-192.png')} alt="" width="46" height="46" loading="lazy" />
          </span>
          <div className="lh-sm">
            <div className="fw-semibold mb-1">{author}</div>
            <div className="meta">
              <span><i className="bi bi-calendar3" />{bnDateTime(n.publishedAt)}</span>
              <span><i className="bi bi-clock" /><TimeAgo date={n.publishedAt} /></span>
              {n.readTime > 0 && <span><i className="bi bi-book" />{tNow('article.readTime', { n: n.readTime })}</span>}
            </div>
          </div>
        </div>
        <ShareButtons title={n.title} newsId={n.id} />
      </div>

      {/* Featured image, or the player for video stories */}
      <figure className="article-figure mb-3">
        {n.videoUrl ? (
          <div className="ratio ratio-16x9 article-video"><VideoPlayer src={n.videoUrl} poster={n.image} title={n.title} /></div>
        ) : (
          <Img src={n.image} alt={n.title} eager width="1200" height="675" />
        )}
        <figcaption><i className="bi bi-camera me-1" />{n.imageCaption || tNow('article.caption')}</figcaption>
      </figure>

      <FontSizeControl control={font} />

      {n.keyPoints?.length > 0 && (
        <aside className="key-points" aria-label={tNow('article.keyPoints')}>
          <span className="tag">{tNow('article.keyPoints')}</span>
          <ul>{n.keyPoints.map((k) => <li key={k}>{k}</li>)}</ul>
        </aside>
      )}

      <div className="article-body" style={{ '--article-fs': `${font.size}px` }}>
        <div dangerouslySetInnerHTML={{ __html: before }} />
        <AdSlot position={AD_POSITIONS.ARTICLE_INLINE} className="ad-inline" />
        {after && <div dangerouslySetInnerHTML={{ __html: after }} />}
      </div>

      {n.tags?.length > 0 && (
        <div className="tag-list border-top pt-3 mt-3">
          <span className="fw-semibold me-2"><i className="bi bi-tags-fill text-danger me-1" />{tNow('article.tags')}</span>
          {n.tags.map((t) => <Link key={t} to={searchUrl(t)}>{t}</Link>)}
        </div>
      )}
      {n.updatedAt && n.updatedAt !== n.publishedAt && (
        <p className="meta mt-2 mb-0"><i className="bi bi-arrow-repeat" />{tNow('article.lastUpdated', { date: bnDateTime(n.updatedAt) })}</p>
      )}
    </article>
  );
}

/** /news/:slug */
export default function ArticlePage() {
  useBodyPage('article');
  const { slug } = useParams();
  const query = useNews(slug);
  const n = query.data;

  if (query.isError && query.error?.status === 404) return <NotFoundPage message={tNow('article.notFound')} />;

  return (
    <main id="main" className="container py-4">
      {n && (
        <Seo
          title={n.title}
          description={n.summary}
          image={n.image}
          type="article"
          publishedTime={n.publishedAt}
          modifiedTime={n.updatedAt}
          section={catLabel(n.category)}
          tags={n.tags}
          jsonLd={{
            '@context': 'https://schema.org',
            '@type': 'NewsArticle',
            headline: n.title,
            description: n.summary,
            image: [n.image],
            datePublished: n.publishedAt,
            dateModified: n.updatedAt || n.publishedAt,
            articleSection: catLabel(n.category),
            inLanguage: getLanguage(getLang()).locale,
            keywords: n.tags?.join(', '),
            inLanguage: 'bn',
            author: [{ '@type': 'Person', name: n.author?.name || tNow('article.staff') }],
            publisher: { '@type': 'Organization', name: tNow('site.name'), logo: { '@type': 'ImageObject', url: `${SITE_URL}/images/brand/icon-512.png` } },
            mainEntityOfPage: `${SITE_URL}${articleUrl(n)}`,
          }}
        />
      )}
      <div className="row g-4">
        <div className="col-lg-8">
          {query.isPending && <ArticleSkeleton />}
          {query.isError && !n && <ErrorState error={query.error} onRetry={query.refetch} />}
          {n && <Article n={n} />}
          {n && <RelatedNews slug={n.slug} />}
        </div>
        <Sidebar />
      </div>
    </main>
  );
}
