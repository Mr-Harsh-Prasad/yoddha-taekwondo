'use client';

import { useCallback, useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Send,
  Phone,
  MapPin,
  Clock,
  AlertCircle,
  X,
  Download,
  Calendar,
  User,
  Shield,
  Zap,
  ChevronDown,
  ChevronRight,
} from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { DICTIONARY } from '@/config/translations';

interface FormData {
  studentName: string;
  parentName: string;
  age: string;
  phone: string;
  program: string;
  preferredDate: string;
  preferredSession: string;
  additionalMessage: string;
}

interface FormErrors {
  studentName?: string;
  age?: string;
  phone?: string;
  program?: string;
  preferredDate?: string;
  preferredSession?: string;
  additionalMessage?: string;
}

const PROGRAMS = SITE_CONFIG.programs.map((p) => ({
  value: p.id,
  label: p.title,
}));

const SESSIONS = [
  { value: 'evening-4pm', label: 'Evening Session · 4:00 PM – 5:00 PM IST', start: '16:00', end: '17:00' },
  { value: 'evening-5pm', label: 'Evening Session · 5:00 PM – 6:00 PM IST', start: '17:00', end: '18:00' },
  { value: 'evening-6pm', label: 'Evening Session · 6:00 PM – 6:30 PM IST', start: '18:00', end: '18:30' },
];

const RECOMMENDATION_MAP: Record<string, Record<string, string>> = {
  kids: {
    fundamentals: 'kids-teens-training',
    'self-defense': 'self-defense',
    fitness: 'kids-teens-training',
    sparring: 'kids-teens-training',
  },
  teens: {
    fundamentals: 'beginner-taekwondo',
    'self-defense': 'self-defense',
    fitness: 'fitness-agility',
    sparring: 'kyorugi-sparring',
  },
  adults: {
    fundamentals: 'beginner-taekwondo',
    'self-defense': 'self-defense',
    fitness: 'fitness-agility',
    sparring: 'kyorugi-sparring',
  },
};

function getNextSixDays(): Array<{ day: string; date: string; iso: string }> {
  const days: Array<{ day: string; date: string; iso: string }> = [];
  const now = new Date();
  const istOffset = 5.5 * 60 * 60 * 1000;
  let d = new Date(now.getTime() + istOffset);
  d.setUTCHours(0, 0, 0, 0);

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  while (days.length < 6) {
    const dayIndex = d.getUTCDay();
    if (dayIndex !== 0) {
      days.push({
        day: dayNames[dayIndex],
        date: d.getUTCDate().toString(),
        iso: d.toISOString().slice(0, 10),
      });
    }
    d = new Date(d.getTime() + 24 * 60 * 60 * 1000);
  }
  return days;
}

function isSundayISO(isoDate: string): boolean {
  const d = new Date(isoDate + 'T00:00:00Z');
  return d.getUTCDay() === 0;
}

function formatWhatsAppMessage(form: FormData): string {
  const lines: string[] = [
    'Hello Yoddha Taekwondo Academy!',
    '',
    'I would like to enquire about a trial/training session.',
    '',
    `Student Name: ${form.studentName.trim()}`,
  ];

  if (form.parentName.trim()) {
    lines.push(`Parent/Guardian: ${form.parentName.trim()}`);
  }

  lines.push(
    `Age: ${form.age}`,
    `Phone: ${form.phone}`,
    `Program: ${form.program}`,
    `Preferred Date: ${form.preferredDate}`,
    `Preferred Session: ${form.preferredSession}`
  );

  if (form.additionalMessage.trim()) {
    lines.push('', `Additional Message: ${form.additionalMessage.trim()}`);
  }

  lines.push('', 'Please contact me regarding the next steps.');

  return lines.join('\n');
}

