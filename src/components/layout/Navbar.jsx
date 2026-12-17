import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Collapse, Offcanvas } from '../../lib/bootstrap';
import { useCategories } from '../../hooks/queries';
import { asset, categoryUrl, homeUrl } from '../../utils/urls';
import Logo from '../common/Logo';
import SearchBar from './SearchBar';
import { useI18n } from '../../i18n/I18nContext';

const linkClass = (base) => ({ isActive }) => `${base}${isActive ? ' active' : ''}`;

/**
 * Sticky navy navigation, built from GET /categories:
 *   showInNav && !inMoreMenu → main links, inMoreMenu → "আরও" (more) dropdown.
 * Desktop: inline menu. Phones: swipeable quick links + offcanvas full menu.
 */
export default function Navbar() {
  const { data } = useCategories();
  const { t, catName } = useI18n();
  const location = useLocation();
  const menuRef = useRef(null);
  const searchRef = useRef(null);
  const quickRef = useRef(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const cats = [...(data?.items || [])].sort((a, b) => a.order - b.order);
  const main = cats.filter((c) => c.showInNav && !c.inMoreMenu);
  const more = cats.filter((c) => c.showInNav && c.inMoreMenu);

  // Offcanvas: lift the nav above the top bar while open; close after choosing a link
  useEffect(() => {
    const el = menuRef.current;
    const onShow = () => document.body.classList.add('menu-open');
    const onHidden = () => document.body.classList.remove('menu-open');
    const onClick = (e) => {
      const link = e.target.closest('a.nav-link:not(.dropdown-toggle), a.dropdown-item');
      if (link && el.classList.contains('show')) Offcanvas.getInstance(el)?.hide();
    };
    el.addEventListener('show.bs.offcanvas', onShow);
    el.addEventListener('hidden.bs.offcanvas', onHidden);
    el.addEventListener('click', onClick);
    return () => {
      el.removeEventListener('show.bs.offcanvas', onShow);
      el.removeEventListener('hidden.bs.offcanvas', onHidden);
      el.removeEventListener('click', onClick);
    };
  }, []);

  // Search panel: icon swap + focus the input when it opens
  useEffect(() => {
    const el = searchRef.current;
    const onShow = () => setSearchOpen(true);
    const onHide = () => setSearchOpen(false);
    const onShown = () => el.querySelector('input')?.focus();
    el.addEventListener('show.bs.collapse', onShow);
    el.addEventListener('hide.bs.collapse', onHide);
    el.addEventListener('shown.bs.collapse', onShown);
    return () => {
      el.removeEventListener('show.bs.collapse', onShow);
      el.removeEventListener('hide.bs.collapse', onHide);
      el.removeEventListener('shown.bs.collapse', onShown);
    };
  }, []);

  // On every page change: close search + menu, centre the active quick link
  useEffect(() => {
    if (searchRef.current?.classList.contains('show')) Collapse.getOrCreateInstance(searchRef.current, { toggle: false }).hide();
    if (menuRef.current?.classList.contains('show')) Offcanvas.getInstance(menuRef.current)?.hide();
    const strip = quickRef.current;
    const current = strip?.querySelector('a.active');
    if (strip && current) strip.scrollLeft = current.offsetLeft - strip.clientWidth / 2 + current.offsetWidth / 2;
  }, [location.pathname, location.search]);

  return (
    <nav className="main-nav" id="mainNav" aria-label={t('nav.main')}>
      <div className="container">
        <div className="navbar navbar-expand-lg">
          <button className="navbar-toggler" type="button" data-bs-toggle="offcanvas" data-bs-target="#mainMenu" aria-controls="mainMenu" aria-label={t('nav.open')}>
            <i className="bi bi-list" />
          </button>
          <Link className="nav-badge" to={homeUrl()} aria-label={t('site.homeLink')}>
            <img src={asset('images/brand/icon-64.png')} alt={t('site.name')} width="64" height="64" loading="eager" />
          </Link>
          {/* Desktop: crimson slanted home block (signature shape) */}
          <NavLink end className={linkClass('nav-home d-none d-lg-flex')} to={homeUrl()}><i className="bi bi-house-door-fill" />{t('nav.home')}</NavLink>
          {/* Mobile: swipeable quick links (full menu lives in the offcanvas) */}
          <div className="nav-quick d-lg-none" ref={quickRef}>
            {main.map((c) => (
              <NavLink key={c.slug} to={categoryUrl(c.slug)} className={({ isActive }) => (isActive ? 'active' : undefined)}>{catName(c)}</NavLink>
            ))}
          </div>

          <div className="offcanvas offcanvas-start" tabIndex={-1} id="mainMenu" aria-labelledby="mainMenuLabel" ref={menuRef}>
            <div className="offcanvas-header">
              <Link to={homeUrl()} className="site-logo" id="mainMenuLabel" aria-label={t('site.homeLink')}>
                <Logo />
              </Link>
              <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label={t('nav.close')} />
            </div>
            <div className="offcanvas-body">
              <ul className="navbar-nav flex-grow-1">
                <li className="nav-item d-lg-none">
                  <NavLink end className={linkClass('nav-link')} to={homeUrl()}><i className="bi bi-house-door-fill me-1" />{t('nav.home')}</NavLink>
                </li>
                {main.map((c) => (
                  <li key={c.slug} className="nav-item">
                    <NavLink className={linkClass('nav-link')} to={categoryUrl(c.slug)}>{catName(c)}</NavLink>
                  </li>
                ))}
                {more.length > 0 && (
                  <li className="nav-item dropdown">
                    <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false" onClick={(e) => e.preventDefault()}>{t('nav.more')}</a>
                    <ul className="dropdown-menu dropdown-menu-end">
                      {more.map((c) => (
                        <li key={c.slug}><Link className="dropdown-item" to={categoryUrl(c.slug)}>{catName(c)}</Link></li>
                      ))}
                    </ul>
                  </li>
                )}
              </ul>
            </div>
          </div>

          <button className="nav-search" type="button" data-bs-toggle="collapse" data-bs-target="#searchBar" aria-expanded={searchOpen} aria-controls="searchBar" aria-label={t('nav.search')}>
            <i className={`bi ${searchOpen ? 'bi-x-lg' : 'bi-search'}`} />
          </button>
        </div>
      </div>

      {/* Search panel drops down from the sticky bar */}
      <div className="collapse search-panel" id="searchBar" ref={searchRef}>
        <SearchBar />
      </div>
      <span className="read-progress" aria-hidden="true" />
    </nav>
  );
}
