import { Link } from 'react-router-dom';
import { useVideos } from '../../hooks/queries';
import { categoryUrl } from '../../utils/urls';
import { VideoCard } from '../news/MediaCards';
import ErrorState from '../common/ErrorState';
import { SkeletonBlock } from '../common/Skeletons';
import Carousel, { ScrollArrows, useArrows } from './Carousel';
import { useI18n } from '../../i18n/I18nContext';

/** Dark video band with a swipeable row (GET /videos). */
export default function VideoSection({ title, excludeSlug, headingId = 'sec-video' }) {
  const { t } = useI18n();
  const query = useVideos({ page: 1, limit: 12 });
  const arrows = useArrows();
  const items = (query.data?.items || []).filter((v) => v.slug !== excludeSlug);

  return (
    <section className="video-section" aria-labelledby={headingId}>
      <div className="container">
        <div className="sec-head">
          <h2 className="sec-title" id={headingId}><i className="bi bi-play-btn-fill" />{title}</h2>
          <div className="d-flex align-items-end gap-3">
            <Link to={categoryUrl('video')} className="sec-more d-none d-sm-inline">{t('video.all')} <i className="bi bi-arrow-right" /></Link>
            <ScrollArrows {...arrows} prevLabel={t('video.prev')} nextLabel={t('video.next')} />
          </div>
        </div>
        {query.isPending && (
          <div className="d-flex gap-3 overflow-hidden">
            {[420, 290, 290, 290].map((w, i) => <SkeletonBlock key={i} height={w === 420 ? 236 : 163} className="flex-shrink-0 sk-dark" style={{ width: w }} />)}
          </div>
        )}
        {query.isError && !query.data && <ErrorState error={query.error} onRetry={query.refetch} compact className="on-dark" />}
        {items.length > 0 && (
          <Carousel
            className="video-swiper"
            label={t('video.section')}
            items={items}
            arrows={arrows}
            renderItem={(v) => <VideoCard video={v} />}
          />
        )}
      </div>
    </section>
  );
}
