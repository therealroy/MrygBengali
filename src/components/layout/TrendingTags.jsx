import { Link } from 'react-router-dom';
import { useTrendingTags } from '../../hooks/queries';
import { searchUrl } from '../../utils/urls';
import { useI18n } from '../../i18n/I18nContext';

/** "জনপ্রিয়:" (popular) topic chips (GET /trending-tags). */
export default function TrendingTags() {
  const { data } = useTrendingTags();
  const { t } = useI18n();
  const tags = data?.items || [];
  if (!tags.length) return null;
  return (
    <div className="search-chips" aria-label={t('search.popularAria')}>
      <span className="label"><i className="bi bi-fire" />{t('search.popular')}</span>
      {tags.map((tag) => <Link key={tag.id} to={searchUrl(tag.query)}>{tag.label}</Link>)}
    </div>
  );
}
