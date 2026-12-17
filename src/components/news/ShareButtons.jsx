import { useState } from 'react';
import BookmarkButton from './BookmarkButton';
import { useI18n } from '../../i18n/I18nContext';

/** Facebook / X / WhatsApp / copy link / native share (+ bookmark for articles). */
export default function ShareButtons({ title, newsId }) {
  const [copied, setCopied] = useState(false);
  const { t } = useI18n();
  const href = window.location.href;
  const url = encodeURIComponent(href);
  const text = encodeURIComponent(title || '');
  const canShare = typeof navigator !== 'undefined' && !!navigator.share;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt(t('article.copyPrompt'), href);
    }
  };

  return (
    <div className="share-btns d-flex gap-2" role="group" aria-label={t('article.share')}>
      <a href={`https://www.facebook.com/sharer/sharer.php?u=${url}`} className="share-fb" target="_blank" rel="noopener noreferrer" aria-label={t('article.fb')}><i className="bi bi-facebook" /></a>
      <a href={`https://twitter.com/intent/tweet?url=${url}&text=${text}`} className="share-x" target="_blank" rel="noopener noreferrer" aria-label={t('article.x')}><i className="bi bi-twitter-x" /></a>
      <a href={`https://wa.me/?text=${text}%20${url}`} className="share-wa" target="_blank" rel="noopener noreferrer" aria-label={t('article.wa')}><i className="bi bi-whatsapp" /></a>
      <button type="button" className="share-copy" onClick={copy} aria-label={copied ? t('article.copied') : t('article.copy')}>
        <i className={`bi ${copied ? 'bi-check-lg' : 'bi-link-45deg'}`} />
      </button>
      {canShare && (
        <button type="button" className="share-native" aria-label={t('article.native')}
          onClick={() => navigator.share({ title, url: href }).catch(() => {})}>
          <i className="bi bi-share-fill" />
        </button>
      )}
      {newsId != null && <BookmarkButton newsId={newsId} />}
    </div>
  );
}
