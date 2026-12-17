import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nContext';

/** Crimson slanted section title on the navy rule, with an optional "see more" link. */
export default function SectionHead({ id, title, icon, to, moreLabel, as: Tag = 'h2', children }) {
  const { t } = useI18n();
  return (
    <div className="sec-head">
      <Tag className="sec-title" id={id}>
        {icon && <i className={`bi ${icon}`} />}
        {title}
      </Tag>
      {children}
      {to && !children && (
        <Link to={to} className="sec-more">
          {moreLabel || t('common.more')} <i className="bi bi-arrow-right" />
        </Link>
      )}
    </div>
  );
}
