'use client';

import { useState } from 'react';
import {
  ArrowUpRight,
  Download,
  Eye,
  EyeOff,
  FileText,
  MapPin,
  Phone,
  Send,
  Shield,
} from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { academyData } from '@/config/academyData';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { DICTIONARY } from '@/config/translations';
import BookingForm from '@/components/booking/BookingForm';
import { FAQ } from '@/components/sections/FAQ';
import { Footer } from '@/components/sections/Footer';

const WHATSAPP_LINK =
  'https://wa.me/917700839835?text=' +
  encodeURIComponent(
    'Hello Yoddha Taekwondo Academy, I would like to inquire about a free trial session.'
  );

const MAPS_LINK =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(
    'Polo Field Indoor Hall, PWD Colony, Laheriasarai, Darbhanga, Bihar 846001'
  );

export function BookingView() {
  const whatsappConfigured = Boolean(SITE_CONFIG.whatsappNumber);
  const whatsappNumber = SITE_CONFIG.whatsappNumber || '+917700839835';
  const {
    admissionFormPdfUrl,
    admissionFormPdfLabel,
    admissionFormDownloadName,
    brochurePdfUrl,
    brochurePdfLabel,
  } = academyData;
  const [showPreview, setShowPreview] = useState(true);
  const { lang } = useLanguage();
  const t = DICTIONARY[lang];

  return (
    <div className="min-h-full overflow-x-clip bg-gradient-to-b from-[#FDF8F3] via-[#FFF4F8] to-[#F1F5F9] pb-[calc(6rem+env(safe-area-inset-bottom))] text-[#2D1622]">
      {/* Mobile-friendly Quick-Action Row (kept cleanly below the fixed EN | हिं toggle) */}
      <div className="mx-auto max-w-[920px] px-5 pt-[4.5rem] pb-6 sm:px-10 sm:pt-16 lg:px-16">
        <div
          data-carousel="true"
          data-no-tab-swipe="true"
          className="no-scrollbar -mx-1 flex flex-nowrap gap-2 overflow-x-auto snap-x snap-mandatory px-1 pb-1 [-webkit-overflow-scrolling:touch] sm:flex-wrap sm:overflow-visible"
        >
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="snap-start shrink-0 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#E11D74] px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#BE185D] transition-colors sm:px-5 sm:text-sm"
          >
            <Send className="w-4 h-4 shrink-0" />
            <span>{t.commonWhatsApp}</span>
          </a>
          <a
            href={MAPS_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="snap-start shrink-0 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-4 py-2.5 text-xs font-bold text-[#2D1622] shadow-sm hover:bg-[#F8FAFC] transition-colors sm:px-5 sm:text-sm"
          >
            <MapPin className="w-4 h-4 shrink-0" />
            <span>{t.commonDirections}</span>
          </a>
          <a
            href={admissionFormPdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="snap-start shrink-0 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-4 py-2.5 text-xs font-bold text-[#2D1622] shadow-sm hover:bg-[#F8FAFC] transition-colors sm:px-5 sm:text-sm"
          >
            <FileText className="w-4 h-4 shrink-0" />
            <span>{t.commonAdmissionForm}</span>
          </a>
        </div>
      </div>

      {/* Fee & Gear Transparency Strip */}
      <section
        className="mx-auto max-w-[920px] px-6 pb-12 sm:px-10 lg:px-16"
      >
        <div
          className="overflow-hidden rounded-2xl border border-[#CBD5E1] bg-[#FDF8F3] shadow-sm p-6 sm:p-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-5 h-5 text-[#E11D74]" />
            <h3
              className="font-display text-xl font-bold uppercase text-[#2D1622]"
            >
              Fee & Gear Transparency
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div
              className="rounded-xl border border-[#CBD5E1] bg-white p-4 sm:p-5"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-full bg-[#E11D74]/10 flex items-center justify-center">
                  <span className="text-[10px] font-bold text-[#E11D74]">$</span>
                </div>
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#2D1622]">
                  Trial Session
                </span>
              </div>
              <p className="text-sm text-[#5C3B4D] leading-relaxed">
                Free trial class — walk in during evening batch hours or book
                via WhatsApp.
              </p>
            </div>
            <div
              className="rounded-xl border border-[#CBD5E1] bg-white p-4 sm:p-5"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-full bg-[#E11D74]/10 flex items-center justify-center">
                  <span className="text-[10px] font-bold text-[#E11D74]">₹</span>
                </div>
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#2D1622]">
                  Monthly Fee
                </span>
              </div>
              <p className="text-sm text-[#5C3B4D] leading-relaxed">
                Affordable monthly batches for all age groups. Visit Polo Field
                Indoor Hall for current rate card.
              </p>
            </div>
            <div
              className="rounded-xl border border-[#CBD5E1] bg-white p-4 sm:p-5"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-full bg-[#E11D74]/10 flex items-center justify-center">
                  <span className="text-[10px] font-bold text-[#E11D74]">🥋</span>
                </div>
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#2D1622]">
                  Gear & Uniform
                </span>
              </div>
              <p className="text-sm text-[#5C3B4D] leading-relaxed">
                Dobok and protective gear available at the hall. Bring
                comfortable athletic wear for your first session.
              </p>
            </div>
          </div>
        </div>
      </section>

      <BookingForm whatsappConfigured={whatsappConfigured} />

      {/* Admission Form PDF Section */}
      <section
        id="admission-form"
        aria-labelledby="admission-form-heading"
        className="mx-auto max-w-[920px] px-6 pb-12 sm:px-10 lg:px-16"
      >
        <div className="overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white/95 shadow-sm">
          <div className="flex flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
            <div className="flex items-start gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F472B6]/45 bg-[#FCE7F3] text-[#E11D74]">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E11D74]">
                  Official Enrollment Document
                </p>
                <h2
                  id="admission-form-heading"
                  className="font-display mt-0.5 text-2xl font-bold uppercase text-[#2D1622]"
                >
                  {admissionFormPdfLabel}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#5C3B4D]">
                  View, download, or print the Yoddha Taekwondo Academy admission form and bring it to Polo Field Indoor Hall during evening hours.
                </p>
              </div>
            </div>

            <div className="flex w-full flex-wrap gap-2 sm:w-auto sm:shrink-0 sm:justify-end">
              <a
                href={admissionFormPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] h-11 flex-1 items-center justify-center gap-1.5 rounded-full bg-[#E11D74] px-4 text-[11px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#BE185D] sm:flex-none"
              >
                Open PDF
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={admissionFormPdfUrl}
                download={admissionFormDownloadName}
                className="inline-flex min-h-[44px] h-11 flex-1 items-center justify-center gap-1.5 rounded-full border border-[#CBD5E1] bg-[#FDF8F3] px-4 text-[11px] font-bold uppercase tracking-[0.12em] text-[#2D1622] transition-colors hover:border-[#E11D74] hover:text-[#E11D74] sm:flex-none"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Download
              </a>
              <button
                type="button"
                onClick={() => setShowPreview((prev) => !prev)}
                className="inline-flex min-h-[44px] h-11 items-center justify-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-4 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5C3B4D] transition-colors hover:border-[#E11D74] hover:text-[#E11D74]"
              >
                {showPreview ? (
                  <>
                    <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                    Hide
                  </>
                ) : (
                  <>
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    Preview
                  </>
                )}
              </button>
            </div>
          </div>

          {showPreview && (
            <div className="border-t border-[#E2E8F0] bg-[#F8FAFC] p-3 sm:p-5">
              <div className="overflow-hidden rounded-xl border border-[#CBD5E1] bg-white">
                <object
                  data={`${admissionFormPdfUrl}#toolbar=0&view=FitH`}
                  type="application/pdf"
                  aria-label="Yoddha Taekwondo Academy Admission Form PDF preview"
                  className="block h-[520px] w-full sm:h-[680px]"
                >
                  <div className="flex flex-col items-center justify-center gap-3 p-8 text-center">
                    <FileText className="h-8 w-8 text-[#E11D74]" aria-hidden="true" />
                    <p className="text-sm font-medium text-[#2D1622]">
                      Inline PDF preview is not supported in this browser.
                    </p>
                    <a
                      href={admissionFormPdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-full bg-[#E11D74] px-5 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-[#BE185D]"
                    >
                      Open Admission Form PDF
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </object>
              </div>
            </div>
          )}
        </div>

        {/* Optional Academy Brochure PDF (shown only when configured) */}
        {brochurePdfUrl && (
          <div className="mt-4 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#CBD5E1] bg-white/95 p-5 shadow-sm sm:flex-row sm:items-center sm:p-6">
            <div className="flex items-start gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] text-[#5C3B4D]">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.18em] text-[#64748B]">
                  Brochure &amp; Syllabus
                </p>
                <h3 className="font-display mt-0.5 text-xl font-bold uppercase text-[#2D1622]">
                  {brochurePdfLabel}
                </h3>
              </div>
            </div>
            <a
              href={brochurePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-5 text-xs font-bold uppercase tracking-[0.14em] text-[#2D1622] transition-colors hover:border-[#E11D74] hover:text-[#E11D74]"
            >
              Open PDF
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        )}
      </section>

      <FAQ />
      <Footer />
    </div>
  );
}
