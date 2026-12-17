import { Link } from 'react-router-dom';
import Img from '../common/Img';
import { bnCompact, bnDuration, toBn } from '../../utils/bn';
import { asset, galleryUrl, videoUrl } from '../../utils/urls';
import { useI18n } from '../../i18n/I18nContext';

/** Video thumbnail card (dark sections). Was tplVideo(). */
export function VideoCard({ video: v, className = '' }) {
  const { t } = useI18n();
  return (
    <Link to={videoUrl(v)} className={`v-card ${className}`}>
      <div className="media">
        <Img src={v.thumbnail} alt={v.title} />
        <span className="play" aria-hidden="true"><i className="bi bi-play-fill" /></span>
        <span className="dur"><span className="visually-hidden">{t('video.duration')} </span>{bnDuration(v.duration)}</span>
      </div>
      <h3 className="headline clamp-2">{v.title}</h3>
      <div className="meta"><span><i className="bi bi-eye" />{t('video.views', { n: bnCompact(v.views) })}</span></div>
    </Link>
  );
}

/** Photo gallery tile (bento grid). Was tplTile(). */
export function GalleryTile({ gallery: g }) {
  const { t } = useI18n();
  return (
    <Link to={galleryUrl(g)} className="tile">
      <Img src={g.cover} alt={g.title} />
      <span className="count"><i className="bi bi-camera-fill me-1" />{t('photo.count', { n: g.count })}</span>
      <div className="cap"><h3 className="headline">{g.title}</h3></div>
    </Link>
  );
}

/** Web story cover. Was tplStory(); now opens the story viewer. */
export function StoryCard({ story: s, onOpen }) {
  const { t } = useI18n();
  return (
    <button type="button" className="story" onClick={() => onOpen(s)} aria-label={t('story.open', { title: s.title })}>
      <Img src={s.cover} alt="" />
      <span className="bars" aria-hidden="true"><span /><span /><span /><span /></span>
      <span className="brand"><img src={asset('images/brand/icon-64.png')} alt="" width="24" height="24" loading="lazy" />{t('site.name')}</span>
      <h3 className="headline">{s.title}</h3>
    </button>
  );
}