function downloadICSTrial(dateISO: string, sessionValue: string): void {
  if (typeof window === 'undefined' || !window.Blob || !window.URL) return;
  const session = SESSIONS.find((s) => s.value === sessionValue);
  if (!session) return;

  const [startH, startM] = session.start.split(':').map(Number);
  const [endH, endM] = session.end.split(':').map(Number);
  const [y, m, d] = dateISO.split('-').map(Number);

  const now = new Date();
  const stamp = now
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}Z$/, 'Z');

  const dateCompact = dateISO.replace(/-/g, '');

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Yoddha Taekwondo Academy//Trial Session//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VTIMEZONE',
    'TZID:Asia/Kolkata',
    'X-LIC-LOCATION:Asia/Kolkata',
    'BEGIN:STANDARD',
    'TZOFFSETFROM:+0530',
    'TZOFFSETTO:+0530',
    'TZNAME:IST',
    'DTSTART:19700101T000000',
    'END:STANDARD',
    'END:VTIMEZONE',
    'BEGIN:VEVENT',
    'UID:yoddha-trial-' + dateISO + '@yoddha.academy',
    'DTSTAMP:' + stamp,
    'DTSTART;TZID=Asia/Kolkata:' +
      dateCompact +
      'T' +
      String(startH).padStart(2, '0') +
      String(startM).padStart(2, '0') +
      '00',
    'DTEND;TZID=Asia/Kolkata:' +
      dateCompact +
      'T' +
      String(endH).padStart(2, '0') +
      String(endM).padStart(2, '0') +
      '00',
    'SUMMARY:Yoddha Taekwondo Academy — Trial Session',
    'LOCATION:Polo Field Indoor Hall, PWD Colony, Laheriasarai, Darbhanga, Bihar 846001, India',
    'DESCRIPTION:Free trial session at Yoddha Taekwondo Academy. Evening batch · Mon–Sat 4:00–6:30 PM IST. WhatsApp: +917700839835',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Yoddha-Trial-Session-' + dateISO + '.ics';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

interface BookingFormProps {
  whatsappConfigured: boolean;
}

