import { useEffect, useRef, useState } from 'react';
import { Modal } from '../../lib/bootstrap';
import { useLocation, useNavigate } from 'react-router-dom';
import { switchLangPath } from '../../i18n/paths';
import { useI18n } from '../../i18n/I18nContext';
import { translate } from '../../i18n/translate';
import { asset } from '../../utils/urls';

/** Sample letter shown on each language card. */
const GLYPH = { bn: 'অ', en: 'A', hi: 'अ', ta: 'அ', te: 'అ' };

/**
 * First visit: "আপনার ভাষা বেছে নিন / Choose your language".
 * Shown once, until the reader picks a language (saved in localStorage
 * "mryg-lang"); after that the top-bar switcher changes it.
 */
export default function LanguagePicker() {
  const { chosen, languages, lang, setLang } = useI18n();
  const ref = useRef(null);
  const [open, setOpen] = useState(() => !chosen);
  const picked = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  // latest values for the Bootstrap event handler
  const latest = useRef();
  latest.current = { setLang, navigate, location, lang };

  useEffect(() => {
    const el = ref.current;
    if (!open || !el) return undefined;
    const modal = Modal.getOrCreateInstance(el, { backdrop: 'static', keyboard: false });
    // switch the language only once the window has fully closed
    const onHidden = () => {
      modal.dispose();
      setOpen(false);
      const { setLang: set, navigate: go, location: loc, lang: current } = latest.current;
      const code = picked.current || current;
      // same language → just remember it; another → open this page in that language
      if (code === current) set(code);
      else go(switchLangPath(loc, code), { replace: true });
    };
    el.addEventListener('hidden.bs.modal', onHidden, { once: true });
    let t;
    const show = () => { t = setTimeout(() => modal.show(), 100); };
    if (!document.getElementById('pageLoader')) show();
    else document.addEventListener('mryg:loaded', show, { once: true });
    return () => {
      clearTimeout(t);
      document.removeEventListener('mryg:loaded', show);
      el.removeEventListener('hidden.bs.modal', onHidden);
    };
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!open) return null;

  const pick = (code) => {
    picked.current = code;
    Modal.getInstance(ref.current)?.hide();
  };

  return (
    <div ref={ref} className="modal fade lang-modal" id="langModal" tabIndex={-1} aria-modal="true" role="dialog" aria-labelledby="langTitle">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content login-card">
          <img src={asset('images/brand/icon-192.png')} alt="" width="64" height="64" className="login-badge" />
          <h2 id="langTitle" className="login-title">
            <i className="bi bi-translate me-2" aria-hidden="true" />{translate(lang, 'lang.pickTitle')}
          </h2>
          <p className="lang-all" aria-hidden="true">
            {languages.filter((l) => l.code !== lang).map((l) => l.pick).join(' · ')}
          </p>
          <ul className="lang-grid">
            {languages.map((l) => (
              <li key={l.code}>
                <button type="button" className="lang-card" lang={l.code} onClick={() => pick(l.code)}>
                  <span className="lang-glyph" aria-hidden="true">{GLYPH[l.code] || l.name[0]}</span>
                  <span className="lang-name">{l.name}</span>
                  <small className="lang-en">{l.english}</small>
                </button>
              </li>
            ))}
          </ul>
          <p className="login-demo mb-0">{translate(lang, 'lang.pickSub')}</p>
        </div>
      </div>
    </div>
  );
}
