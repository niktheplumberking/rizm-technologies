import React, { useEffect } from 'react';
import { Nav } from './ui/Nav';
import { initMotion } from './motion/motion';
import { armLangSwitch, restoreLangPlace, revealLang } from './motion/lang-transition';
import { t } from './i18n/lang';
import { applyHead } from './i18n/head';
import './styles/base.css';
import './styles/rtl.css';

/** RIZM homepage v5 (Figma "RIZM Home v5", approved by Nick 19 Dec 2026).
 *  Sections register themselves: every sections/S<n>*.tsx default export is rendered in S1..S12 order. */
const mods = import.meta.glob<{ default: React.ComponentType }>('./sections/S*.tsx', { eager: true });
const SECTIONS = Object.entries(mods)
  .map(([path, m]) => ({ n: Number(/\/S(\d+)/.exec(path)?.[1] ?? 99), C: m.default }))
  .filter((s) => typeof s.C === 'function')
  .sort((a, b) => a.n - b.n);

applyHead();

export default function Home() {
  useEffect(() => {
    // After the first commit every section is in the DOM, so the motion module can plan them.
    // A language switch lands the reader on the same spot, then the cube wave opens the page (lang-transition.ts).
    requestAnimationFrame(() => { restoreLangPlace(); initMotion(); revealLang(); });
    armLangSwitch();
  }, []);
  return (
    <div className="rz">
      <a className="sr-only" href="#main">{t.meta.skipToContent}</a>
      <Nav />
      <main id="main">
        {SECTIONS.map(({ n, C }) => <C key={n} />)}
      </main>
    </div>
  );
}
