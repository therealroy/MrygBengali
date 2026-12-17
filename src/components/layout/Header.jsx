import { Link } from 'react-router-dom';
import { useLive } from '../../hooks/queries';
import { useNow } from '../../hooks/useNow';
import { currentShowIndex } from '../../utils/bn';
import { liveTvUrl, homeUrl } from '../../utils/urls';
import Logo from '../common/Logo';
import { useI18n } from '../../i18n/I18nContext';

/** Masthead: logo + tagline | "live now" card (tablet and up). */
export default function Header() {
  const { t } = useI18n();
  const { data: live } = useLive();
  const now = useNow();
  const idx = currentShowIndex(live?.schedule, new Date(now));
  const show = idx >= 0 ? live.schedule[idx].title : t('header.defaultShow');

  return (
    <header className="masthead">
      <div className="container d-flex align-items-center justify-content-between gap-3">
        <div className="d-flex align-items-center gap-3 min-w-0">
          <Link to={homeUrl()} className="site-logo" aria-label={t('site.homeLink')}>
            <Logo eager />
          </Link>
          <p className="masthead-tagline">
            <strong>{t('site.tagline')}</strong>
            <span>{t('site.taglineSub')}</span>
          </p>
        </div>
        <Link to={liveTvUrl()} className="masthead-live d-none d-md-flex">
          <span className="ml-thumb"><span className="live-badge"><span className="pulse" />LIVE</span></span>
          <span className="ml-text"><small>{t('header.nowLive')}</small><strong className="js-current-show">{show}</strong></span>
          <i className="bi bi-play-circle-fill ml-play" aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}
