export type Lang = "en" | "hi";

export interface Translations {
  // Navigation
  navTaekwondo: string;
  navYoddha: string;
  navBooking: string;

  // Categories
  catAll: string;
  catPrograms: string;
  catBelts: string;
  catTenets: string;
  catTechnique: string;
  catFlow: string;

  // Hero
  heroBadge: string;
  heroReviews: string;
  heroHeadline1: string;
  heroHeadline2: string;
  heroHeadline3: string;
  heroSubhead: string;
  heroCtaTrial: string;
  heroCtaWhatsApp: string;
  heroProgression: string;

  // Timings & venue
  timingsLabel: string;
  venueLabel: string;

  // Coach
  coachTitle: string;
  coachBio1: string;
  coachBio2: string;

  // Booking form
  bookingStudentName: string;
  bookingStudentNamePlaceholder: string;
  bookingAge: string;
  bookingAgePlaceholder: string;
  bookingPhone: string;
  bookingPhonePlaceholder: string;
  bookingParentName: string;
  bookingParentNamePlaceholder: string;
  bookingProgram: string;
  bookingProgramPlaceholder: string;
  bookingDate: string;
  bookingSession: string;
  bookingAdditionalMessage: string;
  bookingAdditionalMessagePlaceholder: string;
  bookingSundayWarning: string;
  bookingSubmit: string;
  bookingOpening: string;

  // Recommender
  recommenderTitle: string;
  recommenderAgeLabel: string;
  recommenderGoalLabel: string;
  recommenderAgeKids: string;
  recommenderAgeTeens: string;
  recommenderAgeAdults: string;
  recommenderGoalFundamentals: string;
  recommenderGoalSelfDefense: string;
  recommenderGoalFitness: string;
  recommenderGoalSparring: string;
  recommenderTrack: string;

  // Summary
  summaryTitle: string;
  summarySubtitle: string;
  summaryCalendar: string;
  summaryWhatsApp: string;
  summaryDate: string;

  // Info cards
  infoContact: string;
  infoTimings: string;
  infoLocation: string;

  // First-day checklist
  checklistTitle: string;
  checklistReady: string;
  checklistBookTrial: string;
  checklistItem1: string;
  checklistItem2: string;
  checklistItem3: string;
  checklistItem4: string;

  // Common
  commonReset: string;
  commonWhatsApp: string;
  commonDirections: string;
  commonAdmissionForm: string;
}

