import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Keyboard, Navigation, Thumbs } from 'swiper/modules';
import Seo from '../components/common/Seo';
import ErrorState from '../components/common/ErrorState';
import TimeAgo from '../components/common/TimeAgo';
import ShareButtons from '../components/news/ShareButtons';
import PhotoGallerySection from '../components/home/PhotoGallerySection';
import Sidebar from '../components/sidebar/Sidebar';
import { useGallery } from '../hooks/queries';
import { useBodyPage } from '../hooks/usePageSetup';
import { bnDateTime, toBn } from '../utils/bn';
import { asset, categoryUrl, homeUrl } from '../utils/urls';
import NotFoundPage from './NotFoundPage';
import { catLabel, tNow } from '../i18n/translate';

/** Main slider + thumbnail strip, caption and counter under each photo. */
function GallerySlider({ gallery }) {
  const [thumbs, setThumbs] = useState(null);
  const [index, setIndex] = useState(0);
  const photos = gallery.photos || [];
  const current = photos[index];

  return (
    <div className="gallery-viewer">
      <Swiper
        className="gallery-main"
        modules={[Navigation, Thumbs, Keyboard, A11y]}
        navigation
        keyboard={{ enabled: true }}
        thumbs={{ swiper: thumbs && !thumbs.destroyed ? thumbs : null }}
        onSlideChange={(s) => setIndex(s.activeIndex)}
        a11y={{ prevSlideMessage: tNow('photo.prev'), nextSlideMessage: tNow('photo.next') }}
      >
        {photos.map((p, i) => (
          <SwiperSlide key={p.id}>
            <img src={asset(p.url)} alt={p.caption || gallery.title} className="news-img" loading={i < 2 ? 'eager' : 'lazy'} width={p.width} height={p.height} />
          </SwiperSlide>
        ))}
      </Swiper>
      {current && (
        <figcaption className="gallery-caption">
          <span className="gallery-count">{toBn(index + 1)} / {toBn(photos.length)}</span>
          <span>{current.caption}</span>
          {current.credit && <small>{current.credit}</small>}
        </figcaption>
      )}
      <Swiper
        className="gallery-thumbs"
        modules={[Thumbs]}
        onSwiper={setThumbs}
        slidesPerView="auto"
        spaceBetween={8}
        watchSlidesProgress
      >
        {photos.map((p) => (
          <SwiperSlide key={p.id}><img src={asset(p.url)} alt="" loading="lazy" /></SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

/** /gallery/:slug */
export default function GalleryPage() {
  useBodyPage('article');
  const { slug } = useParams();
  const query = useGallery(slug);
  const g = query.data;

  if (query.isError && query.error?.status === 404) return <NotFoundPage message={tNow('photo.notFound')} />;

  return (
    <main id="main">
      {g && <Seo title={g.title} description={g.description} image={g.cover} type="article" publishedTime={g.publishedAt} />}
      <div className="container py-4">
        <div className="row g-4">
          <div className="col-lg-8">
            {query.isPending && (
              <div className="article-wrap" aria-busy="true">
                <span className="sk sk-line" style={{ height: 34 }} />
                <span className="sk sk-block d-block mt-3" style={{ aspectRatio: '3 / 2' }} />
              </div>
            )}
            {query.isError && !g && <ErrorState title={tNow('photo.loadError')} error={query.error} onRetry={query.refetch} />}
            {g && (
              <article className="article-wrap">
                <nav aria-label="breadcrumb">
                  <ol className="breadcrumb">
                    <li className="breadcrumb-item"><Link to={homeUrl()}><i className="bi bi-house-door-fill" /> {tNow('common.home')}</Link></li>
                    <li className="breadcrumb-item"><Link to={categoryUrl('photo')}>{tNow('cat.photo')}</Link></li>
                    <li className="breadcrumb-item active text-truncate" aria-current="page" style={{ maxWidth: 280 }}>{g.title}</li>
                  </ol>
                </nav>
                <span className="tag"><i className="bi bi-camera-fill me-1" />{tNow('photo.count', { n: g.count })}</span>
                <h1 className="article-title">{g.title}</h1>
                {g.description && <p className="standfirst">{g.description}</p>}
                <div className="author-row d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">
                  <div className="meta">
                    <span><i className="bi bi-calendar3" />{bnDateTime(g.publishedAt)}</span>
                    <span><i className="bi bi-clock" /><TimeAgo date={g.publishedAt} /></span>
                  </div>
                  <ShareButtons title={g.title} />
                </div>
                <GallerySlider gallery={g} />
              </article>
            )}
          </div>
          <Sidebar />
        </div>
      </div>
      <PhotoGallerySection title={tNow('photo.more')} excludeSlug={slug} />
    </main>
  );
}
