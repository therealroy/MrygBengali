import { useI18n } from '../../i18n/I18nContext';
import { toBn } from '../../utils/bn';

/* Skeleton loaders shaped like the real cards, so nothing jumps when data arrives. */

const Line = ({ w = 100, h }) => <span className="sk sk-line" style={{ width: `${w}%`, ...(h ? { height: h } : {}) }} />;

export function SkeletonCard({ ratio = '16x9', lines = 2, excerpt = false }) {
  return (
    <div className="card-n" aria-hidden="true">
      <div className={`media ratio ratio-${ratio}`}><span className="sk" /></div>
      <div className="body">
        <Line w={30} h={12} />
        {Array.from({ length: lines }, (_, i) => <Line key={i} w={i === lines - 1 ? 70 : 100} h={16} />)}
        {excerpt && <Line w={90} />}
        <Line w={35} h={11} />
      </div>
    </div>
  );
}

export function SkeletonRow({ lg = false }) {
  return (
    <div className={`row-card${lg ? ' lg' : ''}`} aria-hidden="true">
      <div className="media" style={{ width: lg ? 180 : 110, aspectRatio: '16 / 10' }}><span className="sk" /></div>
      <div className="flex-grow-1">
        <Line h={15} />
        <Line w={75} h={15} />
        <Line w={30} h={11} />
      </div>
    </div>
  );
}

export function SkeletonList({ count = 5, numbered = false }) {
  return (
    <div aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className={numbered ? 'num-item' : 'py-2'}>
          {numbered && <span className="num">{toBn(i + 1)}</span>}
          <div className="flex-grow-1">
            <Line h={15} />
            <Line w={60} h={15} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function SkeletonFeature() {
  return (
    <div className="feature-split sk-feature" aria-hidden="true">
      <div className="fs-media"><span className="sk" /></div>
      <div className="fs-body">
        <Line w={20} h={14} />
        <Line h={30} />
        <Line w={80} h={30} />
        <Line w={95} />
        <Line w={70} />
      </div>
    </div>
  );
}

export function SkeletonGrid({ count = 8, cols = 'col-sm-6 col-lg-4 col-xl-3', ratio = '16x9' }) {
  return (
    <div className="row g-3" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className={cols}><SkeletonCard ratio={ratio} /></div>
      ))}
    </div>
  );
}

/** Generic block placeholder with a fixed height. */
export function SkeletonBlock({ height = 200, className = '', style }) {
  return <div className={`sk sk-block ${className}`} style={{ height, ...style }} aria-hidden="true" />;
}

/** Whole-page fallback while a lazy page chunk loads. */
export function PageSkeleton() {
  const { t } = useI18n();
  return (
    <main id="main" className="container py-4" aria-busy="true">
      <span className="visually-hidden">{t('site.loading')}</span>
      <div className="row g-4">
        <div className="col-lg-8">
          <SkeletonFeature />
          <div className="mt-3"><SkeletonGrid count={3} cols="col-6 col-md-4" /></div>
        </div>
        <div className="col-lg-4">
          <div className="widget"><SkeletonList count={6} /></div>
        </div>
      </div>
    </main>
  );
}
