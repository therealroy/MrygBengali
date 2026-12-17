import NewsCard from './NewsCard';
import NumItem from './NumItem';
import SectionHead from '../common/SectionHead';
import Async from '../common/Async';
import { SkeletonCard, SkeletonRow } from '../common/Skeletons';
import { useNewsList } from '../../hooks/queries';
import { categoryUrl } from '../../utils/urls';
import { tNow } from '../../i18n/translate';

/**
 * The five homepage compositions from the static site (LAYOUTS in main.js),
 * so the homepage never feels repetitive.
 */
const LAYOUTS = {
  // 1 feature card + 2×2 small cards
  'feature-grid': ([a, ...r]) => (
    <>
      <div className="col-md-7"><NewsCard news={a} variant="large" excerpt /></div>
      <div className="col-md-5"><div className="row g-3">
        {r.slice(0, 4).map((n) => (
          <div key={n.id} className="col-6"><NewsCard news={n} variant="small" ratio="4x3" tag={false} /></div>
        ))}
      </div></div>
    </>
  ),

  // 2 cards + a numbered "more news" list
  'cards-list': ([a, b, ...r]) => (
    <>
      <div className="col-sm-6 col-lg-4"><NewsCard news={a} variant="medium" excerpt /></div>
      <div className="col-sm-6 col-lg-4"><NewsCard news={b} variant="medium" excerpt /></div>
      <div className="col-lg-4"><div className="list-box"><h3>{tNow('news.moreNews')}</h3>
        {r.slice(0, 3).map((n, i) => <NumItem key={n.id} news={n} index={i} />)}
      </div></div>
    </>
  ),

  // big photo + two stacked photos, then two compact rows
  mosaic: ([a, b, c, ...r]) => (
    <>
      <div className="col-md-7"><NewsCard news={a} variant="overlay" size="lg" className="mosaic-main" /></div>
      <div className="col-md-5 d-flex flex-column gap-3">
        <NewsCard news={b} variant="overlay" size="md" className="mosaic-side" />
        <NewsCard news={c} variant="overlay" size="md" className="mosaic-side" />
      </div>
      {r.slice(0, 2).map((n) => (
        <div key={n.id} className="col-md-6"><NewsCard news={n} variant="horizontal" boxed tag /></div>
      ))}
    </>
  ),

  // portrait poster cards (entertainment)
  poster: (items) =>
    items.slice(0, 5).map((n, i) => (
      <div key={n.id} className={`col-6 col-md-4 col-lg ${i === 4 ? 'd-md-none d-lg-block' : ''}`}>
        <NewsCard news={n} variant="small" ratio="3x4" className="poster" />
      </div>
    )),

  // 1 large row card + compact list, inside one panel
  split: ([a, ...r]) => (
    <div className="col-12"><div className="list-box split-list py-2">
      <NewsCard news={a} variant="horizontal" lg />
      {r.slice(0, 3).map((n) => <NewsCard key={n.id} news={n} variant="horizontal" />)}
    </div></div>
  ),
};

const COUNT = { 'feature-grid': 5, 'cards-list': 5, mosaic: 5, poster: 5, split: 4 };

function LayoutSkeleton({ layout }) {
  if (layout === 'split') {
    return <div className="col-12"><div className="list-box split-list py-2"><SkeletonRow lg /><SkeletonRow /><SkeletonRow /></div></div>;
  }
  const cols = layout === 'poster'
    ? ['col-6 col-md-4 col-lg', 'col-6 col-md-4 col-lg', 'col-6 col-md-4 col-lg', 'd-none d-md-block col-md-4 col-lg']
    : ['col-md-7', 'col-md-5'];
  return cols.map((c, i) => <div key={i} className={c}><SkeletonCard ratio={layout === 'poster' ? '3x4' : '16x9'} excerpt={i === 0} /></div>);
}

/**
 * Reusable category section: heading + one of the layouts.
 * Pass `items` (e.g. from /homepage) or let it fetch /news?category=slug itself.
 */
export default function CategoryBlock({
  slug, title, icon, layout = 'feature-grid', items, loading = false, className = 'mb-5', headingId, more = true, children,
}) {
  const query = useNewsList({ category: slug, page: 1, limit: COUNT[layout] }, { enabled: !items && !loading });
  const rowClass = layout === 'split' ? 'row' : 'row g-3';
  const id = headingId || `sec-${slug}`;

  const body = loading ? (
    <LayoutSkeleton layout={layout} />
  ) : items ? (
    items.length ? LAYOUTS[layout](items) : null
  ) : (
    <Async query={query} skeleton={<LayoutSkeleton layout={layout} />} compact>
      {(data) => (data.items.length ? LAYOUTS[layout](data.items) : null)}
    </Async>
  );

  return (
    <section className={className} aria-labelledby={id}>
      <SectionHead id={id} title={title} icon={icon} to={more ? categoryUrl(slug) : undefined} />
      {children}
      <div className={rowClass}>{body}</div>
    </section>
  );
}

export { LayoutSkeleton };
