import { useEffect } from 'react';

/**
 * Sticky-nav shadow, back-to-top button and the article reading-progress bar.
 * Port of initScroll() from the static site. Works on DOM classes directly
 * (one rAF per scroll), so scrolling never re-renders React.
 */
export function useScrollEffects() {
  useEffect(() => {
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      const nav = document.getElementById('mainNav');
      const toTop = document.getElementById('backToTop');
      const progress = document.querySelector('.read-progress');
      const body = document.querySelector('.article-body');
      if (nav) nav.classList.toggle('scrolled', y > 0 && nav.getBoundingClientRect().top <= 0);
      if (toTop) toTop.classList.toggle('show', y > 600);
      if (progress) {
        if (body) {
          const r = body.getBoundingClientRect();
          const done = Math.min(1, Math.max(0, (window.innerHeight - r.top) / (r.height + window.innerHeight * 0.4)));
          progress.style.width = `${done * 100}%`;
        } else {
          progress.style.width = '0%';
        }
      }
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
}
