import React, { useEffect, useState } from 'react';
import { NAV, CONTACT_HREF } from '../site';
import { ThemeToggle } from './ThemeToggle';
import { t, isAr, HOME, OTHER } from '../i18n/lang';
import './nav.css';

export function RizmMark({ size = 2.8 }: { size?: number }) {
  return (
    <svg className="rz-mark" width={`${size}rem`} height={`${size}rem`} viewBox="0 0 28 28" aria-hidden="true">
      <path d="M0 0H28V28H14V14H0V0Z" fill="var(--ink)" />
      <rect y="18" width="10" height="10" rx="2" fill="var(--cell)" />
    </svg>
  );
}

/** Figma nav: desktop glass pill 1040 x 68 centred at y 28; mobile pill 358 x 60 at 16/16 with switch + burger.
 *  Fixed while scrolling; after the hero it tucks up a little and gains a stronger glass. */
export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    if (open) window.__rzLenis?.stop(); else window.__rzLenis?.start();
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
  const close = () => setOpen(false);
  return (
    <>
      <header className={`nv${scrolled ? ' is-scrolled' : ''}`} data-intro="nav">
        <nav className="nv-pill d-only" aria-label={t.nav.mainAria}>
          <a className="nv-brand" href="#top" aria-label={t.nav.homeAria} data-intro-item>
            <RizmMark />
            <span className="nv-word">rizm</span><span className="nv-dot" aria-hidden="true" />
          </a>
          <ul className="nv-links">
            {NAV.map((n, i) => (
              <li key={n.href} data-intro-item><a href={n.href} className={i === 0 ? 'is-on' : ''} aria-current={i === 0 ? 'page' : undefined}>{t.nav.links[i]}</a></li>
            ))}
          </ul>
          {/* Language switch: the current language, then a real link to the other homepage (/ <-> /ar). */}
          <span className="nv-lang" data-intro-item>
            <span lang={isAr ? 'ar' : undefined}>{t.nav.langCurrent}</span> · <a href={HOME[OTHER]} hrefLang={OTHER} lang={OTHER}
              title={isAr ? t.nav.langOtherTitle : undefined}>{t.nav.langOther}</a>
          </span>
          <ThemeToggle />
          <a className="btn nv-cta" href={CONTACT_HREF} data-intro-item>{t.nav.cta}</a>
        </nav>
        <div className="nv-pill nv-pill--m m-only">
          <a className="nv-brand" href="#top" aria-label={t.nav.homeAria} data-intro-item>
            <RizmMark size={2.4} />
            <span className="nv-word">rizm</span><span className="nv-dot" aria-hidden="true" />
          </a>
          <a className="nv-lang-m" href={HOME[OTHER]} hrefLang={OTHER} lang={OTHER} data-intro-item
            aria-label={isAr ? 'English' : 'العربية'}>{t.nav.langOther}</a>
          <ThemeToggle small />
          <button type="button" className="nv-burger" aria-expanded={open} aria-controls="nv-menu" aria-label={open ? t.nav.closeMenu : t.nav.openMenu} onClick={() => setOpen(!open)} data-intro-item>
            <i /><i /><i />
          </button>
        </div>
      </header>
      <div id="nv-menu" className={`nv-menu m-only${open ? ' is-open' : ''}`} aria-hidden={!open}>
        <ul>
          {NAV.map((n, i) => (<li key={n.href}><a href={n.href} onClick={close} tabIndex={open ? 0 : -1}>{t.nav.links[i]}</a></li>))}
        </ul>
        <p className="nv-menu-lang"><span lang={isAr ? 'ar' : undefined}>{t.nav.langCurrent}</span> · <a href={HOME[OTHER]} hrefLang={OTHER} lang={OTHER}
          tabIndex={open ? 0 : -1}>{t.nav.langOther}</a></p>
        <a className="btn nv-menu-cta" href={CONTACT_HREF} onClick={close} tabIndex={open ? 0 : -1}>{t.nav.cta} <span className="arr">{isAr ? '←' : '→'}</span></a>
        <p className="nv-menu-ar" lang="ar" dir="rtl">{t.nav.menuTagline}</p>
      </div>
    </>
  );
}
