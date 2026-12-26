import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/config/site';

const description =
  'Enquire about a trial or training session at Yoddha Taekwondo Academy, Polo Field Indoor Hall, Laheriasarai, Darbhanga. Evening batches Mon–Sat, 4:00 PM – 6:30 PM IST.';

export const metadata: Metadata = {
  title: 'Book a Trial Session',
  description,
  alternates: {
    canonical: '/booking',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/booking',
    siteName: SITE_CONFIG.name,
    title: 'Book a Trial Session | Yoddha Taekwondo Academy',
    description,
  },
};

export default function BookingPage() {
  return null;
}
