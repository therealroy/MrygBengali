import { Link } from 'react-router-dom';
import Img from '../common/Img';
import TimeAgo from '../common/TimeAgo';
import { bnNumber } from '../../utils/bn';
import { articleUrl, categoryUrl } from '../../utils/urls';
import { catLabel } from '../../i18n/translate';

const SIZE = { large: 'lg', medium: 'md', small: 'sm' };

const CategoryTag = ({ category, className = 'tag' }) =>
  category ? <Link to={categoryUrl(category.slug)} className={className}>{catLabel(category)}</Link> : null;

const Meta = ({ n, views = false }) => (
  <div className="meta">
    <span><i className="bi bi-clock" /><TimeAgo date={n.publishedAt} /></span>
    {views && <span><i className="bi bi-eye" />{bnNumber(n.views ?? 0)}</span>}
  </div>
);

/** Vertical card, image on top (variants large / medium / small). Was tplCard(). */
function VerticalCard({ n, variant, ratio = '16x9', excerpt = false, tag = true, className = '' }) {
  const size = SIZE[variant] || 'md';
  return (
    <article className={`card-n ${className}`}>
      <Link to={articleUrl(n)} className={`media ratio ratio-${ratio}`} tabIndex={-1}>
        <Img src={n.image} alt={n.title} />
      </Link>
      <div className="body">
        {tag && <CategoryTag category={n.category} />}
        <h3 className={`headline h-${size} clamp-3`}><Link to={articleUrl(n)}>{n.title}</Link></h3>
        {excerpt && <p className="excerpt clamp-2">{n.summary}</p>}
        <Meta n={n} />
      </div>
    </article>
  );
}

/** Horizontal card, thumbnail left. `lg` = big thumb + excerpt; `boxed` = card box. Was tplRow(). */
function HorizontalCard({ n, lg = false, boxed = false, tag = false }) {
  return (
    <article className={`row-card ${lg ? 'lg' : ''} ${boxed ? 'boxed' : ''}`}>
      <Link to={articleUrl(n)} className="media" tabIndex={-1}><Img src={n.image} alt={n.title} /></Link>
      <div>
        {(tag || lg) && <CategoryTag category={n.category} className="tag mb-1" />}
        <h3 className={`headline ${lg ? 'h-lg' : 'h-sm'} clamp-3`}><Link to={articleUrl(n)}>{n.title}</Link></h3>
        {lg && <p className="excerpt clamp-3 d-none d-sm-block">{n.summary}</p>}
        <Meta n={n} />
      </div>
    </article>
  );
}

/** Photo with gradient caption. Was tplOverlay(). */
function OverlayCard({ n, size = 'md', className = '', eager = false, excerpt = false, headingTag: H = 'h3' }) {
  return (
    <Link to={articleUrl(n)} className={`overlay ${className}`}>
      <Img src={n.image} alt={n.title} eager={eager} />
      <div className="cap">
        <span className="tag">{catLabel(n.category)}</span>
        <H className={`headline h-${size} mt-2`}>{n.title}</H>
        {excerpt && <p className="excerpt clamp-2">{n.summary}</p>}
        <Meta n={n} views />
      </div>
    </Link>
  );
}

/**
 * One card component, five looks:
 *   variant="large" | "medium" | "small"  → vertical card
 *   variant="horizontal"                  → thumbnail-left row (lg / boxed / tag)
 *   variant="overlay"                     → photo with caption over it (size)
 */
export default function NewsCard({ news, variant = 'medium', ...props }) {
  if (!news) return null;
  if (variant === 'horizontal') return <HorizontalCard n={news} {...props} />;
  if (variant === 'overlay') return <OverlayCard n={news} {...props} />;
  return <VerticalCard n={news} variant={variant} {...props} />;
}
