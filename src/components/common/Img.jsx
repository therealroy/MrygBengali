import { asset } from '../../utils/urls';

/**
 * News photo. Lazy-loaded by default (pass eager for the hero image).
 * If the photo fails to load it is hidden and the themed placeholder colour shows.
 */
export default function Img({ src, alt = '', className = 'news-img', eager = false, ...rest }) {
  return (
    <img
      src={src ? asset(src) : undefined}
      alt={alt}
      className={className}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      {...(eager ? { fetchpriority: 'high' } : {})}
      onError={(e) => { e.currentTarget.style.visibility = 'hidden'; }}
      {...rest}
    />
  );
}
