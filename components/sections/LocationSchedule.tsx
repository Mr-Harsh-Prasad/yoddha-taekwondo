import Link from 'next/link';
import { ArrowUpRight, Clock, ExternalLink, MapPin, Navigation, Star } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { getGoogleMapsSearchUrl, getMapsDirectionsUrl } from '@/lib/site-utils';

/**
 * Academy Location & Schedule — Verified 5.0 Google rating, venue address,
 * and weekly evening batch matrix. Zero unused wrappers or client JS needed.
 */
export function LocationSchedule() {
  const directionsUrl = getMapsDirectionsUrl();
  const reviewsUrl = SITE_CONFIG.googleReviewsUrl || getGoogleMapsSearchUrl();

  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="relative scroll-mt-20 border-b border-[#FBF9F2]/10 bg-[#151422] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="mb-12">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-5 w-[2px] bg-[#A99BEA]" aria-hidden="true" />
            <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#A99BEA]">
              Visit Evening Training
            </p>
          </div>
          <h2
            id="location-heading"
            className="font-display text-4xl font-bold uppercase leading-[0.94] tracking-[-0.02em] text-[#FBF9F2] sm:text-6xl"
          >
            Location &amp; Schedule
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#BDB9D2] sm:text-base">
            Train at Polo Field Indoor Hall in Laheriasarai, Darbhanga. Evening batches
            run Monday through Saturday, 4:00 PM – 6:30 PM IST. Walk-in inquiries welcome.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12">
          {/* Left Column: Verified 5.0 Rating */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#FBF9F2]/10 bg-[#1D1B2E] p-7 sm:p-10 lg:col-span-5">
            <div>
              <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#B9B4CE]">
                Verified {SITE_CONFIG.rating.sourceLabel}
              </p>

              <div className="mt-5 flex items-baseline gap-3">
                <span className="font-display text-7xl font-bold leading-none text-[#FBF9F2] tabular-nums sm:text-8xl">
                  {SITE_CONFIG.rating.score.toFixed(1)}
                </span>
                <span className="font-display text-2xl text-[#B9B4CE]">
                  / {SITE_CONFIG.rating.maxScore.toFixed(1)}
                </span>
              </div>

              <div
                className="mt-4 flex items-center gap-1.5 text-[#F4E7A1]"
                aria-label="5 out of 5 stars"
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-[#F4E7A1] text-[#F4E7A1]" aria-hidden="true" />
                ))}
              </div>

              <p className="font-mono-tech mt-4 text-xs uppercase tracking-[0.16em] text-[#BDB9D2]">
                Based on {SITE_CONFIG.rating.reviewCount} {SITE_CONFIG.rating.sourceLabel}
              </p>

              <p className="mt-5 text-sm leading-relaxed text-[#BDB9D2] sm:text-base">
                Parents and students in Laheriasarai are welcome to visit during evening
                batch hours to observe the hall, meet the training group, and ask questions
                in person.
              </p>
            </div>

            <div className="mt-8 border-t border-[#FBF9F2]/10 pt-5">
              <a
                href={reviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.14em] text-[#FBF9F2] transition-colors hover:text-[#A99BEA]"
              >
                <span>View or Leave a Google Review</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Venue + Weekly Schedule */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#FBF9F2]/10 bg-[#1D1B2E] p-7 sm:p-10 lg:col-span-7">
            <div className="space-y-8">
              <div className="flex flex-col justify-between gap-6 border-b border-[#FBF9F2]/10 pb-7 sm:flex-row sm:items-start">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.18em] text-[#A99BEA]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span>Primary Venue</span>
                  </div>
                  <h3 className="font-display text-3xl font-bold uppercase text-[#FBF9F2] sm:text-4xl">
                    {SITE_CONFIG.address.venue}
                  </h3>
                  <p className="max-w-md text-sm leading-relaxed text-[#BDB9D2] sm:text-base">
                    {SITE_CONFIG.address.street}, {SITE_CONFIG.address.city},{' '}
                    {SITE_CONFIG.address.state} {SITE_CONFIG.address.postalCode},{' '}
                    {SITE_CONFIG.address.country}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 sm:flex-col sm:items-end">
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#A99BEA] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#151422] transition-colors hover:bg-[#F4E7A1]"
                  >
                    <Navigation className="h-4 w-4" aria-hidden="true" />
                    Get Directions
                  </a>
                  <Link
                    href="/booking"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#FBF9F2]/20 px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#FBF9F2] transition-colors hover:border-[#A99BEA] hover:text-[#A99BEA]"
                  >
                    Book a Trial
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div>
                <div className="mb-5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.18em] text-[#B9B4CE]">
                    <Clock className="h-4 w-4 text-[#A99BEA]" aria-hidden="true" />
                    <span>Weekly Schedule (IST)</span>
                  </div>
                  <span className="font-mono-tech text-xs text-[#FBF9F2]">
                    {SITE_CONFIG.schedule.hoursLabel}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2">
                  {SITE_CONFIG.schedule.weekly.map((entry) => (
                    <div
                      key={entry.day}
                      className={`flex items-center justify-between border-b border-[#FBF9F2]/10 py-3 ${
                        !entry.open ? 'sm:col-span-2' : ''
                      }`}
                    >
                      <span
                        className={`font-display text-lg uppercase tracking-[0.02em] ${
                          entry.open ? 'text-[#FBF9F2]' : 'text-[#B9B4CE]'
                        }`}
                      >
                        {entry.day}
                        {!entry.open && (
                          <span className="font-mono-tech ml-3 hidden text-[11px] uppercase tracking-[0.14em] text-[#B9B4CE]/70 sm:inline">
                            · Resumes Monday
                          </span>
                        )}
                      </span>
                      <span
                        className={`font-mono-tech text-xs tabular-nums ${
                          entry.open ? 'text-[#BDB9D2]' : 'text-[#F4E7A1]'
                        }`}
                      >
                        {entry.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#FBF9F2]/10 pt-5 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#B9B4CE]">
              <span>Walk-in inquiries accepted Mon–Sat</span>
              <span className="text-[#FBF9F2]">4:00 PM – 6:30 PM IST</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
