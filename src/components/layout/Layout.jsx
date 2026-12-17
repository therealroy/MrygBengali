import { Fragment, Suspense, useEffect, useLayoutEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Modal } from '../../lib/bootstrap';
import TopBar from './TopBar';
import Header from './Header';
import Navbar from './Navbar';
import BreakingTicker from './BreakingTicker';
import Footer from './Footer';
import LoginModal from '../common/LoginModal';
import PreferencesModal from '../common/PreferencesModal';
import LanguagePicker from '../common/LanguagePicker';
import { PageSkeleton } from '../common/Skeletons';
import { useScrollEffects } from '../../hooks/useScrollEffects';
import { useI18n } from '../../i18n/I18nContext';

/** Scroll to the top on a new page (not when only ?page= or #hash changes). */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    // a modal left open by a link inside it must not keep the page locked
    document.querySelectorAll('.modal.show').forEach((el) => Modal.getInstance(el)?.hide());
  }, [pathname]);
  return null;
}

function BackToTop() {
  const { t } = useI18n();
  return (
    <button type="button" id="backToTop" aria-label={t('common.backToTop')} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
      <i className="bi bi-arrow-up" />
    </button>
  );
}

/**
 * Header, nav, ticker and footer shared by every page (each page renders its own <main>).
 * The route gives the language (/en/… → `lang="en"`); the provider follows the
 * URL before anything inside renders, so the API is always asked in the right
 * language. Everything inside is keyed by the language: switching remounts the
 * page once, so every label, date and number re-renders in the new language.
 */
export default function Layout({ lang: routeLang }) {
  useScrollEffects();
  const { lang, setLang, t } = useI18n();
  useLayoutEffect(() => {
    if (routeLang && routeLang !== lang) setLang(routeLang);
  }, [routeLang, lang, setLang]);
  if (routeLang && routeLang !== lang) return null; // one frame while the language follows the URL
  return (
    <>
      <LanguagePicker />
      <Fragment key={lang}>
      <ScrollToTop />
      <a href="#main" className="visually-hidden-focusable skip-link">{t('site.skip')}</a>
      <TopBar />
      <Header />
      <Navbar />
      <BreakingTicker />
      <Suspense fallback={<PageSkeleton />}>
        <Outlet />
      </Suspense>
      <Footer />
      <LoginModal />
      <PreferencesModal />
      <BackToTop />
      </Fragment>
    </>
  );
}
