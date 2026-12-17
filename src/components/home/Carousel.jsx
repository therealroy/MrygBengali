import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, FreeMode, Navigation } from 'swiper/modules';
import { useI18n } from '../../i18n/I18nContext';

/** The site's round prev/next buttons (.scroll-btn); Swiper disables them at either end. */
export function ScrollArrows({ prevRef, nextRef, prevLabel, nextLabel }) {
  return (
    <div className="scroll-arrows">
      <button type="button" className="scroll-btn" ref={prevRef} aria-label={prevLabel}><i className="bi bi-chevron-left" /></button>
      <button type="button" className="scroll-btn" ref={nextRef} aria-label={nextLabel}><i className="bi bi-chevron-right" /></button>
    </div>
  );
}

export function useArrows() {
  return { prevRef: useRef(null), nextRef: useRef(null) };
}

/**
 * Horizontal row (videos, web stories) on Swiper. Cards keep their own widths
 * (slidesPerView "auto"), so it looks exactly like the old .h-scroll strip,
 * with free-mode swipe on touch and the existing arrow buttons on desktop.
 */
export default function Carousel({ items, renderItem, arrows, className = '', label }) {
  const { t } = useI18n();
  return (
    <Swiper
      className={`mryg-swiper ${className}`}
      modules={[Navigation, A11y, FreeMode]}
      slidesPerView="auto"
      spaceBetween={16}
      slidesPerGroupAuto
      freeMode={{ enabled: true, momentumBounce: false }}
      watchOverflow
      a11y={{ prevSlideMessage: t('common.prev'), nextSlideMessage: t('common.next'), containerMessage: label }}
      onBeforeInit={(swiper) => {
        swiper.params.navigation.prevEl = arrows.prevRef.current;
        swiper.params.navigation.nextEl = arrows.nextRef.current;
      }}
      navigation={{ prevEl: arrows.prevRef.current, nextEl: arrows.nextRef.current }}
    >
      {items.map((item, i) => (
        <SwiperSlide key={item.id ?? i}>{renderItem(item, i)}</SwiperSlide>
      ))}
    </Swiper>
  );
}
