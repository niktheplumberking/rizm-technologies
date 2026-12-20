import React, { useEffect, useRef } from 'react';
import { waLink } from '../site';
import { t, isAr, HOME, OTHER } from '../i18n/lang';
import './s12-footer.css';

/* Copy word for word from Figma 1378:501 / 1385:621. Destinations: homepage anchors where the homepage has the section;
 * items with no page yet (About, Insights, Privacy, Terms, the Arabic switch) are plain text, not dead links. */
type L = { label: string; href?: string; ext?: boolean };
const COL_LINKS: Omit<L, 'label'>[][] = [
  [{ href: '#services' }, { href: '#services' }, { href: '#services' }, { href: '#services' }, { href: '#services' }, { href: '#services' }],
  [{}, { href: '#work' }, { href: '#studio' }, {}],
  [{ href: waLink(), ext: true }, { href: '#contact' }, { href: 'https://rizm.sa', ext: true }],
];
/** Labels from the page language (src/v5/i18n) by index; destinations stay here. */
const COLS: { head: string; items: L[] }[] = t.s12.cols.map((c, i) => ({ head: c.head, items: c.items.map((label, j) => ({ label, ...COL_LINKS[i][j] })) }));
const AR = t.s12.taglineAr;

function Item({ l }: { l: L }) {
  if (!l.href) return <span className="s12-lk is-plain">{l.label}</span>;
  return <a className="s12-lk" href={l.href} {...(l.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{l.label}</a>;
}

function Cols({ size }: { size: 'd' | 'm' }) {
  return (
    <nav className={`s12-cols s12-cols--${size}`} aria-label={t.s12.footerAria}>
      {COLS.map((c, i) => (
        <div key={c.head} className={`s12-col s12-col--${i}`} data-t="3">
          <p className="s12-head">{c.head}</p>
          <ul>{c.items.map((l) => <li key={l.label}><Item l={l} /></li>)}</ul>
        </div>
      ))}
    </nav>
  );
}

/** Language switch: the current language, then a real link to the other homepage (/ <-> /ar). */
const Lang = () => (
  <p className="s12-lang"><span lang={isAr ? 'ar' : undefined}>{t.s12.langCurrent}</span> | <a href={HOME[OTHER]} hrefLang={OTHER} lang={OTHER}
    title={isAr ? t.s12.langOtherTitle : undefined}>{t.s12.langOther}</a></p>
);

/** The giant cropped wordmark: rises from below the crop when the footer comes in, the violet cell lands last.
 *  Pre-state only under html.motion (no JS / reduced motion = shown in place). */
function Giant({ size }: { size: 'd' | 'm' }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) { el.classList.add('is-in'); return; }
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) { el.classList.add('is-in'); io.disconnect(); }
    }, { rootMargin: '0px 0px -12% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`s12-giant s12-giant--${size}`} aria-hidden="true">
      <p className="s12-word">rizm</p>
      <span className="s12-dot" />
    </div>
  );
}

/** S12 Footer. Figma: desktop 1378:501 (1440 x 900), mobile 1385:621 (390 x 900); dark 1381:1016 / 1386:862.
 *  The body is Figma's explicit Light mode in both themes (navy), with the dark-frame gradient fill on top in dark.
 *  The seam keeps the page theme (it is S11's colour). */
export function S12Footer() {
  return (
    <footer id="footer" className="sec s12" data-m-section>
      <div className="s12-body" data-theme="light">
        {/* ---------------- desktop ---------------- */}
        <div className="canvas s12-d d-only">
          <div className="s12-brand" data-t="3">
            <p className="s12-logo">rizm<span className="s12-logo-dot" aria-hidden="true" /></p>
            <p className="s12-tag">{t.s12.tagline}</p>
            <p className="s12-ar" lang="ar" dir="rtl">{AR}</p>
          </div>
          <Cols size="d" />
          <span className="s12-rule" aria-hidden="true" />
          <div className="s12-legal" data-t="3">
            <p className="s12-copy">{t.s12.copyright}</p>
            <p className="s12-pka">{t.s12.credit}</p>
            <p className="s12-pt">{t.s12.legal}</p>
            <Lang />
          </div>
          <Giant size="d" />
        </div>

        {/* ---------------- mobile ---------------- */}
        <div className="mcol s12-m m-only">
          <div className="s12-brand" data-t="3">
            <p className="s12-logo">rizm<span className="s12-logo-dot" aria-hidden="true" /></p>
            <p className="s12-tag">{t.s12.tagline}</p>
            <p className="s12-ar" lang="ar" dir="rtl">{AR}</p>
          </div>
          <Cols size="m" />
          <span className="s12-rule" aria-hidden="true" />
          <div className="s12-legal" data-t="3">
            <p className="s12-copy">{t.s12.copyrightMobile}</p>
            <Lang />
            <p className="s12-pka">{t.s12.credit}</p>
            <p className="s12-pt">{t.s12.legal}</p>
          </div>
          <Giant size="m" />
        </div>
      </div>

      {/* seam: S11's colour (page theme), stepped cube blocks with the violet edge */}
      <svg className="s12-seam d-only" viewBox="0 0 1440 96" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="s12-seam-g" x1="0" x2="1440" y1="60" y2="60" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8B5CF6" stopOpacity=".15" /><stop offset=".5" stopColor="#9E7AFA" stopOpacity=".95" /><stop offset="1" stopColor="#8B5CF6" stopOpacity=".15" />
        </linearGradient></defs>
        <path d="M0 0H1440V40H1360V56H1280V24H1200V40H1120V56H1040V32H960V56H880V72H800V32H720V48H640V88H560V64H480V32H400V40H320V64H240V96H160V56H80V80H0V0Z" fill="var(--field-2)" />
        <path d="M1440 40H1360V56H1280V24H1200V40H1120V56H1040V32H960V56H880V72H800V32H720V48H640V88H560V64H480V32H400V40H320V64H240V96H160V56H80V80H0" fill="none" stroke="url(#s12-seam-g)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      <svg className="s12-seam s12-seam--m m-only" viewBox="0 0 390 44" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="s12m-seam-g" x1="0" x2="390" y1="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8B5CF6" stopOpacity=".15" /><stop offset=".5" stopColor="#9E7AFA" stopOpacity=".95" /><stop offset="1" stopColor="#8B5CF6" stopOpacity=".15" />
        </linearGradient></defs>
        <path d="M0 0H390V16H351V24H312V40H273V28H234V12H195V20H156V32H117V44H78V28H39V36H0V0Z" fill="var(--field-2)" />
        <path d="M390 16H351V24H312V40H273V28H234V12H195V20H156V32H117V44H78V28H39V36H0" fill="none" stroke="url(#s12m-seam-g)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>
    </footer>
  );
}
export default S12Footer;
