export const SITE_LINKS = {
  logo: 'https://raw.githubusercontent.com/doubtsolved/Mulberry/3fd79bc167047b0d249ba3df050a37c18c5d9a0b/.aistudio/material_3_expressive_logo.svg',
  releasesLatest: 'https://github.com/doubtsolved/Mulberry/releases/latest',
  releasesApi: 'https://api.github.com/repos/doubtsolved/Mulberry/releases/latest',
  githubRepo: 'https://github.com/doubtsolved/Mulberry',
  telegram: 'https://t.me/doubtsolved',
  upiId: '7029279707@upi',
  upiDeepLink: 'upi://pay?pa=7029279707%40upi&cu=INR&tn=Thanks+donating+to+Mulberry',
  upiQrUrl:
    'https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=6&data=upi%3A%2F%2Fpay%3Fpa%3D7029279707%2540upi%26cu%3DINR%26tn%3DThanks%2Bdonating%2Bto%2BMulberry',
} as const;

export interface AppScreenItem {
  id: 'shelf' | 'desk' | 'reader';
  label: string;
  caption: string;
  src: string;
  alt: string;
  fallbackTitle: string;
  fallbackSubtitle: string;
}

export const APP_SCREENS: AppScreenItem[] = [
  {
    id: 'shelf',
    label: 'Mulberry Shelf',
    caption: '1st–4th Prof standard books, PYQs, atlases, practical books, and live drops.',
    src: 'https://raw.githubusercontent.com/doubtsolved/mulberry-catalog/main/assets/Screenshot_20261025-161037.png',
    alt: 'Mulberry Shelf mobile app screen showing curated MBBS textbooks and filters',
    fallbackTitle: 'Mulberry Shelf',
    fallbackSubtitle: '1st–4th Prof books, PYQs, atlases & handwritten notes',
  },
  {
    id: 'desk',
    label: 'Study Desk',
    caption: 'Page-target session cards, 1-tap snoozing, and an organised offline shelf.',
    src: 'https://raw.githubusercontent.com/doubtsolved/mulberry-catalog/main/assets/Screenshot_20261025-161203.png',
    alt: 'Mulberry Study Desk screen showing study schedules and offline shelf',
    fallbackTitle: 'Study Desk',
    fallbackSubtitle: 'Page-target sessions & offline reading queue',
  },
  {
    id: 'reader',
    label: 'PDF Reader',
    caption: 'Warm Sepia and Pitch OLED modes with custom warmth and Circle-to-Snip.',
    src: 'https://raw.githubusercontent.com/doubtsolved/mulberry-catalog/main/assets/Screenshot_20261025-161452.png',
    alt: 'Mulberry PDF Reader screen showing eye-comfort reading view',
    fallbackTitle: 'PDF Reader',
    fallbackSubtitle: 'Sepia & OLED eye comfort with Circle-to-Snip',
  },
];

export const HERO_METRICS = [
  { value: '1st–4th', label: 'Prof Syllabus' },
  { value: 'Organised', label: 'Zero Clutter' },
  { value: '100%', label: 'Ad-Free & Open' },
] as const;

export const NAV_LINKS = [
  { label: 'Screens', href: '#showcase' },
  { label: 'Features', href: '#features' },
  { label: 'Creator', href: '#creator' },
] as const;

export interface FeatureItem {
  id: 'shelf' | 'comfort' | 'desk' | 'tablet' | 'community' | 'air';
  title: string;
  description: string;
  meta?: string;
  span: '2' | '3' | '4';
}

export const FEATURES: FeatureItem[] = [
  {
    id: 'shelf',
    title: 'Mulberry Shelf',
    description:
      'Filter instantly by Prof, subject, and resource type — standard textbooks, PYQs, atlases, practical books, and handwritten notes. Catch new drops on the spotlight carousel.',
    span: '4',
  },
  {
    id: 'comfort',
    title: '2 AM Eye Comfort',
    description:
      'Warm Sepia, Pitch OLED Black, custom warmth sliders, Circle-to-Snip diagrams, and full-text search.',
    span: '2',
  },
  {
    id: 'desk',
    title: 'Smart Study Desk',
    description:
      'Page-target session cards, 1-tap snoozing, and an organised offline shelf ready without mobile data.',
    span: '2',
  },
  {
    id: 'tablet',
    title: 'Tab Optimised',
    description:
      'True side-by-side dual-page book spread and adaptive navigation rails built for tablets and foldables.',
    span: '4',
  },
  {
    id: 'community',
    title: 'Community Powered',
    description:
      'Submit handwritten notes and PYQs directly from your phone to the Mulberry Cloud in seconds.',
    span: '3',
  },
  {
    id: 'air',
    title: 'Mulberry Air',
    description:
      'Built on the v5.0 foundation to stream your offline phone library to your laptop browser over Wi-Fi.',
    meta: 'Coming Soon',
    span: '3',
  },
];
