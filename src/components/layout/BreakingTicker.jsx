import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useBreaking } from '../../hooks/queries';
import { bnClock } from '../../utils/bn';
import { articleUrl } from '../../utils/urls';
import { useI18n } from '../../i18n/I18nContext';

/**
 * Breaking news ticker (GET /breaking, refreshed every 60 s).
 * The list is doubled so the CSS loop is seamless; the copy is hidden from
 * screen readers and the keyboard.
 */
export default function BreakingTicker() {
  const { data } = useBreaking();
  const { t } = useI18n();
  const items = data?.items || [];
  const trackRef = useRef(null);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track || !items.length) return;
    const id = requestAnimationFrame(() => {
      const seconds = Math.max(25, Math.round(track.scrollWidth / 2 / 65)); // ≈65px per second
      track.style.setProperty('--ticker-duration', `${seconds}s`);
    });
    return () => cancelAnimationFrame(id);
  }, [items]);

  const render = (copy) =>
    items.map((n) => (
      <Link key={`${copy}-${n.id}`} to={articleUrl(n)} {...(copy ? { 'aria-hidden': 'true', tabIndex: -1 } : {})}>
        <time>{bnClock(n.publishedAt)}</time>{n.title}
      </Link>
    ));

  return (
    <div className="ticker-bar">
      <div className="container px-0 px-sm-2">
        <div className="ticker" role="region" aria-label={t('ticker.aria')}>
          <span className="ticker-label"><i className="bi bi-lightning-charge-fill" />{t('ticker.label')}</span>
          <div className="ticker-viewport">
            <div className="ticker-track" id="tickerTrack" ref={trackRef}>
              {render(0)}
              {render(1)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
