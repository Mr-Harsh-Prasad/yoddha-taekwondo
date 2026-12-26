import { SITE_CONFIG } from '@/config/site';

/**
 * Resolves the Google Maps directions URL using an explicit override if configured,
 * otherwise building a verified search URL from the exact academy address.
 */
export function getMapsDirectionsUrl(
  overrideUrl: string | null = SITE_CONFIG.mapsDirectionsUrl,
  address: string = SITE_CONFIG.address.full
): string {
  if (overrideUrl && overrideUrl.trim().length > 0) {
    return overrideUrl.trim();
  }
  const encoded = encodeURIComponent(address);
  return `https://www.google.com/maps/dir/?api=1&destination=${encoded}`;
}

export function getGoogleMapsSearchUrl(
  address: string = SITE_CONFIG.address.full
): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

export interface BeltProgressState {
  label: string;
  colorHex: string;
  index: number;
}

const BELT_STEPS: BeltProgressState[] = [
  { label: 'White', colorHex: '#FBF9F2', index: 1 },
  { label: 'Yellow', colorHex: '#F4E7A1', index: 2 },
  { label: 'Green', colorHex: '#9ED9BE', index: 3 },
  { label: 'Blue', colorHex: '#9BB8F2', index: 4 },
  { label: 'Red', colorHex: '#E98E9B', index: 5 },
  { label: 'Black', colorHex: '#A99BEA', index: 6 },
];

/**
 * Maps normalized scroll progress (0..1) to the active Taekwondo belt tier.
 */
export function getBeltProgressState(progress: number): BeltProgressState {
  const clamped = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  const idx = Math.min(BELT_STEPS.length - 1, Math.floor(clamped * BELT_STEPS.length));
  return BELT_STEPS[idx];
}

/**
 * Escapes `<` so inline JSON-LD cannot break out of its `<script>` element.
 */
export function serializeSafeJsonLd(payload: unknown): string {
  return JSON.stringify(payload).replace(/</g, '\\u003c');
}

export function buildAcademyJsonLd(baseUrl?: string | null) {
  const resolvedUrl =
    baseUrl && baseUrl.trim().length > 0
      ? baseUrl.replace(/\/$/, '')
      : SITE_CONFIG.siteUrl
        ? SITE_CONFIG.siteUrl.replace(/\/$/, '')
        : undefined;

  const sportsLocation: Record<string, unknown> = {
    '@type': 'SportsActivityLocation',
    name: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${SITE_CONFIG.address.venue}, ${SITE_CONFIG.address.street}`,
      addressLocality: SITE_CONFIG.address.city,
      addressRegion: SITE_CONFIG.address.state,
      postalCode: SITE_CONFIG.address.postalCode,
      addressCountry: SITE_CONFIG.address.countryCode,
    },
    sport: 'Taekwondo',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '16:00',
        closes: '18:30',
      },
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: SITE_CONFIG.rating.score.toFixed(1),
      bestRating: SITE_CONFIG.rating.maxScore.toFixed(1),
      reviewCount: SITE_CONFIG.rating.reviewCount,
    },
    hasMap: getMapsDirectionsUrl(),
  };

  if (resolvedUrl) {
    sportsLocation.url = resolvedUrl;
    sportsLocation.image = `${resolvedUrl}/images/dojo-hero-no-human.jpg`;
  }

  if (SITE_CONFIG.phone) {
    sportsLocation.telephone = SITE_CONFIG.phone;
  }

  const sameAs = [SITE_CONFIG.instagramUrl, SITE_CONFIG.facebookUrl].filter(
    (v): v is string => typeof v === 'string' && v.trim().length > 0
  );
  if (sameAs.length > 0) {
    sportsLocation.sameAs = sameAs;
  }

  const faqPage = {
    '@type': 'FAQPage',
    mainEntity: SITE_CONFIG.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [sportsLocation, faqPage],
  };
}




