'use client';

import Link from 'next/link';
import { ArrowUpRight, FileText, Instagram, Navigation, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { academyData } from '@/config/academyData';
import { getMapsDirectionsUrl } from '@/lib/site-utils';

const NAV_LINKS = [
  { label: 'Academy Home', href: '/' },
  { label: 'Taekwondo Guide', href: '/taekwondo' },
  { label: 'Book a Trial', href: '/booking' },
] as const;

/**
 * Footer — Cream / Rose Pink / Silver winter styling for /booking.
 */
export function Footer() {
  const directionsUrl = getMapsDirectionsUrl();
  const whatsappClean = SITE_CONFIG.whatsappNumber?.replace(/\D/g, '') || '';

  return (
    <footer className="relative overflow-clip bg-[#F1F5F9] pb-10 pt-16 text-[#2D1622] sm:pt-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 gap-10 border-b border-[#CBD5E1] pb-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[#E11D74]">
              Evening Batch · Laheriasarai, Darbhanga
            </p>
            <h2 className="font-display text-4xl font-bold uppercase leading-[0.94] tracking-[-0.02em] text-[#2D1622] sm:text-5xl">
              Step onto the mat at 4:00 PM.
            </h2>
            <p className="max-w-lg text-sm leading-relaxed text-[#5C3B4D] sm:text-base">
              {SITE_CONFIG.address.full} · {SITE_CONFIG.schedule.daysLabel},{' '}
              {SITE_CONFIG.schedule.hoursLabel}.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#E11D74] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#BE185D]"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Get Directions
              </a>

              <Link
                href="/booking"
                className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#2D1622] transition-colors hover:border-[#E11D74] hover:text-[#E11D74]"
              >
                Book a Trial
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>

              {whatsappClean && (
                <a
                  href={`https://wa.me/${whatsappClean}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#2D1622] transition-colors hover:border-[#E11D74] hover:text-[#E11D74]"
                >
                  WhatsApp
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}

              {academyData.admissionFormPdfUrl && (
                <a
                  href={academyData.admissionFormPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#2D1622] transition-colors hover:border-[#E11D74] hover:text-[#E11D74]"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Admission Form
                </a>
              )}

              {academyData.academyInfo.instagramUrl && (
                <a
                  href={academyData.academyInfo.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#2D1622] transition-colors hover:border-[#E11D74] hover:text-[#E11D74]"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                  Instagram
                </a>
              )}

              {SITE_CONFIG.phone && (
                <a
                  href={`tel:${SITE_CONFIG.phone}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#2D1622] transition-colors hover:border-[#E11D74] hover:text-[#E11D74]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call Now
                </a>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-8 sm:flex-row lg:col-span-5 lg:justify-end lg:gap-16">
            <div>
              <p className="font-mono-tech mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#64748B]">
                Navigate
              </p>
              <ul className="space-y-2.5 text-sm text-[#5C3B4D]">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="transition-colors hover:text-[#E11D74]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono-tech mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#64748B]">
                Hours
              </p>
              <p className="text-sm font-medium text-[#2D1622]">
                {SITE_CONFIG.schedule.daysLabel}
              </p>
              <p className="mt-1 font-mono-tech text-xs font-semibold text-[#E11D74] tabular-nums">
                {SITE_CONFIG.schedule.hoursLabel}
              </p>
              <p className="mt-3 text-sm text-[#64748B]">
                {SITE_CONFIG.schedule.closedLabel}
              </p>
            </div>
          </div>
        </div>

        {/* Display wordmark */}
        <div className="select-none overflow-clip py-6 sm:py-8">
          <div className="font-display text-center text-[clamp(4.5rem,20vw,15rem)] font-bold uppercase leading-[0.84] tracking-[-0.03em] text-[#CBD5E1]/70">
            YODDHA
          </div>

          {/* Developer Credit — centered right under YODDHA */}
          <div className="mt-5 flex justify-center sm:mt-7">
            <a
              href="https://www.instagram.com/mr_harshprasad"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-5 py-2.5 text-xs text-[#5C3B4D] shadow-sm transition-all duration-200 hover:border-[#E11D74] hover:shadow-md"
            >
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#64748B]">
                Designed &amp; Developed by
              </span>
              <span className="font-semibold text-[#2D1622] transition-colors group-hover:text-[#E11D74]">
                Mr Harsh Prasad
              </span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-[#E11D74] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Bottom Footer Row (now clean with 3 balanced items) */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-[#CBD5E1] pt-6 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#64748B] sm:flex-row sm:items-center">
          <span>
            © {SITE_CONFIG.seoLastModified.slice(0, 4)} {SITE_CONFIG.name}
          </span>
          <span>PWD Colony · Laheriasarai · Darbhanga 846001</span>
          <Link href="/booking" className="transition-colors hover:text-[#E11D74]">
            Book a Trial
          </Link>
        </div>
      </div>
    </footer>
  );
}
