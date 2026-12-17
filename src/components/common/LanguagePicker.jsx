import { useEffect, useRef, useState } from 'react';
import { Modal } from '../../lib/bootstrap';
import { useLocation, useNavigate } from 'react-router-dom';
import { switchLangPath } from '../../i18n/paths';
import { useI18n } from '../../i18n/I18nContext';
import { translate } from '../../i18n/translate';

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

  const title = translate(lang, 'lang.pickTitle');
  const english = languages.find((l) => l.code === 'en')?.pick;

  return (
    <div ref={ref} className="modal fade lang-modal" id="langModal" tabIndex={-1} aria-modal="true" role="dialog" aria-labelledby="langTitle" aria-describedby="langSub">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content lang-sheet">
          <header className="lang-head">
            <span className="lang-head-icon" aria-hidden="true"><i className="bi bi-translate" /></span>
            <div>
              <h2 id="langTitle" className="lang-title">{title}</h2>
              {english && english !== title && <p className="lang-title-en" lang="en">{english}</p>}
            </div>
          </header>
          <ul className="lang-list">
            {languages.map((l) => (
              <li key={l.code}>
                <button type="button" className={`lang-row${l.code === lang ? ' is-current' : ''}`} lang={l.code} onClick={() => pick(l.code)}>
                  <span className="lang-glyph" aria-hidden="true">{GLYPH[l.code] || l.name[0]}</span>
                  <span className="lang-text">
                    <span className="lang-name">{l.name}</span>
                    <small className="lang-en" lang="en">{l.english}</small>
                  </span>
                  <i className={`bi ${l.code === lang ? 'bi-check-circle-fill' : 'bi-chevron-right'} lang-mark`} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
          <p id="langSub" className="lang-note">{translate(lang, 'lang.pickSub')}</p>
        </div>
      </div>
    </div>
  );
}
