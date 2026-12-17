import { lazy, Suspense, useState } from 'react';
import { useWebStories } from '../../hooks/queries';
import { StoryCard } from '../news/MediaCards';
import ErrorState from '../common/ErrorState';
import Carousel, { ScrollArrows, useArrows } from './Carousel';
import { useI18n } from '../../i18n/I18nContext';

const StoryViewer = lazy(() => import('../common/StoryViewer'));

/** Web story row (GET /web-stories); tapping a cover opens the full-screen viewer. */
export default function WebStories() {
  const { t } = useI18n();
  const query = useWebStories({ page: 1, limit: 12 });
  const arrows = useArrows();
  const [open, setOpen] = useState(null);

  return (
    <section className="container" aria-labelledby="sec-stories">
      <div className="sec-head">
        <h2 className="sec-title" id="sec-stories"><i className="bi bi-phone" />{t('story.section')}</h2>
        <ScrollArrows {...arrows} prevLabel={t('story.prev')} nextLabel={t('story.next')} />
      </div>
      {query.isPending && (
        <div className="d-flex gap-3 overflow-hidden" aria-hidden="true">
          {Array.from({ length: 7 }, (_, i) => <span key={i} className="story sk flex-shrink-0" />)}
        </div>
      )}
      {query.isError && !query.data && <ErrorState error={query.error} onRetry={query.refetch} compact />}
      {query.data?.items?.length > 0 && (
        <Carousel
          className="story-swiper"
          label={t('story.section')}
          items={query.data.items}
          arrows={arrows}
          renderItem={(s) => <StoryCard story={s} onOpen={setOpen} />}
        />
      )}
      {open && (
        <Suspense fallback={null}>
          <StoryViewer story={open} onClose={() => setOpen(null)} />
        </Suspense>
      )}
    </section>
  );
}
