import { Link } from 'react-router-dom';
import { useCategories } from '../../hooks/queries';
import { catName, FAMILY, FOOTER_CATS_1, FOOTER_CATS_2, SOCIAL_LINKS } from '../../utils/constants';
import { asset, categoryUrl, pageUrl, homeUrl } from '../../utils/urls';
import Logo from '../common/Logo';
import { useI18n } from '../../i18n/I18nContext';

const ORG_LINKS = ['about', 'contact', 'advertise', 'careers', 'privacy', 'terms'];

export default function Footer() {
  const { data } = useCategories();
  const { t } = useI18n();
  const cats = data?.items;
  const year = new Date().getFullYear();

  const catLinks = (slugs) => slugs.map((s) => (
    <li key={s}><Link to={categoryUrl(s)}>{catName(s, cats)}</Link></li>
  ));

  return (
    <footer className="site-footer">
      <div className="container pt-5">
        <div className="row g-4">
          <div className="col-lg-4">
            <Link to={homeUrl()} className="site-logo" aria-label={t('site.homeLink')}>
              <Logo only="white" />
            </Link>
            <p className="mt-3">{t('site.about')}</p>
            <div className="footer-social" aria-label={t('footer.social')}>
              {SOCIAL_LINKS.map((s) => <a key={s.label} href={s.href} aria-label={s.label}><i className={`bi ${s.icon}`} /></a>)}
            </div>
          </div>
          <nav className="col-6 col-md-3 col-lg-2" aria-label={t('footer.categories')}>
            <h2 className="footer-title">{t('footer.categories')}</h2>
            <ul className="footer-links">{catLinks(FOOTER_CATS_1)}</ul>
          </nav>
          <nav className="col-6 col-md-3 col-lg-2" aria-label={t('footer.moreAria')}>
            <h2 className="footer-title">{t('footer.more')}</h2>
            <ul className="footer-links">{catLinks(FOOTER_CATS_2)}</ul>
          </nav>
          <nav className="col-6 col-md-3 col-lg-2" aria-label={t('footer.org')}>
            <h2 className="footer-title">{t('footer.org')}</h2>
            <ul className="footer-links">
              {ORG_LINKS.map((slug) => <li key={slug}><Link to={pageUrl(slug)}>{t(`pages.${slug}`)}</Link></li>)}
            </ul>
          </nav>
          <div className="col-6 col-md-3 col-lg-2">
            <h2 className="footer-title">{t('footer.app')}</h2>
            <div className="d-flex flex-column gap-2 align-items-start">
              <a href="#" className="app-badge"><i className="bi bi-google-play" /><div><small>GET IT ON</small><span>Google Play</span></div></a>
              <a href="#" className="app-badge"><i className="bi bi-apple" /><div><small>Download on the</small><span>App Store</span></div></a>
            </div>
          </div>
        </div>
      </div>
      {/* MRYG family of brands */}
      <div className="container">
        <nav className="footer-family" aria-label={t('footer.family')}>
          <h2 className="footer-title mb-0">{t('footer.family')}</h2>
          <ul>
            {FAMILY.map((b) => {
              const isDeer = b.footerLogo?.includes('deer');
              const icon = b.footerLogo ? (
                <img src={asset(b.footerLogo)} alt="" width={isDeer ? 17 : 22} height={isDeer ? 21 : 22} className={`family-logo${isDeer ? '' : ' family-logo-round'}`} loading="lazy" />
              ) : (
                <i className={`bi ${b.icon}`} aria-hidden="true" />
              );
              return (
                <li key={b.name}>
                  <a href={b.url || '#'} {...(b.url ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{icon}{b.name}</a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
      <div className="footer-bottom">
        <div className="container d-flex flex-column flex-md-row align-items-center justify-content-between gap-2">
          <span>{t('site.copyright', { year })}</span>
          <span className="d-flex gap-3">
            <Link to={pageUrl('privacy')}>{t('footer.privacy')}</Link>
            <Link to={pageUrl('terms')}>{t('footer.terms')}</Link>
            <a href="#">{t('footer.sitemap')}</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