/** English dictionary (source of truth) */
export const EN: Translations = {
  navTaekwondo: "Taekwondo",
  navYoddha: "Yoddha",
  navBooking: "Booking",

  catAll: "All",
  catPrograms: "Programs",
  catBelts: "Belts",
  catTenets: "Tenets",
  catTechnique: "Technique",
  catFlow: "Class Flow",

  heroBadge: "Mon–Sat · 4:00 PM – 6:30 PM IST",
  heroReviews: "5.0 · 6 Reviews · Darbhanga",
  heroHeadline1: "Discipline",
  heroHeadline2: "Forged",
  heroHeadline3: "Every Evening",
  heroSubhead: "Traditional Taekwondo training for kids, teens, and adults at Polo Field Indoor Hall, Laheriasarai.",
  heroCtaTrial: "Book a Free Trial",
  heroCtaWhatsApp: "WhatsApp",
  heroProgression: "White → Black Belt Progression",

  timingsLabel: "Mon – Sat, 4:00 PM – 6:30 PM IST (Sunday Closed)",
  venueLabel: "Polo Field Indoor Hall, Laheriasarai",

  coachTitle: "Founder & Head Coach",
  coachBio1: "Kanhaiya leads evening training at Yoddha Taekwondo Academy with a disciplined focus on clean fundamentals, posture correction, and individual feedback so every student progresses safely.",
  coachBio2: "From kids building confidence and focus to teens and adults practicing controlled Kyorugi sparring and Poomsae forms, every session balances respect, fitness, and steady rank growth.",

  bookingStudentName: "Student's Full Name",
  bookingStudentNamePlaceholder: "e.g. Aarav Sharma",
  bookingAge: "Age",
  bookingAgePlaceholder: "e.g. 12",
  bookingPhone: "Contact Phone Number",
  bookingPhonePlaceholder: "+91 77008 39835",
  bookingParentName: "Parent / Guardian Name (optional)",
  bookingParentNamePlaceholder: "e.g. Mrs. Sharma",
  bookingProgram: "Program of Interest",
  bookingProgramPlaceholder: "Select a training program",
  bookingDate: "Preferred Visit Date",
  bookingSession: "Preferred Session",
  bookingAdditionalMessage: "Additional Message (optional)",
  bookingAdditionalMessagePlaceholder: "Anything else you'd like us to know?",
  bookingSundayWarning: "Closed on Sundays — please choose Mon–Sat.",
  bookingSubmit: "Send Trial Request on WhatsApp",
  bookingOpening: "Opening WhatsApp…",

  recommenderTitle: "Not sure which batch?",
  recommenderAgeLabel: "Step 1 · Age Group",
  recommenderGoalLabel: "Step 2 · Main Goal",
  recommenderAgeKids: "Kids (3–12)",
  recommenderAgeTeens: "Teens (13–17)",
  recommenderAgeAdults: "Adults (18+)",
  recommenderGoalFundamentals: "Fundamentals",
  recommenderGoalSelfDefense: "Self-Defense",
  recommenderGoalFitness: "Fitness",
  recommenderGoalSparring: "Sparring / Competition",
  recommenderTrack: "Recommended track:",

  summaryTitle: "Trial Request Sent",
  summarySubtitle: "WhatsApp opened with your details pre-filled. Just press Send on WhatsApp.",
  summaryCalendar: "Add Trial to Calendar (.ics)",
  summaryWhatsApp: "Open WhatsApp Again",
  summaryDate: "Trial date:",

  infoContact: "Contact",
  infoTimings: "Timings",
  infoLocation: "Location",

  checklistTitle: "For New Students",
  checklistReady: "You're ready for the mat!",
  checklistBookTrial: "Book a Trial",
  checklistItem1: "Comfortable athletic wear (track pants & T-shirt) — dobok can be arranged later",
  checklistItem2: "A personal water bottle and small towel",
  checklistItem3: "Arrive 10 minutes before 4:00 PM IST at Polo Field Indoor Hall",
  checklistItem4: "Open mind and willingness to train barefoot on the mats",

  commonReset: "Reset Progress",
  commonWhatsApp: "WhatsApp",
  commonDirections: "Directions",
  commonAdmissionForm: "Admission Form",
};

