import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Keyboard, Navigation } from 'swiper/modules';
import { asset } from '../../utils/urls';
import { useI18n } from '../../i18n/I18nContext';

const SLIDE_MS = 5000;

/**
 * Full-screen web story player: one slide every 5 s, tap/arrow keys to move,
 * Esc or × to close. Closes itself after the last slide.
 */
export default function StoryViewer({ story, onClose }) {
  const { t } = useI18n();
  const [index, setIndex] = useState(0);
  const closeRef = useRef(null);
  const slides = story?.slides?.length ? story.slides : [{ image: story?.cover, text: story?.title }];

  useEffect(() => {
    const prevFocus = document.activeElement;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      prevFocus?.focus?.();
    };
  }, [onClose]);

  return createPortal(
    <div className="story-viewer" role="dialog" aria-modal="true" aria-label={story.title}>
      <div className="sv-frame">
        <div className="sv-bars" aria-hidden="true">
          {slides.map((_, i) => (
            <span key={i} className={i < index ? 'done' : i === index ? 'active' : ''}>
              <span style={i === index ? { animationDuration: `${SLIDE_MS}ms` } : undefined} key={`${i}-${index}`} />
            </span>
          ))}
        </div>
        <div className="sv-top">
          <span className="sv-brand"><img src={asset('images/brand/icon-64.png')} alt="" width="28" height="28" />{t('site.name')}</span>
          <button ref={closeRef} type="button" className="sv-close" onClick={onClose} aria-label={t('story.close')}><i className="bi bi-x-lg" /></button>
        </div>
        <Swiper
          className="sv-swiper"
          modules={[Autoplay, Keyboard, Navigation]}
          navigation
          keyboard={{ enabled: true }}
          autoplay={{ delay: SLIDE_MS, disableOnInteraction: false, stopOnLastSlide: true }}
          onSlideChange={(s) => setIndex(s.activeIndex)}
          onReachEnd={(s) => setTimeout(() => { if (s.isEnd) onClose(); }, SLIDE_MS)}
        >
          {slides.map((s, i) => (
            <SwiperSlide key={i}>
              <img src={asset(s.image)} alt="" className="sv-img" loading={i < 2 ? 'eager' : 'lazy'} />
              <div className="sv-text"><h3 className="headline">{s.text}</h3></div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <button type="button" className="sv-backdrop" onClick={onClose} aria-label={t('common.close')} tabIndex={-1} />
    </div>,
    document.body,
  );
}
