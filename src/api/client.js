import axios from 'axios';
import { API_BASE_URL } from '../config';
import { getLang, getLanguage } from '../i18n/languages';
import { tNow } from '../i18n/translate';

export const TOKEN_KEY = 'mryg-token';

export const getToken = () => {
  try { return localStorage.getItem(TOKEN_KEY); } catch { return null; }
};
export const setToken = (token) => {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch { /* storage blocked */ }
};

/** Error with a message in the reader's language that the UI can show as-is. */
export class ApiError extends Error {
  constructor(message, status = 0, data = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

function toApiError(error) {
  if (axios.isCancel(error)) return error;
  const status = error.response?.status ?? 0;
  const serverMessage = error.response?.data?.message;
  let message = serverMessage;
  if (!message) {
    if (!error.response) message = tNow('error.network');
    else if (status === 404) message = tNow('error.notFound');
    else if (status === 401) message = tNow('error.unauthorized');
    else if (status === 429) message = tNow('error.tooMany');
    else if (status >= 500) message = tNow('error.server');
    else message = tNow('error.generic');
  }
  return new ApiError(message, status, error.response?.data ?? null);
}

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: { Accept: 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  // Content language: ?lang=en plus Accept-Language (the API may use either).
  const lang = getLang();
  config.params = { lang, ...(config.params || {}) };
  config.headers['Accept-Language'] = `${getLanguage(lang).locale},${lang};q=0.9`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && getToken()) {
      setToken(null);
      window.dispatchEvent(new Event('mryg:unauthorized'));
    }
    return Promise.reject(toApiError(error));
  },
);
