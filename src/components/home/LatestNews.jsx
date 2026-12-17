import { Link } from 'react-router-dom';
import { useLatest } from '../../hooks/queries';
import { useNow } from '../../hooks/useNow';
import { bnClock } from '../../utils/bn';
import { articleUrl } from '../../utils/urls';
import TimeAgo from '../common/TimeAgo';
import Async from '../common/Async';
import { SkeletonList } from '../common/Skeletons';
import { useI18n } from '../../i18n/I18nContext';

const FRESH_MS = 15 * 60000;

/** Latest (সর্বশেষ) timeline (GET /news/latest, refreshed every 60 s, "নতুন" badge for < 15 min). */
export default function LatestNews({ limit = 16 }) {
  const query = useLatest(limit);
  const { t } = useI18n();
  const now = useNow();

  return (
    <div className="latest-box">
      <div className="latest-head">
        <h2><span className="pulse pulse-red" />{t('news.latest')}</h2>
        <small id="latestUpdated" aria-live="polite">
          {query.dataUpdatedAt ? t('news.updated', { time: bnClock(new Date(query.dataUpdatedAt)) }) : ''}
        </small>
      </div>
      <Async query={query} skeleton={<div className="px-3"><SkeletonList count={8} /></div>} compact>
        {(data) => (
          <ol className="timeline" id="latestList">
            {data.items.map((n) => (
              <li key={n.id}>
                <div className="tl-meta">
                  <TimeAgo date={n.publishedAt} />
                  {now - new Date(n.publishedAt).getTime() < FRESH_MS && <span className="new-badge">{t('news.new')}</span>}
                </div>
                <Link to={articleUrl(n)}>{n.title}</Link>
              </li>
            ))}
          </ol>
        )}
      </Async>
    </div>
  );
}
