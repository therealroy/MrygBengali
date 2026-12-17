import { bnNumber, toBn } from '../../utils/bn';
import { useI18n } from '../../i18n/I18nContext';

/** Market snapshot above Business (from /homepage → market). */
export default function MarketStrip({ items = [] }) {
  const { t } = useI18n();
  if (!items.length) return null;
  return (
    <div className="market" id="market" aria-label={t('news.market')}>
      {items.map((m) => {
        const up = m.change >= 0;
        return (
          <div key={m.name} className="mk">
            <span>{m.name}</span>
            <b>{(m.prefix || '') + bnNumber(m.value)}</b>
            <span className={up ? 'up' : 'down'}>{up ? '▲' : '▼'} {toBn(Math.abs(m.change).toFixed(2))}%</span>
          </div>
        );
      })}
    </div>
  );
}
