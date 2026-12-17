import { useGalleries } from '../../hooks/queries';
import { categoryUrl } from '../../utils/urls';
import SectionHead from '../common/SectionHead';
import Async from '../common/Async';
import { GalleryTile } from '../news/MediaCards';
import { useI18n } from '../../i18n/I18nContext';

const BentoSkeleton = () => (
  <div className="bento" aria-hidden="true">
    {Array.from({ length: 8 }, (_, i) => <span key={i} className="tile sk" />)}
  </div>
);

/** Photo gallery — bento grid of the latest 8 galleries (GET /galleries). */
export default function PhotoGallerySection({ title, excludeSlug, className = 'container mb-5' }) {
  const { t } = useI18n();
  const query = useGalleries({ page: 1, limit: excludeSlug ? 9 : 8 });
  return (
    <section className={className} aria-labelledby="sec-photo">
      <SectionHead id="sec-photo" title={title || t('photo.section')} icon="bi-camera-fill" to={categoryUrl('photo')} moreLabel={t('photo.all')} />
      <Async query={query} skeleton={<BentoSkeleton />} compact>
        {(data) => (
          <div className="bento" id="photoGrid">
            {data.items.filter((g) => g.slug !== excludeSlug).slice(0, 8).map((g) => <GalleryTile key={g.id} gallery={g} />)}
          </div>
        )}
      </Async>
    </section>
  );
}
