import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// The new homepage (v5) owns "/" (English) and "/ar" (Arabic, src/v5/i18n). The old site's other routes (/studio, /contact) still render the previous app until
// they are rebuilt next year (Nick 19 Dec 2026: homepage only now).
const path = (window.location.pathname || '/').toLowerCase();
const root = createRoot(document.getElementById('root')!);

if (path === '/' || path === '/index.html' || path === '/ar' || path === '/ar/') {
  import('./v5/Home').then(({ default: Home }) => root.render(<StrictMode><Home /></StrictMode>));
} else {
  document.documentElement.classList.remove('intro');
  Promise.all([import('./App'), import('./index.css')]).then(([{ default: App }]) => root.render(<StrictMode><App /></StrictMode>));
}
