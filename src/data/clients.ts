export interface ClientItem {
  id: string;
  name: string;
  logoSrc: string;
  fallbackLogoSrc: string;
  note: string;
}

export const CLIENT_DATA: ClientItem[] = [
  {
    id: 'court-hub',
    name: 'Court Hub',
    logoSrc: '/assets/logos/client-court-hub.png',
    fallbackLogoSrc: '/ChatGPT Image Aug 30, 2026, 08_41_26 PM.png',
    note: '“Clear priorities, fast decisions, and a digital experience built around the people who use it.”',
  },
  {
    id: 'partner-2',
    name: 'Partner Logo 2',
    logoSrc: '/assets/logos/client-partner-2.png',
    fallbackLogoSrc: '/ChatGPT Image Aug 30, 2026, 08_41_39 PM.png',
    note: '“A practical system that made a complex workflow easier to manage day to day.”',
  },
  {
    id: 'partner-3',
    name: 'Partner Logo 3',
    logoSrc: '/assets/logos/client-partner-3.png',
    fallbackLogoSrc: '/ChatGPT Image Aug 30, 2026, 08_41_43 PM.png',
    note: '“A focused product foundation designed to support growth without adding operational friction.”',
  },
  {
    id: 'partner-4',
    name: 'Partner Logo 4',
    logoSrc: '/assets/logos/client-partner-4.png',
    fallbackLogoSrc: '/ChatGPT Image Aug 30, 2026, 08_41_48 PM.png',
    note: '“From early direction to a confident launch, every detail stayed connected to the real business need.”',
  },
  {
    id: 'partner-5',
    name: 'Partner Logo 5',
    logoSrc: '/assets/logos/client-partner-5.png',
    fallbackLogoSrc: '/ChatGPT Image Aug 30, 2026, 08_41_51 PM.png',
    note: '“A more reliable customer journey, shaped through thoughtful design and hands-on collaboration.”',
  },
  {
    id: 'brain-tech',
    name: 'Brain Tech Logo',
    logoSrc: '/assets/logos/client-brain-tech.png',
    fallbackLogoSrc: '/ChatGPT Image Aug 30, 2026, 08_49_47 PM.png',
    note: '“Technology that feels considered, useful, and ready for the next stage of the business.”',
  },
];
