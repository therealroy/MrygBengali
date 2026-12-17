import DOMPurify from 'dompurify';

/**
 * Article / page bodies arrive from the API as HTML. They are cleaned before
 * rendering so a compromised CMS entry cannot run script on the site.
 */
export const sanitizeHtml = (html = '') =>
  DOMPurify.sanitize(html, {
    USE_PROFILES: { html: true },
    ADD_ATTR: ['target', 'rel', 'loading'],
    FORBID_TAGS: ['style', 'form', 'input', 'button'],
  });

/**
 * Splits sanitized HTML after the n-th paragraph so an ad can sit in between
 * (the static site showed its in-article ad after the second paragraph).
 */
export function splitAfterParagraph(html, n = 2) {
  let index = -1;
  let from = 0;
  for (let i = 0; i < n; i += 1) {
    index = html.indexOf('</p>', from);
    if (index === -1) return [html, ''];
    from = index + 4;
  }
  return [html.slice(0, from), html.slice(from)];
}
