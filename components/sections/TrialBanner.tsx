import Link from 'next/link';
import { ArrowUpRight, Navigation } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { getMapsDirectionsUrl } from '@/lib/site-utils';

/**
 * TrialBanner — Clear final conversion banner inviting visitors to book or visit.
 */
export function TrialBanner() {
  const directionsUrl = getMapsDirectionsUrl();

  return (
    <section
      aria-labelledby="trial-banner-heading"
      className="relative overflow-hidden border-b border-[#FBF9F2]/10 bg-[#151422] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="relative overflow-hidden rounded-3xl border border-[#A99BEA]/25 bg-[#1D1B2E] p-8 sm:p-12 lg:p-16">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <img
              src="/images/mat-light-architecture.jpg"
              alt=""
              loading="lazy"
              className="h-full w-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#151422]/95 via-[#1D1B2E]/88 to-[#1D1B2E]/70" />
          </div>

          <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#F4E7A1]">
                Start Your First Evening
              </p>
              <h2
                id="trial-banner-heading"
                className="font-display mt-3 text-4xl font-bold uppercase leading-[0.94] tracking-[-0.02em] text-[#FBF9F2] sm:text-6xl"
              >
                Ready to Step Onto the Mat?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#BDB9D2] sm:text-base">
                Book a trial session at {SITE_CONFIG.address.venue} or walk in
                during evening training hours — {SITE_CONFIG.schedule.daysLabel},{' '}
                {SITE_CONFIG.schedule.hoursLabel}.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <Link
                href="/booking"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#A99BEA] px-7 text-xs font-bold uppercase tracking-[0.16em] text-[#151422] transition-colors duration-200 hover:bg-[#F4E7A1]"
              >
                Book a Trial
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#FBF9F2]/25 px-6 text-xs font-bold uppercase tracking-[0.16em] text-[#FBF9F2] transition-colors duration-200 hover:border-[#A99BEA] hover:text-[#A99BEA]"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
