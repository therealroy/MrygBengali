import { useAds } from '../../hooks/queries';
import { asset } from '../../utils/urls';

/**
 * Ad creative for one position (GET /ads?position=). Renders the exact markup
 * of the static site's BACBPL ads. Renders nothing if there is no ad or it fails.
 */
export default function AdSlot({ position, className, as: Wrapper = 'div' }) {
  const { data } = useAds(position);
  const ad = data?.items?.[0];
  if (!ad) return null;

  const link = (
    <a
      href={ad.linkUrl}
      target="_blank"
      rel="sponsored noopener"
      className={`ad ad-${ad.type}`}
      aria-label={ad.label}
    >
      <img src={asset(ad.imageUrl)} alt={ad.alt} width={ad.width} height={ad.height} loading="lazy" />
    </a>
  );
  return className === undefined ? link : <Wrapper className={className}>{link}</Wrapper>;
}
