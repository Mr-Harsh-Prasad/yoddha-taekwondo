export interface ProgramItem {
  id: string;
  index: string;
  title: string;
  shortTag: string;
  summary: string;
  overview: string;
  whatYouLearn: string[];
  idealFor: string;
  scheduleNote: string;
  bentoSpan: 'wide' | 'tall' | 'standard';
  image: string | null;
  imageAlt: string;
  beltFocus: string;
  accentHex: string;
}

export interface BeltStage {
  index: string;
  rank: string;
  subtitle: string;
  beltName: string;
  beltHex: string;
  beltStripeHex?: string;
  textOnBelt: 'dark' | 'light';
  glowHex: string;
  focus: string;
  description: string;
  pillars: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  imageAlt: string;
  aspect: 'portrait' | 'landscape' | 'square';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface DaySchedule {
  day: string;
  short: string;
  open: boolean;
  hours: string;
}

export interface TenetItem {
  index: string;
  korean: string;
  title: string;
  description: string;
}

export interface SessionStep {
  step: string;
  duration: string;
  title: string;
  description: string;
}

export interface CoachHighlight {
  id: string;
  role: string;
  title: string;
  summary: string;
  focus: string[];
}

export interface HighlightStat {
  value: string;
  label: string;
  detail: string;
}

export const SITE_CONFIG = {
  name: 'Yoddha Taekwondo Academy',
  shortName: 'Yoddha',
  tagline: 'Discipline forged every evening in Darbhanga.',
  description:
    'Taekwondo classes at Polo Field Indoor Hall, PWD Colony, Laheriasarai, Darbhanga, Bihar. Evening batches Mon–Sat, 4:00 PM – 6:30 PM covering self-defense, poomsae, kyorugi sparring, kids training, and structured belt grading.',
  address: {
    venue: 'Polo Field Indoor Hall',
    street: 'PWD Colony, Laheriasarai',
    city: 'Darbhanga',
    state: 'Bihar',
    postalCode: '846001',
    country: 'India',
    countryCode: 'IN',
    full: 'Polo Field Indoor Hall, PWD Colony, Laheriasarai, Darbhanga, Bihar 846001, India',
    short: 'Laheriasarai, Darbhanga · Polo Field Indoor Hall',
  },
  schedule: {
    timezone: 'Asia/Kolkata',
    daysLabel: 'Monday – Saturday',
    hoursLabel: '4:00 PM – 6:30 PM IST',
    closedLabel: 'Sunday Closed',
    startHour24: 16,
    startMinute: 0,
    endHour24: 18,
    endMinute: 30,
    weekly: [
      { day: 'Monday', short: 'MON', open: true, hours: '4:00 PM – 6:30 PM' },
      { day: 'Tuesday', short: 'TUE', open: true, hours: '4:00 PM – 6:30 PM' },
      { day: 'Wednesday', short: 'WED', open: true, hours: '4:00 PM – 6:30 PM' },
      { day: 'Thursday', short: 'THU', open: true, hours: '4:00 PM – 6:30 PM' },
      { day: 'Friday', short: 'FRI', open: true, hours: '4:00 PM – 6:30 PM' },
      { day: 'Saturday', short: 'SAT', open: true, hours: '4:00 PM – 6:30 PM' },
      { day: 'Sunday', short: 'SUN', open: false, hours: 'Closed' },
    ] satisfies DaySchedule[],
  },
  rating: {
    score: 5.0,
    maxScore: 5.0,
    reviewCount: 6,
    sourceLabel: 'Google Reviews',
  },
  /**
   * Coach WhatsApp number for trial / training session enquiries.
   * Populated here so the booking page and footer can reference it directly.
   */
  whatsappNumber: '+917700839835',
  whatsappUrl: null as string | null,
  phone: null as string | null,
  instagramUrl: null as string | null,
  facebookUrl: null as string | null,
  siteUrl: null as string | null,
  mapsDirectionsUrl: null as string | null,
  googleReviewsUrl: null as string | null,
  seoLastModified: '2026-12-26',
  programs: [
    {
      id: 'beginner-taekwondo',
      index: '01',
      title: 'Beginner Taekwondo Classes',
      shortTag: 'Foundations · Balance · Discipline',
      summary:
        'A structured starting ground covering core stances, crisp blocks, basic kicks, balance, coordination, and dojo discipline.',
      overview:
        'Designed for first-time learners stepping onto the mat without prior martial arts experience. Every session builds safe movement habits, body awareness, and consistent etiquette from day one.',
      whatYouLearn: [
        'Fundamental Taekwondo stances and weight transfer',
        'High, middle, and low defensive blocks with clean chambering',
        'Core front, roundhouse, and side kick mechanics',
        'Balance, footwork coordination, and listening discipline',
      ],
      idealFor: 'New students of school, college, and adult age groups building a clean foundation.',
      scheduleNote: 'Evening batch · Monday – Saturday, 4:00 PM – 6:30 PM IST at Polo Field Indoor Hall.',
      bentoSpan: 'wide',
      image: '/images/gallery-poomsae.jpg',
      imageAlt: 'Taekwondo practitioner demonstrating a crisp low block foundation stance',
      beltFocus: 'White to Yellow Belt Foundations',
      accentHex: '#FBF9F2',
    },
    {
      id: 'kids-teens-training',
      index: '02',
      title: 'Kids & Teens Taekwondo Training',
      shortTag: 'Focus · Confidence · Respect',
      summary:
        'Engaging evening sessions that channel energy into fitness, classroom focus, confidence, flexibility, and everyday respect.',
      overview:
        'Structured drills keep younger practitioners active and attentive while reinforcing respect for instructors, training partners, and personal responsibility inside and outside the hall.',
      whatYouLearn: [
        'Age-appropriate agility, posture, and full-body flexibility',
        'Listening drills that sharpen concentration and memory',
        'Respectful dojo etiquette and steady self-confidence',
        'Foundational kicking and coordination through progressive partner work',
      ],
      idealFor: 'Children and teenagers in Darbhanga seeking active evening discipline and posture.',
      scheduleNote: 'Monday – Saturday, 4:00 PM – 6:30 PM IST. Parents may visit during evening hours to inquire.',
      bentoSpan: 'standard',
      image: '/images/mat-light-architecture.jpg',
      imageAlt: 'Training mats ready for evening kids and teens Taekwondo sessions',
      beltFocus: 'Progressive Youth Ranks',
      accentHex: '#A99BEA',
    },
    {
      id: 'self-defense',
      index: '03',
      title: 'Self-Defense Classes',
      shortTag: 'Awareness · Escapes · Practical Drills',
      summary:
        'Practical personal safety training focused on situational awareness, wrist and grip escapes, defensive blocks, and calm response.',
      overview:
        'Beyond sport kicks, students rehearse realistic defensive habits emphasizing posture, distance management, decisive movement, and creating safe separation quickly.',
      whatYouLearn: [
        'Situational awareness, verbal boundaries, and safe stance distance',
        'Practical wrist-grab and common hold escapes',
        'Reflexive forearm blocks and deflecting angles',
        'Controlled partner response drills built for clarity under pressure',
      ],
      idealFor: 'Students, teens, and adults looking for practical confidence and personal safety skills.',
      scheduleNote: 'Integrated across evening sessions, Monday – Saturday, 4:00 PM – 6:30 PM IST.',
      bentoSpan: 'tall',
      image: '/images/manifesto-dobok.jpg',
      imageAlt: 'Heavyweight white dobok and tied black belt detail in dramatic studio lighting',
      beltFocus: 'All Belt Levels',
      accentHex: '#F4E7A1',
    },
    {
      id: 'kyorugi-sparring',
      index: '04',
      title: 'Kyorugi (Sparring) & Competition Prep',
      shortTag: 'Footwork · Timing · Protective Gear',
      summary:
        'Controlled sparring preparation sharpening footwork, distance timing, ring conditioning, and safe execution with protective gear.',
      overview:
        'Structured sparring drills introduce students to reading an opponent, managing breathing between rounds, and staying composed while wearing appropriate protective equipment.',
      whatYouLearn: [
        'Bounce rhythm, angling, and lateral ring footwork',
        'Attack-counter timing and distance control',
        'Round-based stamina and ring conditioning',
        'Supervised sparring etiquette using proper protective gear',
      ],
      idealFor: 'Progressing students preparing for controlled sparring sessions and competitive formats.',
      scheduleNote: 'Scheduled during evening batches at Polo Field Indoor Hall with supervised partner drills.',
      bentoSpan: 'wide',
      image: '/images/gallery-sparring.jpg',
      imageAlt: 'Two Taekwondo athletes in protective sparring gear positioned in alert stances',
      beltFocus: 'Green to Black Belt Prep',
      accentHex: '#A99BEA',
    },
    {
      id: 'poomsae-forms',
      index: '05',
      title: 'Poomsae (Forms) Training',
      shortTag: 'Precision · Posture · Breathing',
      summary:
        'Choreographed martial art patterns developing razor-sharp precision, grounded posture, rhythmic breathing, and balance sequences.',
      overview:
        'Poomsae connects every stance, block, and kick into flowing sequences that train stillness of mind, exact joint alignment, and controlled energy from start to finish.',
      whatYouLearn: [
        'Accurate linework, angles, and directional transitions',
        'Grounded posture and snap at every finish point',
        'Rhythmic breathing linked with speed and stillness',
        'Complete form memorization from beginner patterns upward',
      ],
      idealFor: 'Practitioners refining technique quality, symmetry, and belt-grading readiness.',
      scheduleNote: 'Practiced weekly during the 4:00 PM – 6:30 PM IST evening batch.',
      bentoSpan: 'standard',
      image: '/images/action-scrub.jpg',
      imageAlt: 'Taekwondo practitioner holding an extended side kick in controlled form',
      beltFocus: 'Yellow to Black Belt Patterns',
      accentHex: '#A99BEA',
    },
    {
      id: 'belt-grading',
      index: '06',
      title: 'Belt Grading & Progression',
      shortTag: 'Structured Rank Advancement',
      summary:
        'Clear, step-by-step rank preparation guiding students honestly from beginner white belt foundations through higher belt tiers.',
      overview:
        'Advancement is earned through attendance, technical precision, discipline, and composure. Students know what is expected before moving up through each colored belt stage.',
      whatYouLearn: [
        'Rank-specific syllabus drills covering kicks, blocks, and stances',
        'Form demonstrations evaluated for posture and control',
        'Sparring and self-defense expectations matched to belt level',
        'Consistent habit-building between grading milestones',
      ],
      idealFor: 'Committed students tracking long-term martial arts growth and milestone discipline.',
      scheduleNote: 'Ongoing evening preparation Mon–Sat; visit the hall to discuss the grading pathway.',
      bentoSpan: 'standard',
      image: '/images/belt-ribbon-macro.jpg',
      imageAlt: 'Woven Taekwondo rank belts from white through black',
      beltFocus: 'White → Black Progression',
      accentHex: '#F4E7A1',
    },
    {
      id: 'fitness-agility',
      index: '07',
      title: 'Fitness, Agility & Flexibility Conditioning',
      shortTag: 'Mobility · Core · Stamina',
      summary:
        'Athletic warm-ups, joint mobility, core strength, and stamina blocks built to support clean, injury-free Taekwondo movement.',
      overview:
        'Every evening session opens and closes with purposeful conditioning so students develop hip mobility, hamstring length, reactive speed, and resilient cardiovascular stamina.',
      whatYouLearn: [
        'Dynamic joint warm-ups and safe stretching sequences',
        'Hip mobility and balance work for cleaner high kicks',
        'Bodyweight core stability and explosive footwork drills',
        'Progressive stamina intervals for sustained evening energy',
      ],
      idealFor: 'Anyone wanting martial-arts-driven athleticism, flexibility, and consistent stamina.',
      scheduleNote: 'Built into Monday – Saturday evening training, 4:00 PM – 6:30 PM IST.',
      bentoSpan: 'wide',
      image: '/images/gallery-hall.jpg',
      imageAlt: 'Indoor training hall prepared with mats for evening agility and conditioning work',
      beltFocus: 'All Fitness Levels',
      accentHex: '#B9B4CE',
    },
  ] satisfies ProgramItem[],
  beltJourney: [
    {
      index: '01',
      rank: 'White',
      subtitle: 'Beginner',
      beltName: 'White Belt',
      beltHex: '#FBF9F2',
      textOnBelt: 'dark',
      glowHex: 'rgba(251, 249, 242, 0.16)',
      focus: 'Openness & First Stances',
      description:
        'A clean slate. Learn how to bow, breathe, stand balanced, and execute fundamental blocks and front kicks with patience and respect.',
      pillars: ['Core Stances', 'Basic Blocks', 'Hall Etiquette'],
    },
    {
      index: '02',
      rank: 'Yellow',
      subtitle: 'Foundation',
      beltName: 'Yellow Belt',
      beltHex: '#F4E7A1',
      textOnBelt: 'dark',
      glowHex: 'rgba(244, 231, 161, 0.2)',
      focus: 'First Roots & Coordination',
      description:
        'Early roots take hold. Connect stance transitions with clean chambering, foundational roundhouse kicks, and opening poomsae rhythms.',
      pillars: ['Kick Mechanics', 'Intro Forms', 'Steady Balance'],
    },
    {
      index: '03',
      rank: 'Green',
      subtitle: 'Growth',
      beltName: 'Green Belt',
      beltHex: '#9ED9BE',
      textOnBelt: 'dark',
      glowHex: 'rgba(158, 217, 190, 0.2)',
      focus: 'Momentum & Mobility',
      description:
        'Technique begins to grow upward. Build deeper flexibility, sharper hip rotation, practical grip escapes, and controlled partner distance.',
      pillars: ['Hip Pivot', 'Self-Defense', 'Stamina Drills'],
    },
    {
      index: '04',
      rank: 'Blue',
      subtitle: 'Focus',
      beltName: 'Blue Belt',
      beltHex: '#9BB8F2',
      textOnBelt: 'dark',
      glowHex: 'rgba(155, 184, 242, 0.22)',
      focus: 'Direction & Timing',
      description:
        'Eyes lift toward the sky. Sharpen footwork angles, structured kyorugi timing in protective gear, and multi-direction form precision.',
      pillars: ['Ring Footwork', 'Timing Drills', 'Form Precision'],
    },
    {
      index: '05',
      rank: 'Red',
      subtitle: 'Control',
      beltName: 'Red Belt',
      beltHex: '#E98E9B',
      textOnBelt: 'dark',
      glowHex: 'rgba(233, 142, 155, 0.22)',
      focus: 'Power Under Restraint',
      description:
        'Intensity meets caution. Combine explosive kicking speed with calm judgment, decisive self-defense responses, and crisp full-sequence control.',
      pillars: ['Controlled Power', 'Composure', 'Advanced Forms'],
    },
    {
      index: '06',
      rank: 'Black',
      subtitle: 'Mastery',
      beltName: 'Black Belt',
      beltHex: '#151422',
      beltStripeHex: '#A99BEA',
      textOnBelt: 'light',
      glowHex: 'rgba(169, 155, 234, 0.24)',
      focus: 'The True Beginning',
      description:
        'Not a finish line, but quiet mastery of fundamentals. Deepen precision, teaching composure, endurance, and everyday discipline.',
      pillars: ['Refined Craft', 'Mental Stillness', 'Lifelong Practice'],
    },
  ] satisfies BeltStage[],
  gallery: [
    {
      id: 'gallery-01',
      title: 'Evening Hall Light Shaft',
      category: 'Dojo Architecture',
      caption: 'Late-afternoon light cuts across interlocking mats before the 4:00 PM evening batch.',
      image: '/images/dojo-hero-no-human.jpg',
      imageAlt: 'Empty Taekwondo training hall lit by a sharp spotlight beam and soft violet wall glow',
      aspect: 'landscape',
    },
    {
      id: 'gallery-02',
      title: 'Low Block Precision',
      category: 'Poomsae Study',
      caption: 'Stillness, aligned shoulders, and grounded weight transfer inside a quiet training space.',
      image: '/images/gallery-poomsae.jpg',
      imageAlt: 'Taekwondo practitioner executing a precise low block stance in evening window light',
      aspect: 'portrait',
    },
    {
      id: 'gallery-03',
      title: 'Rank Progression Belts',
      category: 'Belt Progression',
      caption: 'Woven white, coloured, and black cotton belts marking earned discipline on the mat.',
      image: '/images/belt-ribbon-macro.jpg',
      imageAlt: 'White, coloured, and black woven Taekwondo belts drifting in mid-air',
      aspect: 'landscape',
    },
    {
      id: 'gallery-04',
      title: 'Dobok & Tied Belt',
      category: 'Tradition',
      caption: 'Heavyweight cotton texture and the discipline of tying a clean knot before stepping on the mat.',
      image: '/images/manifesto-dobok.jpg',
      imageAlt: 'Macro photograph of white Taekwondo dobok collar and tied black belt',
      aspect: 'portrait',
    },
    {
      id: 'gallery-05',
      title: 'Extended Side Kick',
      category: 'Technique Study',
      caption: 'Full hip alignment and controlled balance held cleanly across the mat.',
      image: '/images/action-scrub.jpg',
      imageAlt: 'Taekwondo athlete in a white dobok and black belt holding an extended side kick',
      aspect: 'landscape',
    },
    {
      id: 'gallery-06',
      title: 'Mat Grain & Afternoon Light',
      category: 'Training Environment',
      caption: 'Textured dark interlocking floor mats prepared before evening training begins.',
      image: '/images/mat-light-architecture.jpg',
      imageAlt: 'Low-angle shot across dark interlocking Taekwondo mats in afternoon light',
      aspect: 'landscape',
    },
  ] satisfies GalleryItem[],
  highlights: [
    {
      value: '5.0 / 5',
      label: 'Google Reviews',
      detail: 'Top-rated local training environment in Laheriasarai.',
    },
    {
      value: '07',
      label: 'Training Tracks',
      detail: 'Beginners, kids & teens, self-defense, sparring, poomsae & fitness.',
    },
    {
      value: '6 Days',
      label: 'Mon – Sat Batches',
      detail: 'Consistent evening schedule from 4:00 PM to 6:30 PM IST.',
    },
    {
      value: 'All Ages',
      label: 'White to Black',
      detail: 'Structured progression designed for first-time learners and athletes.',
    },
  ] satisfies HighlightStat[],
  tenets: [
    {
      index: '01',
      korean: 'Ye Ui · 예의',
      title: 'Courtesy',
      description: 'Respect for instructors, training partners, and the hall — built through bowing, listening, and humility.',
    },
    {
      index: '02',
      korean: 'Yom Chi · 염치',
      title: 'Integrity',
      description: 'Doing what is right on and off the mat, owning mistakes honestly, and training without shortcuts.',
    },
    {
      index: '03',
      korean: 'In Nae · 인내',
      title: 'Perseverance',
      description: 'Showing up consistently evening after evening, especially when stances and kicks feel challenging.',
    },
    {
      index: '04',
      korean: 'Guk Gi · 극기',
      title: 'Self-Control',
      description: 'Restraint over temper, power, and emotion — protecting partners during drills and sparring.',
    },
    {
      index: '05',
      korean: 'Baekjul Boolgool · 백절불굴',
      title: 'Indomitable Spirit',
      description: 'Quiet courage to keep standing tall, face setbacks calmly, and grow stronger through discipline.',
    },
  ] satisfies TenetItem[],
  sessionFlow: [
    {
      step: '01',
      duration: '15 Min',
      title: 'Bow-In & Dynamic Warm-Up',
      description: 'Line up by rank, greet the hall, raise heart rate, and mobilize hips, ankles, and shoulders safely.',
    },
    {
      step: '02',
      duration: '30 Min',
      title: 'Stances, Footwork & Basics',
      description: 'Crisp blocking angles, chambered kicking mechanics, balance drills, and clean weight transfer.',
    },
    {
      step: '03',
      duration: '45 Min',
      title: 'Forms, Pad Work & Sparring',
      description: 'Focused rotation across Poomsae patterns, target kicks, self-defense escapes, or protected Kyorugi drills.',
    },
    {
      step: '04',
      duration: '15 Min',
      title: 'Flexibility & Bow-Out',
      description: 'Guided hamstring and hip stretching, controlled breathing, quick feedback, and respectful dismissal.',
    },
  ] satisfies SessionStep[],
  coaches: [
    {
      id: 'head-instruction',
      role: 'Lead Instruction',
      title: 'Structured Floor Coaching',
      summary:
        'Sessions are led with close attention to safe technique, posture correction, age-appropriate pacing, and steady discipline rather than rushed routines.',
      focus: ['Clean Fundamentals', 'Individual Feedback', 'Safe Progression'],
    },
    {
      id: 'sparring-supervision',
      role: 'Kyorugi & Safety',
      title: 'Controlled Sparring Guidance',
      summary:
        'Partner drills and sparring rounds emphasize distance control, timing, composure, and proper protective equipment at every stage.',
      focus: ['Protective Gear', 'Timing & Footwork', 'Calm Composure'],
    },
    {
      id: 'youth-mentorship',
      role: 'Kids & Teens',
      title: 'Respect & Focus Mentorship',
      summary:
        'Younger students are guided to channel energy positively—building listening habits, confidence, physical coordination, and everyday respect.',
      focus: ['Discipline Habits', 'Parent Transparency', 'Confidence Building'],
    },
  ] satisfies CoachHighlight[],
  firstDayChecklist: [
    'Comfortable athletic wear (track pants & T-shirt) — dobok can be arranged later',
    'A personal water bottle and small towel',
    'Arrive 10 minutes before 4:00 PM IST to settle in at Polo Field Indoor Hall',
    'Open mind and willingness to train barefoot on the mats',
  ],
  faqs: [
    {
      id: 'beginner-readiness',
      question: 'Can complete beginners join Yoddha Taekwondo Academy?',
      answer:
        'Yes. Beginner Taekwondo classes are built for first-time learners with no prior martial arts background. Sessions start with foundational stances, blocks, basic kicks, balance, coordination, and dojo discipline at a safe, steady pace.',
    },
    {
      id: 'batch-timings',
      question: 'What are the evening batch timings?',
      answer:
        'Training runs Monday through Saturday from 4:00 PM to 6:30 PM IST. The academy is closed on Sundays.',
    },
    {
      id: 'location-landmark',
      question: 'Where is the academy located inside Laheriasarai, Darbhanga?',
      answer:
        'Yoddha Taekwondo Academy trains at Polo Field Indoor Hall, PWD Colony, Laheriasarai, Darbhanga, Bihar 846001, India. Use the directions link on this page to navigate directly to the hall.',
    },
    {
      id: 'sparring-safety',
      question: 'How is sparring (kyorugi) safety managed during training?',
      answer:
        'Kyorugi sparring preparation emphasizes footwork, distance timing, ring conditioning, and controlled drills. Protective gear is used during sparring sessions, and beginners focus on fundamentals and control before advancing into contact work.',
    },
    {
      id: 'belt-progression',
      question: 'How does belt grading and progression work?',
      answer:
        'Students follow a structured rank pathway starting from White Belt foundations and progressing upward through Yellow, Green, Blue, Red, and Black Belt tiers based on consistent practice, form accuracy, discipline, and readiness.',
    },
    {
      id: 'how-to-inquire',
      question: 'How can parents or students visit and inquire about joining?',
      answer:
        'You are welcome to visit Polo Field Indoor Hall in person during evening training hours, Monday to Saturday between 4:00 PM and 6:30 PM IST, to observe the environment and inquire directly about batch details.',
    },
  ] satisfies FaqItem[],
  anatomyStages: [
    {
      id: 'stance',
      index: '01',
      label: 'Stance',
      threshold: 0.1,
      headline: 'Rooted before motion.',
      detail: 'Weight balanced across the mat creates the silent base behind every sharp technique.',
      focus: 'Weight Distribution',
      cue: 'Feet shoulder-width · Knees soft · Spine tall',
    },
    {
      id: 'pivot',
      index: '02',
      label: 'Pivot',
      threshold: 0.34,
      headline: 'Torque through the hips.',
      detail: 'The supporting foot rotates cleanly so power travels smoothly from floor to core.',
      focus: 'Hip Pivot',
      cue: 'Supporting foot turns · Hips lead · Core braced',
    },
    {
      id: 'impact',
      index: '03',
      label: 'Impact',
      threshold: 0.58,
      headline: 'Speed meets alignment.',
      detail: 'Breath locks on extension, focusing precision, timing, and disciplined reach at peak line.',
      focus: 'Extension Line',
      cue: 'Kick past the line · Hook through target · Exhale at contact',
    },
    {
      id: 'control',
      index: '04',
      label: 'Control',
      threshold: 0.8,
      headline: 'Snap back to readiness.',
      detail: 'Re-chambering immediately proves mastery—balance recovered before the foot touches down.',
      focus: 'Re-chamber',
      cue: 'Snap back to chamber · Eyes on target · Land balanced',
    },
  ],
} as const;




