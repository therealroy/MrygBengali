import { useEffect } from 'react';

/**
 * Sets <body data-page="…"> like the static pages did: style.css uses
 * body[data-page="category"] to join the ticker and the category banner.
 */
export function useBodyPage(page) {
  useEffect(() => {
    const prev = document.body.dataset.page;
    document.body.dataset.page = page;
    return () => {
      document.body.dataset.page = prev || 'home';
    };
  }, [page]);
}
