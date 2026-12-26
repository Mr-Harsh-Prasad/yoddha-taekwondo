import { buildAcademyJsonLd, serializeSafeJsonLd } from '@/lib/site-utils';

/**
 * Server-rendered JSON-LD structured data for SportsActivityLocation + FAQPage.
 * Plain script tag guarantees immediate crawlability without next/script deferral.
 */
export default function AcademyJsonLd() {
  const payload = buildAcademyJsonLd(process.env.APP_URL || null);
  const safeJson = serializeSafeJsonLd(payload);

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJson }}
    />
  );
}




