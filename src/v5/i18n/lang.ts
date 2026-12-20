import { messages, type Lang } from './index';

/** The page language comes from the path: "/" is English, "/ar" (and "/ar/") is Arabic. Switching language is a real
 *  navigation (the nav and footer links), so the language is fixed for the life of the page. */
export const LANG: Lang = /^\/ar\/?$/i.test(window.location.pathname) ? 'ar' : 'en';
export const isAr = LANG === 'ar';
export const t = messages[LANG];
/** Home URL of each language (hreflang alternates, the language switch). */
export const HOME: Record<Lang, string> = { en: '/', ar: '/ar' };
export const OTHER: Lang = isAr ? 'en' : 'ar';
