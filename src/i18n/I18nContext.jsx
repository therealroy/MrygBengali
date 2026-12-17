import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import {
  DEFAULT_LANG, LANG_KEY, LANGUAGES, getLang, getLanguage, hasChosenLang, isSupported, setCurrentLang,
} from './languages';
import { formatters } from './format';
import { dictionaries, loadLocale, translate } from './translate';

const I18nContext = createContext(null);

const loadedFonts = new Set();
function loadFonts(lang) {
  const { fonts } = getLanguage(lang);
  if (!fonts || loadedFonts.has(lang)) return;
  loadedFonts.add(lang);
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = `https://fonts.googleapis.com/css2?${fonts}&display=swap`;
  link.dataset.lang = lang;
  document.head.appendChild(link);
}

function applyToDocument(lang) {
  const root = document.documentElement;
  root.lang = lang;
  root.dataset.lang = lang;
  loadFonts(lang);
}

export function I18nProvider({ children }) {
  const queryClient = useQueryClient();
  const [lang, setLangState] = useState(() => getLang());
  const [chosen, setChosen] = useState(() => hasChosenLang());

  useEffect(() => { applyToDocument(lang); }, [lang]);

  const latestRequest = useRef(null);
  const setLang = useCallback((code) => {
    const next = isSupported(code) ? code : DEFAULT_LANG;
    latestRequest.current = next;
    try { localStorage.setItem(LANG_KEY, next); } catch { /* storage blocked */ }
    const apply = () => {
      if (latestRequest.current !== next) return; // a later switch won
      const prev = getLang();
      setCurrentLang(next);
      setChosen(true);
      setLangState(next);
      // Query keys end with the language, so the new language fetches fresh data;
      // drop the old language's cache to keep memory small.
      if (prev !== next) queryClient.removeQueries({ predicate: (q) => q.queryKey.at(-1) === prev });
    };
    // switch once the language's strings have arrived (offline: Bengali fallback)
    loadLocale(next).then(apply, apply);
  }, [queryClient]);

  const value = useMemo(() => {
    const f = formatters(lang);
    const t = (key, vars) => translate(lang, key, vars);
    return {
      lang,
      language: getLanguage(lang),
      languages: LANGUAGES,
      chosen,
      setLang,
      t,
      f,
      /** Localised category name, from the dictionary (API `name` wins when present). */
      catName: (slugOrCat) => {
        const slug = typeof slugOrCat === 'string' ? slugOrCat : slugOrCat?.slug;
        const fromApi = typeof slugOrCat === 'object' ? slugOrCat?.name : null;
        return fromApi || dictionaries[lang]?.cat?.[slug] || dictionaries.bn.cat[slug] || slugOrCat?.nameBn || slug || '';
      },
    };
  }, [lang, chosen, setLang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside <I18nProvider>');
  return ctx;
}

export const useT = () => useI18n().t;