/** Hindi dictionary */
export const HI: Translations = {
  navTaekwondo: "ताइक्वांडो",
  navYoddha: "योद्धा",
  navBooking: "बुकिंग",

  catAll: "सभी",
  catPrograms: "कार्यक्रम",
  catBelts: "बेल्ट",
  catTenets: "सिद्धांत",
  catTechnique: "तकनीक",
  catFlow: "कक्षा प्रवाह",

  heroBadge: "सोम–शनि · शाम 4:00–6:30 बजे",
  heroReviews: "5.0 · 6 समीक्षाएँ · दरभंगा",
  heroHeadline1: "अनुशासन",
  heroHeadline2: "गढ़ा",
  heroHeadline3: "हर शाम",
  heroSubhead: "बच्चों, किशोरों और वयस्कों के लिए पोलो फील्ड इनडोर हॉल, लहेरियासराय में पारंपरिक ताइक्वांडो प्रशिक्षण।",
  heroCtaTrial: "फ्री ट्रायल बुक करें",
  heroCtaWhatsApp: "व्हाट्सएप",
  heroProgression: "सफेद से काला बेल्ट प्रगति",

  timingsLabel: "सोम–शनि, शाम 4:00–6:30 बजे (रविवार बंद)",
  venueLabel: "पोलो फील्ड इनडोर हॉल, लहेरियासराय",

  coachTitle: "संस्थापक एवं मुख्य कोच",
  coachBio1: "कन्हैया पोलो फील्ड इनडोर हॉल में शाम के प्रशिक्षण का नेतृत्व करते हैं, जिसमें स्वच्छ मूल बातें, मुद्रा सुधार, आयु-उपयुक्त गति और सुरक्षित स्पैरिंग प्रगति पर ध्यान केंद्रित किया जाता है।",
  coachBio2: "बच्चों में आत्मविश्वास और फोकस बनाने से लेकर किशोरों और वयस्कों तक नियंत्रित क्योरुगि स्पैरिंग और पोम्से रूपों का अभ्यास तक, प्रत्येक सत्र सम्मान, फिटनेस और स्थिर रैंक विकास को संतुलित करता है।",

  bookingStudentName: "छात्र का पूरा नाम",
  bookingStudentNamePlaceholder: "जैसे: आरव शर्मा",
  bookingAge: "आयु",
  bookingAgePlaceholder: "जैसे: 12",
  bookingPhone: "संपर्क फोन नंबर",
  bookingPhonePlaceholder: "+91 77008 39835",
  bookingParentName: "माता/पिता का नाम (वैकल्पिक)",
  bookingParentNamePlaceholder: "जैसे: श्रीमती शर्मा",
  bookingProgram: "रुचि का कार्यक्रम",
  bookingProgramPlaceholder: "एक प्रशिक्षण कार्यक्रम चुनें",
  bookingDate: "पसंदीदा विज़िट तिथि",
  bookingSession: "पसंदीदा सत्र",
  bookingAdditionalMessage: "अतिरिक्त संदेश (वैकल्पिक)",
  bookingAdditionalMessagePlaceholder: "क्या आप हमें और कुछ बताना चाहेंगे?",
  bookingSundayWarning: "रविवार बंद है — कृपया सोम–शनि चुनें।",
  bookingSubmit: "व्हाट्सएप पर ट्रायल अनुरोध भेजें",
  bookingOpening: "व्हाट्सएप खुल रहा है…",

  recommenderTitle: "क्या आप नहीं जानते कौन सा बैच?",
  recommenderAgeLabel: "चरण 1 · आयु समूह",
  recommenderGoalLabel: "चरण 2 · मुख्य उद्देश्य",
  recommenderAgeKids: "बच्चे (3–12)",
  recommenderAgeTeens: "किशोर (13–17)",
  recommenderAgeAdults: "वयस्क (18+)",
  recommenderGoalFundamentals: "मूल बातें",
  recommenderGoalSelfDefense: "आत्मरक्षा",
  recommenderGoalFitness: "फिटनेस",
  recommenderGoalSparring: "स्पैरिंग / प्रतियोगिता",
  recommenderTrack: "अनुशंसित ट्रैक:",

  summaryTitle: "ट्रायल अनुरोध भेजा गया",
  summarySubtitle: "आपके विवरण के साथ व्हाट्सएप खुल गया है। व्हाट्सएप पर भेजें दबाएं।",
  summaryCalendar: "ट्रायल कैलेंडर में जोड़ें (.ics)",
  summaryWhatsApp: "फिर से व्हाट्सएप खोलें",
  summaryDate: "ट्रायल तिथि:",

  infoContact: "संपर्क",
  infoTimings: "समय",
  infoLocation: "स्थान",

  checklistTitle: "नए छात्रों के लिए",
  checklistReady: "आप मैट के लिए तैयार हैं!",
  checklistBookTrial: "ट्रायल बुक करें",
  checklistItem1: "आरामदायक एथलेटिक पहनावा (ट्रैक पैंट और टी-शर्ट) — डोबोक बाद में व्यवस्थित किया जा सकता है",
  checklistItem2: "एक व्यक्तिगत पानी की बोतल और छोटा तौलिया",
  checklistItem3: "शाम 4:00 बजे IST से 10 मिनट पहले पोलो फील्ड इनडोर हॉल पहुंचें",
  checklistItem4: "मैट पर नंगे पैर प्रशिक्षण लेने का खुला मन और इच्छा",

  commonReset: "प्रगति रीसेट करें",
  commonWhatsApp: "व्हाट्सएप",
  commonDirections: "दिशा-निर्देश",
  commonAdmissionForm: "प्रवेश फॉर्म",
};

export const DICTIONARY: Record<Lang, Translations> = { en: EN, hi: HI };