export default function BookingForm({ whatsappConfigured }: BookingFormProps) {
  const [form, setForm] = useState<FormData>({
    studentName: '',
    parentName: '',
    age: '',
    phone: '',
    program: '',
    preferredDate: '',
    preferredSession: '',
    additionalMessage: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  type SubmitStatus = 'idle' | 'opening' | 'error' | 'sent';
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const formRef = useRef<HTMLFormElement>(null);

  // WhatsApp fallback so the submit button is never wrongly disabled
  const whatsappNumber = SITE_CONFIG.whatsappNumber || '+917700839835';
  const whatsappClean = whatsappNumber.replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${whatsappClean}`;

  // New feature state
  const [recommendedProgram, setRecommendedProgram] = useState<string | null>(null);
  const [recommenderOpen, setRecommenderOpen] = useState(false);
  const [ageGroup, setAgeGroup] = useState<string | null>(null);
  const [goal, setGoal] = useState<string | null>(null);
  const [showSummary, setShowSummary] = useState(false);
  const [dateError, setDateError] = useState<string | null>(null);
  const nextSixDays =
    typeof window !== 'undefined' ? getNextSixDays() : [];

  const { lang } = useLanguage();
  const t = DICTIONARY[lang];

  const AGE_GROUPS = [
    { id: 'kids', label: t.recommenderAgeKids },
    { id: 'teens', label: t.recommenderAgeTeens },
    { id: 'adults', label: t.recommenderAgeAdults },
  ];

  const GOALS = [
    { id: 'fundamentals', label: t.recommenderGoalFundamentals },
    { id: 'self-defense', label: t.recommenderGoalSelfDefense },
    { id: 'fitness', label: t.recommenderGoalFitness },
    { id: 'sparring', label: t.recommenderGoalSparring },
  ];

  const handleChange = (key: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key as keyof FormErrors]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key as keyof FormErrors];
        return next;
      });
    }
    if (key === 'preferredDate') {
      setDateError(null);
    }
  };

  const handleBlur = (key: keyof FormData) => {
    setTouched((prev) => ({ ...prev, [key]: true }));
    const fieldErrors = validateForm(form);
    if (fieldErrors[key as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [key]: fieldErrors[key as keyof FormErrors] }));
    } else {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key as keyof FormErrors];
        return next;
      });
    }
  };

  const validateForm = useCallback((f: FormData): FormErrors => {
    const fieldErrors: FormErrors = {};

    if (!f.studentName.trim()) {
      fieldErrors.studentName = "Student's full name is required.";
    } else if (f.studentName.trim().length < 2) {
      fieldErrors.studentName = 'Please enter a valid full name.';
    }

    if (!f.age.trim()) {
      fieldErrors.age = 'Age is required.';
    } else {
      const ageNum = Number(f.age);
      if (!Number.isInteger(ageNum) || ageNum < 3 || ageNum > 80) {
        fieldErrors.age = 'Please enter a valid age (3–80).';
      }
    }

    const phoneRegex = /^(\+91|91|0)?[6-9]\d{9}$/;
    if (!f.phone.trim()) {
      fieldErrors.phone = 'Phone number is required.';
    } else if (!phoneRegex.test(f.phone.replace(/\s/g, ''))) {
      fieldErrors.phone = 'Please enter a valid Indian mobile number (10 digits).';
    }

    if (!f.program) {
      fieldErrors.program = 'Please select a program of interest.';
    }

    if (!f.preferredDate) {
      fieldErrors.preferredDate = 'Please select a preferred visit date.';
    } else if (isSundayISO(f.preferredDate)) {
      fieldErrors.preferredDate = t.bookingSundayWarning;
    }

    if (!f.preferredSession) {
      fieldErrors.preferredSession = 'Please select a preferred session.';
    }

    return fieldErrors;
  }, [t]);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();

      const fieldErrors = validateForm(form);
      setErrors(fieldErrors);
      setTouched(() => {
        const allTouched: Record<string, boolean> = {};
        Object.keys(form).forEach((k) => {
          allTouched[k] = true;
        });
        return allTouched;
      });

      if (Object.keys(fieldErrors).length > 0) {
        const firstInvalid = Object.keys(fieldErrors)[0];
        const input = formRef.current?.querySelector(`[name="${firstInvalid}"]`) as HTMLElement | null;
        input?.focus();
        return;
      }

      setIsSubmitting(true);
      setSubmitStatus('opening');

      try {
        const message = formatWhatsAppMessage(form);
        const encodedMessage = encodeURIComponent(message);
        const url = `https://wa.me/${whatsappClean}?text=${encodedMessage}`;
        window.open(url, '_blank', 'noopener,noreferrer');

        window.setTimeout(() => {
          setIsSubmitting(false);
          setSubmitStatus('sent');
          setShowSummary(true);
        }, 400);
      } catch {
        setIsSubmitting(false);
        setSubmitStatus('error');
      }
    },
    [form, whatsappClean, validateForm]
  );

  const handleSelectDay = (iso: string) => {
    setForm((prev) => ({ ...prev, preferredDate: iso }));
    setDateError(null);
  };

  const handleFallbackDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, preferredDate: value }));
    if (value && isSundayISO(value)) {
      setDateError(t.bookingSundayWarning);
    } else {
      setDateError(null);
    }
  };

  const handleAgeSelect = (id: string) => {
    setAgeGroup(id);
    if (goal && RECOMMENDATION_MAP[id]?.[goal]) {
      const rec = RECOMMENDATION_MAP[id][goal];
      setRecommendedProgram(rec);
      setForm((prev) => ({ ...prev, program: rec }));
    }
  };

  const handleGoalSelect = (id: string) => {
    setGoal(id);
    if (ageGroup && RECOMMENDATION_MAP[ageGroup]?.[id]) {
      const rec = RECOMMENDATION_MAP[ageGroup][id];
      setRecommendedProgram(rec);
      setForm((prev) => ({ ...prev, program: rec }));
    }
  };

  const programLabel = PROGRAMS.find((p) => p.value === form.program)?.label || form.program;
  const recLabel = recommendedProgram
    ? PROGRAMS.find((p) => p.value === recommendedProgram)?.label
    : null;

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <section className="relative min-h-[100svh] w-full overflow-x-clip bg-transparent text-[#2D1622]">
      <div className="mx-auto max-w-[920px] px-5 pb-16 pt-6 sm:px-10 sm:pb-20 sm:pt-10 lg:px-16">
        <Link
          href="/"
          className="mb-8 inline-flex min-h-[44px] items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#5C3B4D] transition-colors hover:text-[#E11D74]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Academy
        </Link>

        <div className="mb-12 text-center sm:mb-16">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#F472B6]/45 bg-[#FCE7F3] px-3 py-1.5">
            <span className="h-2 w-2 rounded-full bg-[#E11D74] animate-pulse" />
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.18em] text-[#9D174D]">
              Book a Trial Session
            </span>
          </div>
          <h1 className="font-display mb-5 text-4xl font-black uppercase leading-[1.0] tracking-[-0.03em] text-[#2D1622] sm:text-6xl lg:text-7xl">
            Reserve Your<br />
            <span className="text-[#E11D74]">First Session</span>
          </h1>
          <p className="mx-auto max-w-xl text-sm leading-relaxed text-[#5C3B4D] sm:text-base">
            Enquire about a trial or training session at Yoddha Taekwondo Academy. We&rsquo;ll
            open WhatsApp with your details pre-filled — you simply press Send.
          </p>
        </div>

        {/* Program Recommender (collapsible mini-helper) */}
        <section
          className="mb-8 rounded-2xl border border-[#CBD5E1] bg-[#FFF5F8]/60 p-6 sm:p-8 shadow-sm"
        >
          <button
            onClick={() => setRecommenderOpen((prev) => !prev)}
            className="flex min-h-[44px] w-full items-center justify-between gap-3"
            aria-expanded={recommenderOpen}
            aria-label="Not sure which batch? Toggle program recommender"
          >
            <div className="flex items-center gap-3">
              <Zap className="w-4 h-4 text-[#E11D74]" />
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#5C3B4D]">
                {t.recommenderTitle}
              </span>
            </div>
            <ChevronDown
              className={`w-4 h-4 text-[#94A3B8] transition-transform duration-200 ${
                recommenderOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {recommenderOpen && (
            <div className="mt-4 space-y-4">
              <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E11D74]">
                {t.recommenderAgeLabel}
              </p>
              <div className="flex gap-2 flex-wrap">
                {AGE_GROUPS.map((g) => {
                  const active = ageGroup === g.id;
                  return (
                    <button
                      key={g.id}
                      onClick={() => handleAgeSelect(g.id)}
                      className={cn(
                        'shrink-0 inline-flex min-h-[44px] items-center justify-center rounded-full border px-4 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.12em] transition-colors',
                        lang === 'hi' ? 'leading-normal' : '',
                        active
                          ? 'border-[#E11D74] bg-[#E11D74] font-semibold text-white shadow-sm'
                          : 'border-[#CBD5E1] bg-white/90 text-[#5C3B4D] hover:border-[#F472B6] hover:bg-[#FCE7F3] hover:text-[#2D1622]'
                      )}
                    >
                      {g.label}
                    </button>
                  );
                })}
              </div>

              <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E11D74] mt-2">
                {t.recommenderGoalLabel}
              </p>
              <div className="flex gap-2 flex-wrap">
                {GOALS.map((g) => {
                  const active = goal === g.id;
                  return (
                    <button
                      key={g.id}
                      onClick={() => handleGoalSelect(g.id)}
                      className={cn(
                        'shrink-0 inline-flex min-h-[44px] items-center justify-center rounded-full border px-4 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.12em] transition-colors',
                        lang === 'hi' ? 'leading-normal' : '',
                        active
                          ? 'border-[#E11D74] bg-[#E11D74] font-semibold text-white shadow-sm'
                          : 'border-[#CBD5E1] bg-white/90 text-[#5C3B4D] hover:border-[#F472B6] hover:bg-[#FCE7F3] hover:text-[#2D1622]'
                      )}
                    >
                      {g.label}
                    </button>
                  );
                })}
              </div>

              {recommendedProgram && (
                <div className="mt-3 flex items-center gap-2 rounded-xl border border-[#E11D74]/30 bg-[#FCE7F3] p-3">
                  <Shield className="w-4 h-4 text-[#BE123C]" />
                  <span className="font-mono-tech text-xs font-semibold text-[#BE123C]">
                    {t.recommenderTrack} {recLabel}
                  </span>
                </div>
              )}
            </div>
          )}
        </section>

        {/* Form */}
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          noValidate
          className="grid grid-cols-1 gap-6 rounded-3xl border border-[#CBD5E1] bg-white/95 p-6 shadow-sm sm:gap-8 sm:p-8 lg:grid-cols-2"
        >
          <div className="space-y-4 lg:col-span-2">
            <div className="space-y-2">
              <label className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#5C3B4D]">
                <span className="h-3 w-0.5 rounded-full bg-[#E11D74]" />
                {t.bookingStudentName}
              </label>
              <input
                name="studentName"
                type="text"
                value={form.studentName}
                onChange={(e) => handleChange('studentName', e.target.value)}
                onBlur={() => handleBlur('studentName')}
                placeholder={t.bookingStudentNamePlaceholder}
                className={cn(
                  'w-full rounded-lg border border-[#CBD5E1] bg-[#FDF8F3] px-5 py-3.5 text-base text-[#2D1622] transition-all duration-200 placeholder:text-[#94A3B8] focus:border-[#E11D74] focus:outline-none focus:ring-2 focus:ring-[#FBCFE8]',
                  touched.studentName && errors.studentName
                    ? 'border-[#BE123C] focus:ring-[#FECDD3]'
                    : ''
                )}
                aria-invalid={touched.studentName && Boolean(errors.studentName)}
                aria-errormessage={touched.studentName && errors.studentName ? 'student-name-error' : undefined}
              />
              {touched.studentName && errors.studentName && (
                <p id="student-name-error" className="mt-1 font-mono-tech text-[11px] text-[#BE123C]">
                  {errors.studentName}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#5C3B4D]">
                <span className="h-3 w-0.5 rounded-full bg-[#E11D74]" />
                {t.bookingAge}
              </label>
              <input
                name="age"
                type="number"
                min="3"
                max="80"
                value={form.age}
                onChange={(e) => handleChange('age', e.target.value)}
                onBlur={() => handleBlur('age')}
                placeholder={t.bookingAgePlaceholder}
                className={cn(
                  'w-full rounded-lg border border-[#CBD5E1] bg-[#FDF8F3] px-5 py-3.5 text-base text-[#2D1622] transition-all duration-200 placeholder:text-[#94A3B8] focus:border-[#E11D74] focus:outline-none focus:ring-2 focus:ring-[#FBCFE8]',
                  touched.age && errors.age ? 'border-[#BE123C] focus:ring-[#FECDD3]' : ''
                )}
                aria-invalid={touched.age && Boolean(errors.age)}
                aria-errormessage={touched.age && errors.age ? 'age-error' : undefined}
              />
              {touched.age && errors.age && (
                <p id="age-error" className="mt-1 font-mono-tech text-[11px] text-[#BE123C]">
                  {errors.age}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#5C3B4D]">
                <span className="h-3 w-0.5 rounded-full bg-[#E11D74]" />
                {t.bookingPhone}
              </label>
              <input
                name="phone"
                type="tel"
                value={form.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                onBlur={() => handleBlur('phone')}
                placeholder={t.bookingPhonePlaceholder}
                className={cn(
                  'w-full rounded-lg border border-[#CBD5E1] bg-[#FDF8F3] px-5 py-3.5 text-base text-[#2D1622] transition-all duration-200 placeholder:text-[#94A3B8] focus:border-[#E11D74] focus:outline-none focus:ring-2 focus:ring-[#FBCFE8]',
                  touched.phone && errors.phone ? 'border-[#BE123C] focus:ring-[#FECDD3]' : ''
                )}
                aria-invalid={touched.phone && Boolean(errors.phone)}
                aria-errormessage={touched.phone && errors.phone ? 'phone-error' : undefined}
              />
              {touched.phone && errors.phone && (
                <p id="phone-error" className="mt-1 font-mono-tech text-[11px] text-[#BE123C]">
                  {errors.phone}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#5C3B4D]">
              <span className="h-3 w-0.5 rounded-full bg-[#E11D74]" />
              {t.bookingParentName}
            </label>
            <input
              name="parentName"
              type="text"
              value={form.parentName}
              onChange={(e) => handleChange('parentName', e.target.value)}
              onBlur={() => handleBlur('parentName')}
              placeholder={t.bookingParentNamePlaceholder}
              className="w-full rounded-lg border border-[#CBD5E1] bg-[#FDF8F3] px-5 py-3.5 text-base text-[#2D1622] transition-all duration-200 placeholder:text-[#94A3B8] focus:border-[#E11D74] focus:outline-none focus:ring-2 focus:ring-[#FBCFE8]"
            />
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#5C3B4D]">
              <span className="h-3 w-0.5 rounded-full bg-[#E11D74]" />
              {t.bookingProgram}
            </label>
            <select
              name="program"
              value={form.program}
              onChange={(e) => handleChange('program', e.target.value)}
              onBlur={() => handleBlur('program')}
              className="w-full cursor-pointer appearance-none rounded-lg border border-[#CBD5E1] bg-[#FDF8F3] px-5 py-3.5 text-base text-[#2D1622] transition-all duration-200 focus:border-[#E11D74] focus:outline-none focus:ring-2 focus:ring-[#FBCFE8]"
              aria-invalid={touched.program && Boolean(errors.program)}
            >
              <option value="" disabled className="text-[#94A3B8]">
                {t.bookingProgramPlaceholder}
              </option>
              {PROGRAMS.map((p) => (
                <option key={p.value} value={p.value}>
                  {p.label}
                </option>
              ))}
            </select>
            {touched.program && errors.program && (
              <p className="mt-1 font-mono-tech text-[11px] text-[#BE123C]">
                {errors.program}
              </p>
            )}
          </div>

          <div className="space-y-3 lg:col-span-2">
            <label className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#5C3B4D]">
              <span className="h-3 w-0.5 rounded-full bg-[#E11D74]" />
              {t.bookingDate}
            </label>

            {/* Next-6-Training-Days Pill Picker (skip Sundays) */}
            <div
              data-carousel="true"
              data-no-tab-swipe="true"
              className="no-scrollbar -mx-1 flex items-end gap-2.5 overflow-x-auto snap-x snap-mandatory px-1 pb-1 [-webkit-overflow-scrolling:touch] sm:overflow-visible sm:pb-0"
            >
              {nextSixDays.map((day) => {
                const active = form.preferredDate === day.iso;
                return (
                  <button
                    key={day.iso}
                    type="button"
                    onClick={() => handleSelectDay(day.iso)}
                    className={cn(
                      'snap-start shrink-0 min-h-[44px] min-w-[54px] rounded-xl border px-3.5 py-2 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.12em] transition-all duration-200 whitespace-nowrap',
                      active
                        ? 'border-[#E11D74] bg-[#E11D74] text-white shadow-sm'
                        : 'border-[#CBD5E1] bg-white text-[#5C3B4D] hover:border-[#F472B6] hover:bg-[#FCE7F3]'
                    )}
                  >
                    <span className={cn('block text-[10px]', active ? 'text-white/80' : 'text-[#94A3B8]')}>{day.day}</span>
                    <span className="block">{day.date}</span>
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  // fallback to input focus
                  const input = formRef.current?.querySelector('input[type="date"]') as HTMLElement | null;
                  input?.focus();
                }}
                className="snap-start shrink-0 inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-xs font-mono font-semibold text-[#5C3B4D] hover:border-[#F472B6] transition"
                aria-label="Pick another date"
              >
                <Calendar className="w-3.5 h-3.5 mr-1.5" /> Pick another
              </button>
            </div>

            {/* Fallback date input (Sunday rejection) */}
            <div className="space-y-1">
              <input
                name="preferredDate"
                type="date"
                value={form.preferredDate}
                onChange={handleFallbackDateChange}
                onBlur={() => handleBlur('preferredDate')}
                className={cn(
                  'w-full rounded-lg border border-[#CBD5E1] bg-[#FDF8F3] px-5 py-3.5 text-base text-[#2D1622] transition-all duration-200 focus:border-[#E11D74] focus:outline-none focus:ring-2 focus:ring-[#FBCFE8]',
                  touched.preferredDate && errors.preferredDate
                    ? 'border-[#BE123C] focus:ring-[#FECDD3]'
                    : ''
                )}
                aria-invalid={touched.preferredDate && Boolean(errors.preferredDate)}
                aria-errormessage={touched.preferredDate && errors.preferredDate ? 'date-error' : undefined}
              />
              {dateError && (
                <p id="date-error" className="mt-1 font-mono-tech text-[11px] text-[#BE123C]">
                  {dateError}
                </p>
              )}
              {touched.preferredDate && errors.preferredDate && !dateError && (
                <p id="date-error" className="mt-1 font-mono-tech text-[11px] text-[#BE123C]">
                  {errors.preferredDate}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2 lg:col-span-2">
            <label className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#5C3B4D]">
              <span className="h-3 w-0.5 rounded-full bg-[#E11D74]" />
              {t.bookingSession}
            </label>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {SESSIONS.map((session) => (
                <label
                  key={session.value}
                  className={cn(
                    'flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border px-4 py-4 font-mono-tech text-xs uppercase tracking-[0.12em] transition-all duration-200',
                    form.preferredSession === session.value
                      ? 'border-[#E11D74] bg-[#FCE7F3] font-semibold text-[#9D174D]'
                      : 'border-[#CBD5E1] bg-[#FDF8F3] text-[#5C3B4D] hover:border-[#F472B6] hover:bg-[#FFF5F8]'
                  )}
                >
                  <input
                    type="radio"
                    name="preferredSession"
                    value={session.value}
                    checked={form.preferredSession === session.value}
                    onChange={() => handleChange('preferredSession', session.value)}
                    className="hidden"
                    onBlur={() => handleBlur('preferredSession')}
                  />
                  <span>{session.label.replace(/^Evening Session · /, '')}</span>
                </label>
              ))}
            </div>
            {touched.preferredSession !== undefined && !form.preferredSession && errors.preferredSession && (
              <p className="mt-1 font-mono-tech text-[11px] text-[#BE123C]">
                {errors.preferredSession}
              </p>
            )}
          </div>

          <div className="space-y-2 lg:col-span-2">
            <label className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#5C3B4D]">
              <span className="h-3 w-0.5 rounded-full bg-[#E11D74]" />
              {t.bookingAdditionalMessage}
            </label>
            <textarea
              name="additionalMessage"
              value={form.additionalMessage}
              onChange={(e) => handleChange('additionalMessage', e.target.value)}
              onBlur={() => handleBlur('additionalMessage')}
              rows={4}
              placeholder={t.bookingAdditionalMessagePlaceholder}
              className="w-full rounded-lg border border-[#CBD5E1] bg-[#FDF8F3] px-5 py-3.5 text-base text-[#2D1622] transition-all duration-200 placeholder:text-[#94A3B8] focus:border-[#E11D74] focus:outline-none focus:ring-2 focus:ring-[#FBCFE8]"
            />
          </div>

          {/* Submit button */}
          <div className="pt-2 lg:col-span-2">
            <button
              type="submit"
              disabled={isSubmitting || hasErrors}
              className={cn(
                'inline-flex w-full items-center justify-center gap-3 rounded-lg px-8 py-4 text-sm font-semibold uppercase tracking-[0.14em] transition-all duration-300 sm:text-base',
                isSubmitting || hasErrors
                  ? 'cursor-not-allowed border border-[#CBD5E1] bg-[#E2E8F0] text-[#94A3B8]'
                  : 'bg-[#E11D74] text-white shadow-sm hover:scale-[1.01] hover:bg-[#BE185D] focus:outline-none focus:ring-2 focus:ring-[#E11D74] focus:ring-offset-2 focus:ring-offset-white'
              )}
            >
              {isSubmitting ? (
                <>
                  <svg className="h-5 w-5 animate-spin text-white" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  {t.bookingOpening}
                </>
              ) : (
                <>
                  <Send className="h-5 w-5" />
                  {t.bookingSubmit}
                </>
              )}
            </button>
          </div>

          {hasErrors && (
            <div className="lg:col-span-2">
              <p className="mt-1 font-mono-tech text-[11px] text-[#BE123C]">
                Please correct the highlighted fields above.
              </p>
            </div>
          )}
        </form>

        {/* Post-Submit Summary Card */}
        {showSummary && (
          <section
            className="mt-8 rounded-2xl border border-[#E11D74]/40 bg-[#FCE7F3] p-6 sm:p-8 shadow-sm"
          >
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-[#BE123C] shrink-0" />
              <div>
                <h3 className="font-display text-xl font-bold uppercase text-[#2D1622]">
                  {t.summaryTitle}
                </h3>
                <p className="mt-1 text-sm text-[#5C3B4D]">
                  {t.summarySubtitle}
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={() => {
                  if (form.preferredDate && form.preferredSession) {
                    downloadICSTrial(form.preferredDate, form.preferredSession);
                  }
                }}
                disabled={!form.preferredDate || !form.preferredSession}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#E11D74] bg-white px-5 py-3 text-sm font-semibold text-[#BE123C] hover:bg-[#FDF3F3] transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Download className="w-4 h-4" />
                {t.summaryCalendar}
              </button>
              <button
                onClick={() => {
                  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#E11D74] px-5 py-3 text-sm font-semibold text-white hover:bg-[#BE185D] transition"
              >
                <Send className="w-4 h-4" />
                {t.summaryWhatsApp}
              </button>
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs font-mono text-[#94A3B8]">
              <span>{t.summaryDate}</span>
              <span className="text-[#2D1622] font-semibold">{form.preferredDate}</span>
              <span className="text-[#2D1622] font-semibold">{form.preferredSession}</span>
              <span>· {t.venueLabel}</span>
            </div>
          </section>
        )}

        {/* Info panel below form */}
        <div className="mx-auto max-w-[920px] px-6 py-8 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            <div className="rounded-xl border border-[#CBD5E1] bg-white/95 p-6 shadow-sm">
              <div className="mb-3 flex items-center gap-3">
                <Phone className="h-5 w-5 text-[#E11D74]" />
                <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#2D1622]">{t.infoContact}</span>
              </div>
              <p className="text-sm leading-relaxed text-[#5C3B4D]">
                WhatsApp enquiries: {whatsappNumber}
              </p>
              <p className="mt-2 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#64748B]">
                {t.venueLabel}
              </p>
            </div>
            <div className="rounded-xl border border-[#CBD5E1] bg-white/95 p-6 shadow-sm">
              <div className="mb-3 flex items-center gap-3">
                <Clock className="h-5 w-5 text-[#E11D74]" />
                <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#2D1622]">{t.infoTimings}</span>
              </div>
              <p className="text-sm leading-relaxed text-[#5C3B4D]">
                {t.timingsLabel}
              </p>
            </div>
            <div className="rounded-xl border border-[#CBD5E1] bg-white/95 p-6 shadow-sm">
              <div className="mb-3 flex items-center gap-3">
                <MapPin className="h-5 w-5 text-[#E11D74]" />
                <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#2D1622]">{t.infoLocation}</span>
              </div>
              <p className="text-sm leading-relaxed text-[#5C3B4D]">
                {t.venueLabel}<br />
                PWD Colony, Laheriasarai, Darbhanga, Bihar 846001
              </p>
            </div>
          </div>
        </div>

        {/* Submission feedback */}
        {submitStatus === 'error' && (
          <div className="mx-auto mt-6 max-w-[920px] px-6 sm:px-10 lg:px-16">
            <div className="rounded-xl border border-[#F472B6] bg-[#FFF5F8] p-6">
              <div className="flex gap-3">
                <AlertCircle className="h-5 w-5 text-[#BE123C]" />
                <div>
                  <p className="text-sm font-semibold text-[#2D1622]">Could not open WhatsApp</p>
                  <p className="mt-1 text-sm text-[#5C3B4D]">
                    Please verify your device can open WhatsApp, or visit us directly at Polo Field Indoor
                    Hall during evening batch hours.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
