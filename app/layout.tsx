import type { Metadata, Viewport } from 'next';
import { DM_Sans, JetBrains_Mono, Oswald } from 'next/font/google';
import './globals.css';
import { SITE_CONFIG } from '@/config/site';
import AcademyJsonLd from '@/components/seo/AcademyJsonLd';
import { LanguageProvider } from '@/components/providers/LanguageProvider';
import { AppTabShell } from '@/components/shell/AppTabShell';

const oswald = Oswald({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-oswald',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const resolvedBaseUrl =
  process.env.APP_URL ||
  SITE_CONFIG.siteUrl ||
  'https://yoddha-taekwondo-academy.example';

export const metadata: Metadata = {
  metadataBase: new URL(resolvedBaseUrl),
  title: {
    default: 'Yoddha Taekwondo Academy | Taekwondo Classes in Laheriasarai, Darbhanga',
    template: '%s | Yoddha Taekwondo Academy',
  },
  description: SITE_CONFIG.description,
  keywords: [
    'Taekwondo classes Darbhanga',
    'Yoddha Taekwondo Academy',
    'Laheriasarai Taekwondo',
    'Polo Field Indoor Hall',
    'PWD Colony Darbhanga martial arts',
    'Self-defense classes Darbhanga',
    'Kids Taekwondo Bihar',
    'Kyorugi sparring Darbhanga',
    'Poomsae training Bihar',
    'Trial Taekwondo session Darbhanga',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: SITE_CONFIG.name,
    title: 'Yoddha Taekwondo Academy | Taekwondo Classes in Laheriasarai, Darbhanga',
    description: SITE_CONFIG.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yoddha Taekwondo Academy | Laheriasarai, Darbhanga',
    description: SITE_CONFIG.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: '#151422',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${oswald.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body
        className="bg-[#151422] text-[#FBF9F2] antialiased selection:bg-[#A99BEA] selection:text-[#151422]"
        suppressHydrationWarning
      >
        <AcademyJsonLd />
        <LanguageProvider>
          <AppTabShell />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}




