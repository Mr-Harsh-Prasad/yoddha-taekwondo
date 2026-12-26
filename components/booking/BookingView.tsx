'use client';

import { ArrowUpRight, FileText } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { academyData } from '@/config/academyData';
import BookingForm from '@/components/booking/BookingForm';
import { FAQ } from '@/components/sections/FAQ';
import { Footer } from '@/components/sections/Footer';

export function BookingView() {
  const whatsappConfigured = Boolean(SITE_CONFIG.whatsappNumber);
  const { brochurePdfUrl, brochurePdfLabel } = academyData;

  return (
    <div className="min-h-full bg-gradient-to-b from-[#FDF8F3] via-[#FFF4F8] to-[#F1F5F9] pb-[calc(96px+env(safe-area-inset-bottom))] text-[#2D1622]">
      <BookingForm whatsappConfigured={whatsappConfigured} />

      {/* Brochure PDF Link Slot */}
      <section className="mx-auto max-w-[920px] px-6 pb-12 sm:px-10 lg:px-16">
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#CBD5E1] bg-white/95 p-5 shadow-sm sm:flex-row sm:items-center sm:p-6">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F472B6]/45 bg-[#FCE7F3] text-[#E11D74]">
              <FileText className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E11D74]">
                Brochure &amp; Syllabus
              </p>
              <h2 className="font-display mt-0.5 text-xl font-bold uppercase text-[#2D1622]">
                {brochurePdfLabel}
              </h2>
              <p className="mt-1 text-xs text-[#5C3B4D]">
                {brochurePdfUrl
                  ? 'Download the academy overview, batch timings, and grading pathway PDF.'
                  : 'PDF brochure link will appear here once added in config/academyData.ts.'}
              </p>
            </div>
          </div>

          {brochurePdfUrl ? (
            <a
              href={brochurePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#E11D74] px-5 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#BE185D]"
            >
              Open PDF
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <span className="inline-flex h-10 shrink-0 items-center rounded-full border border-dashed border-[#94A3B8] bg-[#F8FAFC] px-4 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#64748B]">
              Link Pending
            </span>
          )}
        </div>
      </section>

      <FAQ />
      <Footer />
    </div>
  );
}
