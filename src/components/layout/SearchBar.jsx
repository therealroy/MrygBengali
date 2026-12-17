import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import TrendingTags from './TrendingTags';
import { searchUrl } from '../../utils/urls';
import { useI18n } from '../../i18n/I18nContext';

/** Search form + popular topics, inside the sticky nav's drop-down panel. */
export default function SearchBar({ id = 'q', withTags = true, autoFocus = false }) {
  const [params] = useSearchParams();
  const [q, setQ] = useState(params.get('q') || '');
  const navigate = useNavigate();
  const { t } = useI18n();

  useEffect(() => { setQ(params.get('q') || ''); }, [params]);

  const submit = (e) => {
    e.preventDefault();
    const term = q.trim();
    if (term) navigate(searchUrl(term));
  };

  return (
    <div className="container py-3">
      <form className="d-flex gap-2" role="search" onSubmit={submit}>
        <label htmlFor={id} className="visually-hidden">{t('nav.search')}</label>
        <input
          className="form-control form-control-lg"
          id={id}
          type="search"
          name="q"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t('search.placeholder')}
          required
          autoFocus={autoFocus}
        />
        <button className="btn btn-danger px-3 px-sm-4 text-nowrap" type="submit">
          <i className="bi bi-search" /><span className="d-none d-sm-inline ms-1">{t('search.button')}</span>
        </button>
      </form>
      {withTags && <TrendingTags />}
    </div>
  );
}
