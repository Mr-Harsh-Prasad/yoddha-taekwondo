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
    instagramUrl: 'https://www.instagram.com/yoddha_taekwondo_academy_03',
    instagramHandle: '@yoddha_taekwondo_academy_03',
  } satisfies AcademyInfo,

  /** Official admission form PDF stored in `public/admission-form/`. */
  admissionFormPdfUrl: '/admission-form/yoddha-admission-form.pdf',
  admissionFormPdfLabel: 'Admission Form (PDF)',
  admissionFormDownloadName: 'Yoddha-Taekwondo-Admission-Form.pdf',

  /** Optional PDF brochure / syllabus URL (e.g. '/docs/yoddha-brochure.pdf' or external link). */
  brochurePdfUrl: null as string | null,
  brochurePdfLabel: 'Academy Brochure (PDF)',

  coachProfile: {
    name: 'Kanhaiya Khandelwal',
    monogram: 'KK',
    role: 'Founder & Head Coach',
    beltRank: 'Black Belt',
    experienceYears: null as string | null,
    photoUrl: '/images/coach-profile.png',
    instagramUrl: 'https://www.instagram.com/kanhaiya_tkd_03/',
    instagramHandle: '@kanhaiya_tkd_03',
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
      name: 'Darbhanga Taekwondo Association',
      level: 'District Association',
      affiliationId: 'DA-2026-001',
      logoUrl: null,
      statusLabel: 'Approved',
      note: 'Officially approved by the Darbhanga District Taekwondo Association.',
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
