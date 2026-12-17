import { toBn } from '../../utils/bn';
import { useI18n } from '../../i18n/I18nContext';

/** Page numbers to show: all when few, otherwise 1 … around current … last. */
function pagesToShow(page, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const set = new Set([1, total, page - 1, page, page + 1].filter((p) => p >= 1 && p <= total));
  const list = [...set].sort((a, b) => a - b);
  const out = [];
  list.forEach((p, i) => {
    if (i && p - list[i - 1] > 1) out.push('gap' + p);
    out.push(p);
  });
  return out;
}

/** Bootstrap pagination with numbers in the reader's language ("« আগের ১ ২ ৩ পরের »"). */
export default function Pagination({ page, totalPages, onChange }) {
  const { t } = useI18n();
  if (!totalPages || totalPages <= 1) return null;
  const go = (p) => (e) => {
    e.preventDefault();
    if (p >= 1 && p <= totalPages && p !== page) onChange(p);
  };
  return (
    <nav aria-label={t('common.pages')}>
      <ul className="pagination justify-content-center flex-wrap mt-4">
        <li className={`page-item${page === 1 ? ' disabled' : ''}`}>
          <a className="page-link" href="#" onClick={go(page - 1)}>{t('common.prev')}</a>
        </li>
        {pagesToShow(page, totalPages).map((p) =>
          typeof p === 'string' ? (
            <li key={p} className="page-item disabled"><span className="page-link">…</span></li>
          ) : (
            <li key={p} className={`page-item${p === page ? ' active' : ''}`}>
              <a className="page-link" href="#" onClick={go(p)} aria-current={p === page ? 'page' : undefined}>{toBn(p)}</a>
            </li>
          ),
        )}
        <li className={`page-item${page === totalPages ? ' disabled' : ''}`}>
          <a className="page-link" href="#" onClick={go(page + 1)}>{t('common.next')}</a>
        </li>
      </ul>
    </nav>
  );
}
