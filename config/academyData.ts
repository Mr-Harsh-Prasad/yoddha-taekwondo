import { SITE_CONFIG, type CoachHighlight } from '@/config/site';

export interface CoachAchievement {
  id: string;
  year: string;
  title: string;
  event: string;
  level: string;
  note: string | null;
}

export interface AcademyInfo {
  instagramUrl: string | null;
  instagramHandle: string | null;
}

export interface CoachProfile {
  name: string | null;
  monogram: string;
  role: string;
  beltRank: string | null;
  experienceYears: string | null;
  photoUrl: string | null;
  instagramUrl: string | null;
  instagramHandle: string | null;
  shortBio: string;
  fullBio: string[];
  certifications: string[];
  specialties: string[];
  highlights: readonly CoachHighlight[];
}

export interface AffiliationItem {
  id: string;
  shortCode: string;
  name: string | null;
  level: string;
  affiliationId: string | null;
  logoUrl: string | null;
  statusLabel: string;
  note: string;
}

/**
 * Single source of truth for coach credentials, achievements, affiliations,
 * and optional downloadable brochure PDF link.
 *
 * Fill in any `null` fields below to replace the neutral monogram / placeholder cards.
 */
export const academyData = {
  /** Academy social links (leave `null` for clean neutral state). */
  academyInfo: {
    instagramUrl: null as string | null,
    instagramHandle: null as string | null,
  } satisfies AcademyInfo,

  /** Optional PDF brochure / syllabus URL (e.g. '/docs/yoddha-brochure.pdf' or external link). */
  brochurePdfUrl: null as string | null,
  brochurePdfLabel: 'Academy Brochure (PDF)',

  coachProfile: {
    name: null as string | null,
    monogram: 'YT',
    role: 'Head Coach & Lead Instructor',
    beltRank: null as string | null,
    experienceYears: null as string | null,
    photoUrl: null as string | null,
    instagramUrl: null as string | null,
    instagramHandle: null as string | null,
    shortBio:
      'Evening training at Polo Field Indoor Hall is led with close attention to safe technique, posture correction, age-appropriate pacing, and steady discipline.',
    fullBio: [
      'Sessions are structured around clean fundamentals, individual feedback, and safe rank progression rather than rushed routines.',
      'Partner drills and Kyorugi sparring rounds emphasize distance control, timing, composure, and proper protective equipment at every stage.',
      'Younger students are guided to channel energy positively—building listening habits, confidence, physical coordination, and everyday respect.',
    ],
    certifications: [],
    specialties: [
      'Clean Fundamentals',
      'Individual Feedback',
      'Safe Progression',
      'Kyorugi & Safety',
      'Kids & Teens Mentorship',
    ],
    highlights: SITE_CONFIG.coaches,
  } satisfies CoachProfile,

  /**
   * Add verified coach competition/coaching achievements here.
   * Empty array renders clean neutral placeholder slots (no fabricated medals).
   */
  coachAchievements: [] as CoachAchievement[],

  /**
   * Add verified federation / association affiliations here.
   * Neutral monogram cards are rendered until `name` / `logoUrl` are populated.
   */
  affiliations: [
    {
      id: 'national-federation',
      shortCode: 'NF',
      name: null,
      level: 'National Body',
      affiliationId: null,
      logoUrl: null,
      statusLabel: 'Details to be added',
      note: 'Fill in official national Taekwondo federation recognition.',
    },
    {
      id: 'state-association',
      shortCode: 'SA',
      name: null,
      level: 'State Association',
      affiliationId: null,
      logoUrl: null,
      statusLabel: 'Details to be added',
      note: 'Fill in Bihar state Taekwondo association affiliation.',
    },
    {
      id: 'district-association',
      shortCode: 'DA',
      name: null,
      level: 'District Association',
      affiliationId: null,
      logoUrl: null,
      statusLabel: 'Details to be added',
      note: 'Fill in Darbhanga district association details.',
    },
    {
      id: 'certification-body',
      shortCode: 'CB',
      name: null,
      level: 'Grading & Certification',
      affiliationId: null,
      logoUrl: null,
      statusLabel: 'Details to be added',
      note: 'Fill in belt grading / certification authority details.',
    },
  ] satisfies AffiliationItem[],
};
