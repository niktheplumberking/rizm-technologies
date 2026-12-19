// Contact facts. WhatsApp number is the one on the live rizm site (live crawl 17 Dec 2026). Override with VITE_RIZM_WHATSAPP_NUMBER.
const raw = (import.meta.env.VITE_RIZM_WHATSAPP_NUMBER as string | undefined) || '966565676977';
export const WHATSAPP_NUMBER = raw.replace(/\D/g, '');
export const waLink = (text?: string) => `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
export const CONTACT_HREF = '#contact';
export const NAV = [
  { label: 'Home', href: '#top' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Studio', href: '#studio' },
  { label: 'Contact', href: '#contact' },
];
