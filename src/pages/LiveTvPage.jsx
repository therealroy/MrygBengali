import Seo from '../components/common/Seo';
import LiveTvBlock from '../components/home/LiveTvBlock';
import LatestNews from '../components/home/LatestNews';
import VideoSection from '../components/home/VideoSection';
import CategoryBlock from '../components/news/CategoryBlock';
import { TrendingTabs, TrendingWidget } from '../components/sidebar/Sidebar';
import { useBodyPage } from '../hooks/usePageSetup';
import { tNow } from '../i18n/translate';
import { catName } from '../utils/constants';

/** /live-tv — the live band with the full schedule, then latest news and videos. */
export default function LiveTvPage() {
  useBodyPage('live');
  return (
    <main id="main" className="live-page">
      <Seo
        title={tNow('live.title')}
        description={tNow('live.seo')}
      />
      <LiveTvBlock variant="page" />
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-8">
            <CategoryBlock slug="rajya" title={catName('rajya')} layout="feature-grid" />
          </div>
          <div className="col-lg-4">
            <LatestNews limit={10} />
            <div className="mt-4"><TrendingTabs /></div>
            <TrendingWidget />
          </div>
        </div>
      </div>
      <VideoSection />
    </main>
  );
}
