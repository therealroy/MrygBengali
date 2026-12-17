import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { GOOGLE_CLIENT_ID } from '../../config';
import { useAuth } from '../../context/AuthContext';
import { asset, pageUrl } from '../../utils/urls';
import { useI18n } from '../../i18n/I18nContext';

const GSI_SRC = 'https://accounts.google.com/gsi/client';

function loadGsi() {
  if (window.google?.accounts?.id) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${GSI_SRC}"]`);
    const s = existing || document.createElement('script');
    s.addEventListener('load', resolve, { once: true });
    s.addEventListener('error', reject, { once: true });
    if (!existing) {
      s.src = GSI_SRC;
      s.async = true;
      document.head.appendChild(s);
    }
  });
}

/**
 * Sign in with Google (Bootstrap modal #loginModal, same markup as the static site).
 * DEMO MODE (VITE_GOOGLE_CLIENT_ID empty): the button posts credential "demo".
 * LIVE: Google Identity Services renders its button; the ID token is posted to
 * POST /auth/google and the API verifies it.
 */
export default function LoginModal() {
  const { loginWithGoogle, loggingIn } = useAuth();
  const { t, lang } = useI18n();
  const slotRef = useRef(null);
  const loginRef = useRef(loginWithGoogle);
  loginRef.current = loginWithGoogle;

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID) return;
    let cancelled = false;
    loadGsi()
      .then(() => {
        if (cancelled || !slotRef.current) return;
        window.google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: (res) => loginRef.current(res.credential).catch(() => {}),
        });
        window.google.accounts.id.renderButton(slotRef.current, {
          theme: 'outline', size: 'large', shape: 'pill', text: 'continue_with', locale: lang, width: 300,
        });
      })
      .catch(() => { /* GIS blocked: the slot stays empty */ });
    return () => { cancelled = true; };
  }, [lang]);

  return (
    <div className="modal fade" id="loginModal" tabIndex={-1} aria-labelledby="loginTitle" aria-hidden="true">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content login-card">
          <button type="button" className="btn-close login-close" data-bs-dismiss="modal" aria-label={t('common.close')} />
          <img src={asset('images/brand/icon-192.png')} alt="" width="64" height="64" className="login-badge" loading="lazy" />
          <h2 id="loginTitle" className="login-title">{t('auth.title')}</h2>
          <p className="login-sub">{t('auth.sub')}</p>
          <div ref={slotRef} className="google-slot" />
          {!GOOGLE_CLIENT_ID && (
            <>
              <button
                type="button"
                className={`btn-google${loggingIn ? ' is-loading' : ''}`}
                disabled={loggingIn}
                onClick={() => loginWithGoogle('demo').catch(() => {})}
              >
                <svg className="g-logo" viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" /><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" /><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" /><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" /></svg>
                <span className="btn-google-text">{loggingIn ? t('auth.loggingIn') : t('auth.google')}</span>
              </button>
              <p className="login-demo"><i className="bi bi-info-circle me-1" />{t('auth.demoNote')}</p>
            </>
          )}
          <p className="login-terms">
            {t('auth.termsBefore')} <Link to={pageUrl('terms')} data-bs-dismiss="modal">{t('pages.terms')}</Link> {t('auth.termsAnd')}{' '}
            <Link to={pageUrl('privacy')} data-bs-dismiss="modal">{t('pages.privacy')}</Link>{lang === 'en' ? '' : ' '}{t('auth.termsAfter')}
          </p>
        </div>
      </div>
    </div>
  );
}
