export interface ClientItem {
  id: string;
  name: string;
  logoSrc: string;
  fallbackLogoSrc: string;
  note: string;
  noteAr?: string;
}

export const CLIENT_DATA: ClientItem[] = [
  {
    id: 'court-hub',
    name: 'Court Hub',
    logoSrc: '/assets/logos/client-court-hub.png',
    fallbackLogoSrc: '/ChatGPT Image Aug 30, 2026, 08_41_26 PM.png',
    note: '“Clear priorities, fast decisions, and a digital experience built around the people who use it.”',
    noteAr: '«أولويات واضحة، وقرارات سريعة، وتجربة رقمية صُممت بعناية حول احتياجات المستخدمين الفعليين.»',
  },
  {
    id: 'partner-2',
    name: 'Partner Logo 2',
    logoSrc: '/assets/logos/client-partner-2.png',
    fallbackLogoSrc: '/ChatGPT Image Aug 30, 2026, 08_41_39 PM.png',
    note: '“A practical system that made a complex workflow easier to manage day to day.”',
    noteAr: '«نظام عملي جعل إدارة سير العمل المعقد أكثر سلاسة ومرونة في العمليات اليومية.»',
  },
  {
    id: 'partner-3',
    name: 'Partner Logo 3',
    logoSrc: '/assets/logos/client-partner-3.png',
    fallbackLogoSrc: '/ChatGPT Image Aug 30, 2026, 08_41_43 PM.png',
    note: '“A focused product foundation designed to support growth without adding operational friction.”',
    noteAr: '«أساس تقني متين وموجّه لدعم التوسع والنمو دون التسبب في أي تعقيدات تشغيلية.»',
  },
  {
    id: 'partner-4',
    name: 'Partner Logo 4',
    logoSrc: '/assets/logos/client-partner-4.png',
    fallbackLogoSrc: '/ChatGPT Image Aug 30, 2026, 08_41_48 PM.png',
    note: '“From early direction to a confident launch, every detail stayed connected to the real business need.”',
    noteAr: '«من التوجيه الأولي وحتى الإطلاق الواثق، ارتبطت كل التفاصيل الدقيقة بالاحتياجات الحقيقية للأعمال.»',
  },
  {
    id: 'partner-5',
    name: 'Partner Logo 5',
    logoSrc: '/assets/logos/client-partner-5.png',
    fallbackLogoSrc: '/ChatGPT Image Aug 30, 2026, 08_41_51 PM.png',
    note: '“A more reliable customer journey, shaped through thoughtful design and hands-on collaboration.”',
    noteAr: '«رحلة عميل أكثر موثوقية، تشكلت من خلال تصميم متقن وتعاون وتنسيق مستمر.»',
  },
  {
    id: 'brain-tech',
    name: 'Brain Tech Logo',
    logoSrc: '/assets/logos/client-brain-tech.png',
    fallbackLogoSrc: '/ChatGPT Image Aug 30, 2026, 08_49_47 PM.png',
    note: '“Technology that feels considered, useful, and ready for the next stage of the business.”',
    noteAr: '«حلول تقنية مدروسة وفعالة، ومهيأة بالكامل للمرحلة القادمة من نمو الشركة وتوسعها.»',
  },
];
