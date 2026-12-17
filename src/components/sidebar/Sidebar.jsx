import { useState } from 'react';
import { useMostRead, useLatest } from '../../hooks/queries';
import Async from '../common/Async';
import AdSlot from '../common/AdSlot';
import SectionHead from '../common/SectionHead';
import { SkeletonList, SkeletonRow } from '../common/Skeletons';
import NumItem from '../news/NumItem';
import NewsCard from '../news/NewsCard';
import NewsletterBox from './NewsletterBox';
import { AD_POSITIONS } from '../../utils/constants';
import { useI18n } from '../../i18n/I18nContext';

/** Trending: top 5 by views. */
export function TrendingWidget() {
  const query = useMostRead(10);
  const { t } = useI18n();
  return (
    <div className="widget">
      <SectionHead title={t('news.trending')} icon="bi-graph-up-arrow" />
      <div id="trendingList">
        <Async query={query} skeleton={<SkeletonList count={5} numbered />} compact>
          {(data) => data.items.slice(0, 5).map((n, i) => <NumItem key={n.id} news={n} index={i} />)}
        </Async>
      </div>
    </div>
  );
}

const rows = (count) => Array.from({ length: count }, (_, i) => <SkeletonRow key={i} />);

/** Most read / latest tabs (same markup and classes as the Bootstrap tabs). */
export function TrendingTabs() {
  const [tab, setTab] = useState('most');
  const { t } = useI18n();
  const most = useMostRead(10);
  const latest = useLatest(16);

  const tabBtn = (key, label, id, target) => (
    <li className="nav-item" role="presentation">
      <button
        className={`nav-link${tab === key ? ' active' : ''}`}
        id={id}
        type="button"
        role="tab"
        aria-controls={target}
        aria-selected={tab === key}
        onClick={() => setTab(key)}
      >
        {label}
      </button>
    </li>
  );

  return (
    <div className="widget px-0 pb-1 pt-0">
      <ul className="nav nav-tabs nav-fill side-tabs" role="tablist">
        {tabBtn('most', t('news.mostRead'), 'tab-most', 'tabMostRead')}
        {tabBtn('latest', t('news.latest'), 'tab-latest', 'tabLatest')}
      </ul>
      <div className="tab-content px-3">
        <div className={`tab-pane fade side-list${tab === 'most' ? ' show active' : ''}`} id="tabMostRead" role="tabpanel" aria-labelledby="tab-most" tabIndex={0}>
          <Async query={most} skeleton={rows(5)} compact>
            {(data) => data.items.slice(5, 10).map((n) => <NewsCard key={n.id} news={n} variant="horizontal" />)}
          </Async>
        </div>
        <div className={`tab-pane fade side-list${tab === 'latest' ? ' show active' : ''}`} id="tabLatest" role="tabpanel" aria-labelledby="tab-latest" tabIndex={0}>
          <Async query={latest} skeleton={rows(5)} compact>
            {(data) => data.items.slice(0, 5).map((n) => <NewsCard key={n.id} news={n} variant="horizontal" />)}
          </Async>
        </div>
      </div>
    </div>
  );
}

/** Sticky sidebar used on the home, article, video, gallery and static pages. */
export default function Sidebar() {
  const { t } = useI18n();
  return (
    <aside className="col-lg-4" aria-label={t('common.sidebar')}>
      <div className="sidebar-sticky">
        <TrendingWidget />
        <AdSlot position={AD_POSITIONS.SIDEBAR} className="widget p-2" />
        <TrendingTabs />
        <NewsletterBox />
      </div>
    </aside>
  );
}
