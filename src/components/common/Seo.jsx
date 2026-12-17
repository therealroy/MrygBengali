import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { SITE_URL } from '../../config';
import { asset } from '../../utils/urls';
import { useI18n } from '../../i18n/I18nContext';
import { localizePath, stripLang } from '../../i18n/paths';

const absolute = (u) => {
  if (!u) return `${SITE_URL}/images/brand/icon-512.png`;
  const a = asset(u);
  return /^https?:/i.test(a) ? a : `${window.location.origin}${a}`;
};

/**
 * Per-page <title>, description, canonical, Open Graph, Twitter and JSON-LD.
 * Pass `title` without the site name; it is appended automatically.
 */
export default function Seo({
  title,
  description,
  image,
  type = 'website',
  noindex = false,
  publishedTime,
  modifiedTime,
  section,
  tags = [],
  jsonLd,
}) {
  const { pathname, search } = useLocation();
  const { t, lang, language, languages } = useI18n();
  const siteName = t('site.name');
  description = description || t('site.description');
  const fullTitle = title ? `${title} | ${siteName}` : `${siteName} — ${t('site.title')}`;
  const query = stripLang(pathname).startsWith('/search') ? search : '';
  const url = `${SITE_URL}${pathname}${query}`;
  // the same page in every language: <link rel="alternate" hreflang="…">
  const alternates = languages.map((l) => ({
    lang: l.code,
    href: `${SITE_URL}${localizePath(stripLang(pathname), l.code)}${query}`,
  }));
  const img = absolute(image);

  return (
    <Helmet prioritizeSeoTags>
      <html lang={lang} />
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex, follow" />}
      {!noindex && alternates.map((a) => <link key={a.lang} rel="alternate" hrefLang={a.lang} href={a.href} />)}
      {!noindex && <link rel="alternate" hrefLang="x-default" href={alternates[0].href} />}

      <meta property="og:site_name" content={siteName} />
      <meta property="og:locale" content={language.ogLocale} />
      {languages.filter((l) => l.code !== lang).map((l) => <meta key={l.code} property="og:locale:alternate" content={l.ogLocale} />)}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title || fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={img} />
      {publishedTime && <meta property="article:published_time" content={publishedTime} />}
      {modifiedTime && <meta property="article:modified_time" content={modifiedTime} />}
      {section && <meta property="article:section" content={section} />}
      {tags.map((t) => <meta key={t} property="article:tag" content={t} />)}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title || fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={img} />

      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Helmet>
  );
}
