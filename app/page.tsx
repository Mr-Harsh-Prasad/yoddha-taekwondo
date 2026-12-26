import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/config/site';

export const metadata: Metadata = {
  title: 'Yoddha Taekwondo Academy | Taekwondo Classes in Laheriasarai, Darbhanga',
  description: SITE_CONFIG.description,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: SITE_CONFIG.name,
    title: 'Yoddha Taekwondo Academy | Taekwondo Classes in Laheriasarai, Darbhanga',
    description: SITE_CONFIG.description,
  },
};

export default function HomePage() {
  return null;
}
