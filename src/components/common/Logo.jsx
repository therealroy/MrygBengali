import { useI18n } from '../../i18n/I18nContext';
import { asset } from '../../utils/urls';

/**
 * The MRYG wordmark in the reader's language ("MRYG বাংলা", "MRYG English",
 * "MRYG हिंदी", …). Renders the red logo for light surfaces and the white one
 * for dark surfaces; CSS (.logo-light / .logo-dark) shows the right one.
 * `only="white"` renders just one image (e.g. the always-dark footer).
 */
export default function Logo({ className = 'logo-img', only, eager = false }) {
  const { language, t } = useI18n();
  const name = t('site.name');
  const common = { width: 640, height: 232, loading: eager ? 'eager' : 'lazy' };
  if (only) {
    return <img src={asset(language.logo[only])} className={className} alt={name} {...common} />;
  }
  return (
    <>
      <img src={asset(language.logo.red)} className={`${className} logo-light`} alt={name} {...common} />
      <img src={asset(language.logo.white)} className={`${className} logo-dark`} alt="" aria-hidden="true" {...common} />
    </>
  );
}
