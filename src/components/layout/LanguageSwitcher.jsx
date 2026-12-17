import { Link, useLocation } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nContext';
import { switchLangPath } from '../../i18n/paths';

/**
 * Top-bar language menu (Bootstrap dropdown): বাংলা · English · हिंदी · தமிழ் · తెలుగు
 * Each entry is a real link to the same page in that language (/news/x ↔ /en/news/x),
 * so crawlers can follow them too.
 */
export default function LanguageSwitcher() {
  const { lang, language, languages, t } = useI18n();
  const location = useLocation();
  return (
    <div className="dropdown lang-switch">
      <button
        type="button"
        className="btn-lang dropdown-toggle"
        data-bs-toggle="dropdown"
        aria-expanded="false"
        aria-label={`${t('lang.switch')}: ${language.name}`}
        title={t('lang.switch')}
      >
        <i className="bi bi-translate" aria-hidden="true" />
        <span className="d-none d-md-inline ms-1">{language.name}</span>
      </button>
      <ul className="dropdown-menu dropdown-menu-end lang-menu">
        <li><h6 className="dropdown-header">{t('lang.switch')}</h6></li>
        {languages.map((l) => (
          <li key={l.code}>
            <Link
              to={switchLangPath(location, l.code)}
              className={`dropdown-item d-flex align-items-center justify-content-between gap-3${l.code === lang ? ' active' : ''}`}
              lang={l.code}
              hrefLang={l.code}
              aria-current={l.code === lang ? 'true' : undefined}
            >
              <span>{l.name}</span>
              <small className="text-secondary">{l.english}</small>
              {l.code === lang && <i className="bi bi-check2" aria-hidden="true" />}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
