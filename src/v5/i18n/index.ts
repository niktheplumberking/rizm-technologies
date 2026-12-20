import { en, type Messages } from './en';
import { ar } from './ar';

export type Lang = 'en' | 'ar';
export const messages: Record<Lang, Messages> = { en, ar };
/** Fills "{name}" placeholders, e.g. fill(t.s2.explore, { dock: s.dock }). */
export const fill = (s: string, v: Record<string, string>) => s.replace(/\{(\w+)\}/g, (m, k: string) => v[k] ?? m);
export { en, ar };
export type { Messages };
