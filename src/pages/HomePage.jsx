import Seo from '../components/common/Seo';
import AdSlot from '../components/common/AdSlot';
import HeroSection from '../components/home/HeroSection';
import LatestNews from '../components/home/LatestNews';
import LiveTvBlock from '../components/home/LiveTvBlock';
import VideoSection from '../components/home/VideoSection';
import PhotoGallerySection from '../components/home/PhotoGallerySection';
import WebStories from '../components/home/WebStories';
import MarketStrip from '../components/home/MarketStrip';
import CategoryBlock from '../components/news/CategoryBlock';
import Sidebar from '../components/sidebar/Sidebar';
import { useHomepage } from '../hooks/queries';
import { useBodyPage } from '../hooks/usePageSetup';
import { AD_POSITIONS } from '../utils/constants';
import { SITE_URL } from '../config';
import { catName } from '../utils/constants';
import { homeUrl } from '../utils/urls';
import { tNow } from '../i18n/translate';
import { getLang, getLanguage } from '../i18n/languages';

/**
 * Homepage. Layout is identical to the static index.html; content comes from
 * GET /homepage (hero + category sections + market) plus the per-widget endpoints.
 * While /homepage loads, each CategoryBlock shows its own skeleton.
 */
export default function HomePage() {
  useBodyPage('home');
  const home = useHomepage();
  const section = (slug) => home.data?.sections?.find((s) => s.category.slug === slug)?.items;

  // While /homepage loads the blocks show skeletons; if it fails, each block
  // falls back to fetching /news?category= itself.
  const block = (slug) => ({
    loading: home.isPending,
    items: home.isError && !home.data ? undefined : section(slug) ?? [],
  });

  return (
    <main id="main">
      <Seo
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'NewsMediaOrganization',
          name: tNow('site.name'),
          inLanguage: getLanguage(getLang()).locale,
          url: `${SITE_URL}${homeUrl() === '/' ? '' : homeUrl()}`,
          logo: `${SITE_URL}/images/brand/icon-512.png`,
        }}
      />
      <h1 className="visually-hidden">{tNow('site.h1')}</h1>

      {/* 1. Lead story + supporting stories | latest timeline */}
      <section className="container pt-4" aria-label={tNow('news.topStories')}>
        <div className="row g-3 g-lg-4">
          <div className="col-lg-8"><HeroSection query={home} /></div>
          <div className="col-lg-4"><LatestNews /></div>
        </div>
      </section>

      {/* Phone/tablet-only ad right after the top stories (desktop shows ads in the sidebar) */}
      <AdSlot position={AD_POSITIONS.HOME_TOP_MOBILE} className="container mt-4 d-lg-none" />

      {/* 2. Live TV band */}
      <LiveTvBlock />

      {/* 3. Main column + sticky sidebar */}
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-8">
            <CategoryBlock slug="rajya" title={catName('rajya')} layout="feature-grid" {...block('rajya')} />
            <CategoryBlock slug="desh" title={catName('desh')} layout="cards-list" {...block('desh')} />
            <AdSlot position={AD_POSITIONS.HOME_INFEED} className="mb-5" />
            <CategoryBlock slug="khela" title={catName('khela')} icon="bi-trophy" layout="mosaic" {...block('khela')} className="" />
          </div>
          <Sidebar />
        </div>
      </div>

      {/* 4. Video section (dark) */}
      <VideoSection />

      {/* 5. Entertainment — poster row */}
      <CategoryBlock slug="binodon" title={catName('binodon')} icon="bi-film" layout="poster" {...block('binodon')} className="container mb-5" />

      {/* 6. Photo gallery — bento grid */}
      <PhotoGallerySection />

      {/* 7. Business | Technology side by side */}
      <div className="container mb-5">
        <div className="row g-4">
          <CategoryBlock slug="byabsa" title={catName('byabsa')} icon="bi-currency-rupee" layout="split" {...block('byabsa')} className="col-lg-6">
            <MarketStrip items={home.data?.market} />
          </CategoryBlock>
          <CategoryBlock slug="projukti" title={catName('projukti')} icon="bi-cpu" layout="split" {...block('projukti')} className="col-lg-6" />
        </div>
      </div>

      {/* 8. Web stories */}
      <WebStories />
    </main>
  );
}
