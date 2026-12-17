import FeatureCard from '../news/FeatureCard';
import NewsCard from '../news/NewsCard';
import ErrorState from '../common/ErrorState';
import { SkeletonCard, SkeletonFeature } from '../common/Skeletons';

const supportCol = (i) => `col-6 col-md-4 ${i === 2 ? 'd-none d-md-block' : ''}`;

/** Lead story + 3 supporting cards (two per row on phones, three from tablet up). */
export default function HeroSection({ query }) {
  if (query.isPending) {
    return (
      <>
        <SkeletonFeature />
        <div className="row g-3 mt-0">
          {[0, 1, 2].map((i) => <div key={i} className={supportCol(i)}><SkeletonCard /></div>)}
        </div>
      </>
    );
  }
  if (query.isError && !query.data) return <ErrorState error={query.error} onRetry={query.refetch} />;

  const [lead, ...rest] = query.data.featured || [];
  if (!lead) return null;
  return (
    <>
      <div id="heroLead"><FeatureCard news={lead} /></div>
      <div className="row g-3 mt-0" id="heroSupport">
        {rest.slice(0, 3).map((n, i) => (
          <div key={n.id} className={supportCol(i)}><NewsCard news={n} variant="small" /></div>
        ))}
      </div>
    </>
  );
}
