import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Img from '../common/Img';
import TimeAgo from '../common/TimeAgo';
import { bnNumber } from '../../utils/bn';
import { articleUrl, categoryUrl } from '../../utils/urls';
import { useI18n } from '../../i18n/I18nContext';
import { catLabel } from '../../i18n/translate';

/**
 * Featured story (homepage hero and category page): whole photo beside / above a
 * navy text panel. Tells the CSS how far down the page it starts (--hero-top) so
 * the hero fits the screen, exactly like initHeroFit() on the static site.
 */
export default function FeatureCard({ news: n, headingTag: H = 'h2' }) {
  const ref = useRef(null);
  const { t } = useI18n();

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const set = () => {
      const top = el.getBoundingClientRect().top + window.scrollY;
      el.style.setProperty('--hero-top', `${Math.round(top)}px`);
    };
    set();
    let t;
    const onResize = () => { clearTimeout(t); t = setTimeout(set, 120); };
    window.addEventListener('resize', onResize);
    window.addEventListener('load', set, { once: true });
    document.fonts?.ready.then(set);
    return () => {
      clearTimeout(t);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('load', set);
    };
  }, []);

  return (
    <article className="feature-split" ref={ref}>
      <Link to={articleUrl(n)} className="fs-media" tabIndex={-1}>
        <Img src={n.image} alt={n.title} eager />
      </Link>
      <div className="fs-body">
        <Link to={categoryUrl(n.category.slug)} className="tag">{catLabel(n.category)}</Link>
        <H className="headline h-xl"><Link to={articleUrl(n)}>{n.title}</Link></H>
        <p className="excerpt clamp-3">{n.summary}</p>
        <div className="meta">
          <span><i className="bi bi-clock" /><TimeAgo date={n.publishedAt} /></span>
          <span><i className="bi bi-eye" />{bnNumber(n.views ?? 0)}</span>
        </div>
        <Link to={articleUrl(n)} className="fs-more">{t('news.readMore')} <i className="bi bi-arrow-right" aria-hidden="true" /></Link>
      </div>
    </article>
  );
}
