/**
 * Every environment switch lives here. Components never read import.meta.env
 * directly, so moving from mocks to the real API is a .env change only.
 */
const env = import.meta.env;

/** true → MSW answers every API call in the browser (no backend needed). */
export const USE_MOCK = env.VITE_USE_MOCK === 'true';

/** Base URL of the ASP.NET Core API, without a trailing slash. */
export const API_BASE_URL = (env.VITE_API_BASE_URL || '/api').replace(/\/+$/, '');

/** Google OAuth "Web application" client ID. Empty → demo login. */
export const GOOGLE_CLIENT_ID = env.VITE_GOOGLE_CLIENT_ID || '';

/** Router base ("/" in dev, "/MrygBengali/" on GitHub Pages). */
export const BASE_PATH = env.BASE_URL;

/** Public site address, used for canonical links and share previews. */
export const SITE_URL = (env.VITE_SITE_URL || `${window.location.origin}${env.BASE_URL}`).replace(/\/+$/, '');

/* Site name, tagline and description are per language: see src/i18n/locales (site.*). */
