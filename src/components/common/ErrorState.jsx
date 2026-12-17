import { useI18n } from '../../i18n/I18nContext';

/** Error message (reader's language) with a retry button (uses the site's .empty-state box). */
export default function ErrorState({
  title,
  error,
  onRetry,
  compact = false,
  className = '',
}) {
  const { t } = useI18n();
  const message = error?.message || t('error.generic');
  return (
    <div className={`empty-state error-state${compact ? ' is-compact' : ''} ${className}`} role="alert">
      <i className={`bi ${error?.status === 0 ? 'bi-wifi-off' : 'bi-exclamation-triangle'} d-block mb-2`} aria-hidden="true" />
      <p className="error-title">{title || t('error.title')}</p>
      <p className="error-text">{message}</p>
      {onRetry && (
        <button type="button" className="btn btn-danger btn-sm px-3" onClick={() => onRetry()}>
          <i className="bi bi-arrow-clockwise me-1" aria-hidden="true" />
          {t('common.retry')}
        </button>
      )}
    </div>
  );
}
