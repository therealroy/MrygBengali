import { forwardRef, useEffect, useRef, useState } from 'react';
import { asset } from '../../utils/urls';
import { useI18n } from '../../i18n/I18nContext';

const isHls = (src = '') => /\.m3u8(\?|$)/i.test(src);

/**
 * <video> that plays HLS (.m3u8) through hls.js, loaded only when needed
 * (Safari plays HLS natively), and plain MP4 directly.
 */
const VideoPlayer = forwardRef(function VideoPlayer(
  { src, poster, autoPlay = false, muted = false, className = 'video-el', title },
  outerRef,
) {
  const { t } = useI18n();
  const innerRef = useRef(null);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const setRefs = (el) => {
    innerRef.current = el;
    if (typeof outerRef === 'function') outerRef(el);
    else if (outerRef) outerRef.current = el;
  };

  useEffect(() => {
    const video = innerRef.current;
    if (!video || !src) return undefined;
    setError(false);
    let hls;
    let cancelled = false;

    const play = () => {
      if (autoPlay) video.play().catch(() => { /* autoplay blocked: controls stay visible */ });
    };

    if (isHls(src) && !video.canPlayType('application/vnd.apple.mpegurl')) {
      import('hls.js').then(({ default: Hls }) => {
        if (cancelled) return;
        if (!Hls.isSupported()) { setError(true); return; }
        hls = new Hls({ enableWorker: true, lowLatencyMode: true });
        hls.on(Hls.Events.ERROR, (_, data) => { if (data.fatal) setError(true); });
        hls.loadSource(src);
        hls.attachMedia(video);
        hls.on(Hls.Events.MANIFEST_PARSED, play);
      }).catch(() => setError(true));
    } else {
      video.src = src;
      play();
    }
    return () => {
      cancelled = true;
      if (hls) hls.destroy();
      video.removeAttribute('src');
      video.load();
    };
  }, [src, autoPlay, attempt]);

  return (
    <>
      <video
        ref={setRefs}
        className={className}
        poster={poster ? asset(poster) : undefined}
        controls
        playsInline
        muted={muted}
        preload="metadata"
        title={title}
        onError={() => setError(true)}
      />
      {error && (
        <div className="video-error" role="alert">
          <i className="bi bi-exclamation-triangle" aria-hidden="true" />
          <p>{t('video.cantPlay')}</p>
          <button type="button" className="btn btn-sm btn-gold" onClick={() => setAttempt((a) => a + 1)}>
            <i className="bi bi-arrow-clockwise me-1" aria-hidden="true" />{t('common.retry')}
          </button>
        </div>
      )}
    </>
  );
});

export default VideoPlayer;
