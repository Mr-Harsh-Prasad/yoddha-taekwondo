import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/config/site';

const description =
  'Explore Yoddha Taekwondo Academy programs, belt progression (White to Black), five Korean tenets, kick technique anatomy, and evening class flow in Darbhanga.';

export const metadata: Metadata = {
  title: 'Taekwondo Guide, Belts & Tenets',
  description,
  alternates: {
    canonical: '/taekwondo',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/taekwondo',
    siteName: SITE_CONFIG.name,
    title: 'Taekwondo Guide, Belts & Tenets | Yoddha Taekwondo Academy',
    description,
  },
};

export default function TaekwondoPage() {
  return null;
}
