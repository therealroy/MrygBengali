import { setupWorker } from 'msw/browser';
import { handlers } from './handlers';

export const worker = setupWorker(...handlers);

/** Starts the mock API. Only imported when VITE_USE_MOCK=true (see src/main.jsx). */
export function startMockApi() {
  return worker.start({
    serviceWorker: { url: `${import.meta.env.BASE_URL}mockServiceWorker.js` },
    onUnhandledRequest: 'bypass', // images, fonts, video streams go to the network as usual
    quiet: import.meta.env.PROD,
  });
}
