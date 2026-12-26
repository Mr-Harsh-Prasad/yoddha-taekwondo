'use client';

import { useCallback, useState, useRef } from 'react';
import Link from 'next/link';
import { ArrowLeft, Send, Phone, MapPin, Clock, AlertCircle } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { cn } from '@/lib/utils';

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
  parentName?: string;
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
  { value: 'evening-4pm', label: 'Evening Session · 4:00 PM – 5:00 PM IST' },
  { value: 'evening-5pm', label: 'Evening Session · 5:00 PM – 6:00 PM IST' },
  { value: 'evening-6pm', label: 'Evening Session · 6:00 PM – 6:30 PM IST' },
];

const initialForm: FormData = {
  studentName: '',
  parentName: '',
  age: '',
  phone: '',
  program: '',
  preferredDate: '',
  preferredSession: '',
  additionalMessage: '',
};

function validateForm(form: FormData): FormErrors {
  const errors: FormErrors = {};

  if (!form.studentName.trim()) {
    errors.studentName = "Student's full name is required.";
  } else if (form.studentName.trim().length < 2) {
    errors.studentName = 'Please enter a valid full name.';
  }

  if (!form.age.trim()) {
    errors.age = 'Age is required.';
  } else {
    const ageNum = Number(form.age);
    if (!Number.isInteger(ageNum) || ageNum < 3 || ageNum > 80) {
      errors.age = 'Please enter a valid age (3–80).';
    }
  }

  const phoneRegex = /^(\+91|91|0)?[6-9]\d{9}$/;
  if (!form.phone.trim()) {
    errors.phone = 'Phone number is required.';
  } else if (!phoneRegex.test(form.phone.replace(/\s/g, ''))) {
    errors.phone = 'Please enter a valid Indian mobile number (10 digits).';
  }

  if (!form.program) {
    errors.program = 'Please select a program of interest.';
  }

  if (!form.preferredDate) {
    errors.preferredDate = 'Please select a preferred visit date.';
  }

  if (!form.preferredSession) {
    errors.preferredSession = 'Please select a preferred session.';
  }

  return errors;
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

interface BookingFormProps {
  whatsappConfigured: boolean;
}

export default function BookingForm({ whatsappConfigured }: BookingFormProps) {
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  type SubmitStatus = 'idle' | 'opening' | 'error';
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const formRef = useRef<HTMLFormElement>(null);

  const whatsappNumber = SITE_CONFIG.whatsappNumber;
  const whatsappClean = whatsappNumber.replace(/\D/g, '');

  const handleChange = (key: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key as keyof FormErrors]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key as keyof FormErrors];
        return next;
      });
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

      if (!whatsappConfigured || !whatsappNumber) {
        setSubmitStatus('error');
        return;
      }

      setIsSubmitting(true);
      setSubmitStatus('opening');

      try {
        const message = formatWhatsAppMessage(form);
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${whatsappClean}?text=${encodedMessage}`;

        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        window.setTimeout(() => {
          setIsSubmitting(false);
          setSubmitStatus('idle');
        }, 300);
      } catch {
        setIsSubmitting(false);
        setSubmitStatus('error');
      }
    },
    [form, whatsappConfigured, whatsappNumber, whatsappClean]
  );

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden bg-transparent text-[#2D1622]">
      <div className="mx-auto max-w-[920px] px-6 pb-16 pt-16 sm:px-10 sm:pb-20 sm:pt-20 lg:px-16">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#5C3B4D] transition-colors hover:text-[#E11D74]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Academy
        </Link>

        {/* Header */}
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

        {/* Configuration warning */}
        {!whatsappConfigured && (
          <div className="mb-10 rounded-xl border border-[#F472B6]/50 bg-[#FFF5F8] p-6 text-center sm:p-8">
            <div className="flex flex-col items-center gap-3">
              <AlertCircle className="h-5 w-5 text-[#E11D74]" />
              <p className="text-sm text-[#5C3B4D]">
                WhatsApp enquiries are not yet configured for this site. Please set the{' '}
                <code className="text-[#E11D74]">whatsappNumber</code> in{' '}
                <code className="text-[#E11D74]">config/site.ts</code> to enable trial booking.
              </p>
            </div>
          </div>
        )}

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
                Student&apos;s Full Name
              </label>
              <input
                name="studentName"
                type="text"
                value={form.studentName}
                onChange={(e) => handleChange('studentName', e.target.value)}
                onBlur={() => handleBlur('studentName')}
                placeholder="e.g. Aarav Sharma"
                className={cn(
                  'w-full rounded-lg border border-[#CBD5E1] bg-[#FDF8F3] px-5 py-3.5 text-sm text-[#2D1622] transition-all duration-200 placeholder:text-[#94A3B8] focus:border-[#E11D74] focus:outline-none focus:ring-2 focus:ring-[#FBCFE8] sm:text-base',
                  touched.studentName && errors.studentName ? 'border-[#BE123C] focus:ring-[#FECDD3]' : ''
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
                Age
              </label>
              <input
                name="age"
                type="number"
                min="3"
                max="80"
                value={form.age}
                onChange={(e) => handleChange('age', e.target.value)}
                onBlur={() => handleBlur('age')}
                placeholder="e.g. 12"
                className={cn(
                  'w-full rounded-lg border border-[#CBD5E1] bg-[#FDF8F3] px-5 py-3.5 text-sm text-[#2D1622] transition-all duration-200 placeholder:text-[#94A3B8] focus:border-[#E11D74] focus:outline-none focus:ring-2 focus:ring-[#FBCFE8] sm:text-base',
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
                Contact Phone Number
              </label>
              <input
                name="phone"
                type="tel"
                value={form.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                onBlur={() => handleBlur('phone')}
                placeholder="+91 77008 39835"
                className={cn(
                  'w-full rounded-lg border border-[#CBD5E1] bg-[#FDF8F3] px-5 py-3.5 text-sm text-[#2D1622] transition-all duration-200 placeholder:text-[#94A3B8] focus:border-[#E11D74] focus:outline-none focus:ring-2 focus:ring-[#FBCFE8] sm:text-base',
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
              Parent / Guardian Name (optional)
            </label>
            <input
              name="parentName"
              type="text"
              value={form.parentName}
              onChange={(e) => handleChange('parentName', e.target.value)}
              onBlur={() => handleBlur('parentName')}
              placeholder="e.g. Mrs. Sharma"
              className="w-full rounded-lg border border-[#CBD5E1] bg-[#FDF8F3] px-5 py-3.5 text-sm text-[#2D1622] transition-all duration-200 placeholder:text-[#94A3B8] focus:border-[#E11D74] focus:outline-none focus:ring-2 focus:ring-[#FBCFE8] sm:text-base"
            />
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#5C3B4D]">
              <span className="h-3 w-0.5 rounded-full bg-[#E11D74]" />
              Program of Interest
            </label>
            <select
              name="program"
              value={form.program}
              onChange={(e) => handleChange('program', e.target.value)}
              onBlur={() => handleBlur('program')}
              className="w-full cursor-pointer appearance-none rounded-lg border border-[#CBD5E1] bg-[#FDF8F3] px-5 py-3.5 text-sm text-[#2D1622] transition-all duration-200 focus:border-[#E11D74] focus:outline-none focus:ring-2 focus:ring-[#FBCFE8] sm:text-base"
              aria-invalid={touched.program && Boolean(errors.program)}
            >
              <option value="" disabled className="text-[#94A3B8]">
                Select a training program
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

          <div className="space-y-2">
            <label className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#5C3B4D]">
              <span className="h-3 w-0.5 rounded-full bg-[#E11D74]" />
              Preferred Visit Date
            </label>
            <input
              name="preferredDate"
              type="date"
              value={form.preferredDate}
              onChange={(e) => handleChange('preferredDate', e.target.value)}
              onBlur={() => handleBlur('preferredDate')}
              className={cn(
                'w-full cursor-pointer rounded-lg border border-[#CBD5E1] bg-[#FDF8F3] px-5 py-3.5 text-sm text-[#2D1622] transition-all duration-200 focus:border-[#E11D74] focus:outline-none focus:ring-2 focus:ring-[#FBCFE8] sm:text-base',
                touched.preferredDate && errors.preferredDate ? 'border-[#BE123C] focus:ring-[#FECDD3]' : ''
              )}
              aria-invalid={touched.preferredDate && Boolean(errors.preferredDate)}
              aria-errormessage={touched.preferredDate && errors.preferredDate ? 'date-error' : undefined}
            />
            {touched.preferredDate && errors.preferredDate && (
              <p id="date-error" className="mt-1 font-mono-tech text-[11px] text-[#BE123C]">
                {errors.preferredDate}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#5C3B4D]">
              <span className="h-3 w-0.5 rounded-full bg-[#E11D74]" />
              Preferred Session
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
              Additional Message (optional)
            </label>
            <textarea
              name="additionalMessage"
              value={form.additionalMessage}
              onChange={(e) => handleChange('additionalMessage', e.target.value)}
              onBlur={() => handleBlur('additionalMessage')}
              rows={4}
              placeholder="Anything else you'd like us to know?"
              className="w-full rounded-lg border border-[#CBD5E1] bg-[#FDF8F3] px-5 py-3.5 text-sm text-[#2D1622] transition-all duration-200 placeholder:text-[#94A3B8] focus:border-[#E11D74] focus:outline-none focus:ring-2 focus:ring-[#FBCFE8] sm:text-base"
            />
          </div>

          {/* Submit button */}
          <div className="pt-2 lg:col-span-2">
            <button
              type="submit"
              disabled={isSubmitting || hasErrors || !whatsappConfigured}
              className={cn(
                'inline-flex w-full items-center justify-center gap-3 rounded-lg px-8 py-4 text-sm font-semibold uppercase tracking-[0.14em] transition-all duration-300 sm:text-base',
                isSubmitting || hasErrors || !whatsappConfigured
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
                  Opening WhatsApp…
                </>
              ) : (
                <>
                  <Send className="h-5 w-5" />
                  Send Enquiry via WhatsApp
                </>
              )}
            </button>
            {!whatsappConfigured && (
              <p className="mt-3 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#94A3B8]">
                WhatsApp number not configured — submission disabled
              </p>
            )}
          </div>

          {hasErrors && (
            <div className="lg:col-span-2">
              <p className="mt-1 font-mono-tech text-[11px] text-[#BE123C]">
                Please correct the highlighted fields above.
              </p>
            </div>
          )}
        </form>
      </div>

      {/* Info panel below form */}
      <div className="mx-auto max-w-[920px] px-6 py-8 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <div className="rounded-xl border border-[#CBD5E1] bg-white/95 p-6 shadow-sm">
            <div className="mb-3 flex items-center gap-3">
              <Phone className="h-5 w-5 text-[#E11D74]" />
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#2D1622]">Contact</span>
            </div>
            <p className="text-sm leading-relaxed text-[#5C3B4D]">
              WhatsApp enquiries: {whatsappNumber || 'Not configured'}
            </p>
            <p className="mt-2 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#64748B]">
              Polo Field Indoor Hall · Laheriasarai, Darbhanga
            </p>
          </div>
          <div className="rounded-xl border border-[#CBD5E1] bg-white/95 p-6 shadow-sm">
            <div className="mb-3 flex items-center gap-3">
              <Clock className="h-5 w-5 text-[#E11D74]" />
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#2D1622]">Timings</span>
            </div>
            <p className="text-sm leading-relaxed text-[#5C3B4D]">
              Monday – Saturday, 4:00 PM – 6:30 PM IST<br />
              Sunday closed
            </p>
          </div>
          <div className="rounded-xl border border-[#CBD5E1] bg-white/95 p-6 shadow-sm">
            <div className="mb-3 flex items-center gap-3">
              <MapPin className="h-5 w-5 text-[#E11D74]" />
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#2D1622]">Location</span>
            </div>
            <p className="text-sm leading-relaxed text-[#5C3B4D]">
              Polo Field Indoor Hall<br />
              PWD Colony, Laheriasarai, Darbhanga, Bihar 846001
            </p>
          </div>
        </div>
      </div>

      {/* Submission feedback */}
      {submitStatus === 'error' && whatsappConfigured && (
        <div className="mx-auto mt-6 max-w-[920px] px-6 sm:px-10 lg:px-16">
          <div className="rounded-xl border border-[#F472B6] bg-[#FFF5F8] p-6">
            <div className="flex gap-3">
              <AlertCircle className="h-5 w-5 text-[#BE123C]" />
              <div>
                <p className="text-sm font-semibold text-[#2D1622]">
                  Could not open WhatsApp
                </p>
                <p className="mt-1 text-sm text-[#5C3B4D]">
                  Please verify the WhatsApp number is configured correctly, or
                  visit us directly at Polo Field Indoor Hall during evening
                  batch hours.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
