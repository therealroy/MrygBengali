import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { MAIN_CATS, catIcon, catName } from '../../utils/constants';
import { categoryUrl, homeUrl } from '../../utils/urls';
import { useI18n } from '../../i18n/I18nContext';

/**
 * The category page banner: breadcrumb, icon tile, title + description, facts,
 * and the section tabs underneath (scroll sideways on phones).
 */
export default function CategoryBanner({ title, crumb, description, icon = 'bi-grid-fill', stats = [], activeSlug, categories, tabs = true }) {
  const trackRef = useRef(null);
  const { t } = useI18n();

  // Phones: bring the current tab into view inside the strip (without moving the page)
  useEffect(() => {
    const track = trackRef.current;
    const on = track?.querySelector('.active');
    if (track && on) track.scrollLeft = on.offsetLeft - (track.clientWidth - on.offsetWidth) / 2;
  }, [activeSlug]);

  return (
    <section className="cat-banner">
      <div className="container">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><Link to={homeUrl()}><i className="bi bi-house-door-fill" /> {t('common.home')}</Link></li>
            <li className="breadcrumb-item active" aria-current="page" id="catCrumb">{crumb || title}</li>
          </ol>
        </nav>
        <div className="cat-head">
          <span className="cat-icon" id="catIcon" aria-hidden="true"><i className={`bi ${icon}`} /></span>
          <div className="cat-head-text">
            <h1 id="catTitle">{title}</h1>
            {description && <p id="catDesc">{description}</p>}
          </div>
          {stats.length > 0 && (
            <ul className="cat-stats" id="catStats">
              {stats.map((s) => <li key={s.icon}><i className={`bi ${s.icon}`} /><span>{s.content}</span></li>)}
            </ul>
          )}
        </div>
      </div>
      {tabs && (
        <nav className="cat-tabs" aria-label={t('category.tabs')}>
          <div className="container">
            <div className="cat-tabs-track" id="catChips" ref={trackRef}>
              {MAIN_CATS.map((c) => (
                <Link key={c} to={categoryUrl(c)} className={c === activeSlug ? 'active' : undefined} aria-current={c === activeSlug ? 'page' : undefined}>
                  <i className={`bi ${catIcon(c, categories)}`} aria-hidden="true" />{catName(c, categories)}
                </Link>
              ))}
            </div>
          </div>
        </nav>
      )}
    </section>
  );
}
