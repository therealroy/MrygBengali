import { Link } from 'react-router-dom';
import { useNow } from '../../hooks/useNow';
import { useWeather } from '../../hooks/queries';
import { bnClock, bnDate, toBn } from '../../utils/bn';
import { SOCIAL_LINKS } from '../../utils/constants';
import { liveTvUrl } from '../../utils/urls';
import AccountMenu from './AccountMenu';
import LanguageSwitcher from './LanguageSwitcher';
import { useI18n } from '../../i18n/I18nContext';

function Weather() {
  const { t } = useI18n();
  const { data: w } = useWeather();
  if (!w) return <span id="weather" className="d-none d-lg-inline" />;
  return (
    <span id="weather" className="d-none d-lg-inline">
      <i className={`bi ${w.icon} me-1`} />{w.city} {toBn(w.temp)}{t('topbar.degree')} · {w.text}
    </span>
  );
}

/** Slim top bar: date · live clock · weather | social · e-paper · live TV · language · account */
export default function TopBar() {
  const { t } = useI18n();
  const now = useNow();
  const d = new Date(now);

  return (
    <div className="topbar">
      <div className="container d-flex align-items-center justify-content-between gap-2">
        <div className="d-flex align-items-center gap-3">
          <span><i className="bi bi-calendar3 me-1" /><span className="js-date">{bnDate(d)}</span></span>
          <span className="divider d-none d-sm-inline-block" />
          <span className="d-none d-sm-inline"><i className="bi bi-clock me-1" /><time id="liveClock" dateTime={d.toISOString()}>{bnClock(d)}</time></span>
          <span className="divider d-none d-lg-inline-block" />
          <Weather />
        </div>
        <div className="d-flex align-items-center gap-2 gap-sm-3">
          <div className="social d-none d-lg-flex gap-1">
            {SOCIAL_LINKS.map((s) => (
              <a key={s.label} href={s.href} aria-label={s.label}><i className={`bi ${s.icon}`} /></a>
            ))}
          </div>
          <a href="#" className="d-none d-sm-inline"><i className="bi bi-newspaper me-1" />{t('topbar.epaper')}</a>
          <Link to={liveTvUrl()} className="btn-live"><span className="pulse" />{t('topbar.liveTv')}</Link>
          <LanguageSwitcher />
          <AccountMenu />
        </div>
      </div>
    </div>
  );
}
