import React, { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { runThemeTransition, themeTransitionRunning } from '../motion/theme-transition';
import { t } from '../i18n/lang';

const get = (): 'light' | 'dark' => (document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

/** Light / dark switch (Figma "theme toggle (Light active)", 64 x 32 desktop, 56 x 30 mobile). */
export function ThemeToggle({ small }: { small?: boolean }) {
  const [theme, setTheme] = useState<'light' | 'dark'>(get);
  useEffect(() => {
    const on = () => setTheme(get());
    window.addEventListener('rz:theme', on);
    return () => window.removeEventListener('rz:theme', on);
  }, []);
  const flip = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (themeTransitionRunning()) return; // one switch at a time: a click while the cubes run is ignored
    const next = theme === 'dark' ? 'light' : 'dark';
    const html = document.documentElement;
    // The real switch. The cube transition runs it under the old page's snapshot; it updates the DOM at once (React
    // state included), so the page the cubes reveal is already the new theme.
    const apply = () => {
      html.setAttribute('data-theme', next);
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#0b1026' : '#f5f3ee');
      try { localStorage.setItem('rz-theme', next); } catch (err) { /* private mode */ }
      flushSync(() => { window.dispatchEvent(new Event('rz:theme')); setTheme(next); });
    };
    runThemeTransition(next, apply, e.currentTarget);
  };
  return (
    <button type="button" className={`tt${small ? ' tt--s' : ''}`} onClick={flip} role="switch" aria-checked={theme === 'dark'}
      aria-label={theme === 'dark' ? t.theme.toLight : t.theme.toDark} data-intro-item>
      <span className="tt-cell" aria-hidden="true" />
      <svg className="tt-sun" viewBox="0 0 10 10" aria-hidden="true"><circle cx="5" cy="5" r="5" /></svg>
      <svg className="tt-moon" viewBox="0 0 12 12" aria-hidden="true"><path d="M8.5 1.2A5 5 0 1 0 10.8 9 4 4 0 0 1 8.5 1.2Z" /></svg>
    </button>
  );
}
