import { useLocalStorage } from '../../hooks/useLocalStorage';
import { useI18n } from '../../i18n/I18nContext';

const MIN = 14;
const MAX = 26;
const DEFAULT = 18;

/** A− / A / A+ for the article text (remembered). Sets --article-fs on .article-body. */
export function useArticleFontSize() {
  const [size, setSize] = useLocalStorage('mryg-article-fs', DEFAULT);
  const safe = Math.min(MAX, Math.max(MIN, Number(size) || DEFAULT));
  return {
    size: safe,
    dec: () => setSize(Math.max(MIN, safe - 2)),
    inc: () => setSize(Math.min(MAX, safe + 2)),
    reset: () => setSize(DEFAULT),
  };
}

export default function FontSizeControl({ control }) {
  const { dec, inc, reset, size } = control;
  const { t } = useI18n();
  return (
    <div className="d-flex align-items-center justify-content-end gap-2 mb-3">
      <span className="meta" id="fs-label">{t('article.fontLabel')}</span>
      <div className="font-tools" role="group" aria-labelledby="fs-label">
        <button type="button" onClick={dec} disabled={size <= MIN} aria-label={t('article.fontDec')}>A−</button>
        <button type="button" onClick={reset} aria-label={t('article.fontReset')}>A</button>
        <button type="button" onClick={inc} disabled={size >= MAX} aria-label={t('article.fontInc')}>A+</button>
      </div>
    </div>
  );
}
