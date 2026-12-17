import React from 'react';
import ReactDOM from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { HelmetProvider } from 'react-helmet-async';

// Bootstrap 5 + Icons (npm instead of the CDN), then the site's own CSS unchanged,
// then the few additions the React version needs.
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.min.css';
import './lib/bootstrap'; // data-bs-* behaviour: dropdowns, offcanvas, collapse, modals
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import './styles/style.css';
import './styles/app.css';

import App from './App';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';
import { I18nProvider } from './i18n/I18nContext';
import { USE_MOCK } from './config';
import { getLang } from './i18n/languages';
import { loadLocale } from './i18n/translate';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      gcTime: 10 * 60 * 1000,
      refetchOnWindowFocus: false,
      retry: (count, error) => ![400, 401, 403, 404, 422].includes(error?.status) && count < 2,
    },
  },
});

/** Page loader: fade out once the page has loaded (never longer than 4 s). Port of initLoader(). */
function hideLoaderWhenReady() {
  const el = document.getElementById('pageLoader');
  if (!el) return;
  let done = false;
  const hide = () => {
    if (done) return;
    done = true;
    el.classList.add('is-hidden');
    setTimeout(() => {
      el.remove();
      document.dispatchEvent(new Event('mryg:loaded'));
    }, 600);
  };
  if (document.readyState === 'complete') hide();
  else window.addEventListener('load', hide, { once: true });
  setTimeout(hide, 4000);
}

/** Mock API first (only when VITE_USE_MOCK=true; the mock code is a separate chunk). */
async function enableMocking() {
  if (!USE_MOCK) return;
  try {
    const { startMockApi } = await import('./api/mocks/browser');
    await startMockApi();
  } catch (err) {
    console.error('[MRYG] Mock API could not start:', err);
  }
}

// the mock API and this page's language download in parallel; a failed
// language download falls back to Bengali text rather than a blank page
Promise.all([enableMocking(), loadLocale(getLang()).catch(() => {})]).then(() => {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <HelmetProvider>
        <QueryClientProvider client={queryClient}>
          <I18nProvider>
            <ThemeProvider>
              <ToastProvider>
                <AuthProvider>
                  <App />
                </AuthProvider>
              </ToastProvider>
            </ThemeProvider>
          </I18nProvider>
        </QueryClientProvider>
      </HelmetProvider>
    </React.StrictMode>,
  );
  hideLoaderWhenReady();
});
