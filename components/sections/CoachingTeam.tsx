import { ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';

/**
 * CoachingTeam — Slide 10 of the Depth-Zoom Tunnel.
 * Clean compact cards on mobile portrait, 3-column grid on desktop.
 */
export function CoachingTeam() {
  return (
    <section
      aria-labelledby="coaching-heading"
      className="relative flex h-full w-full flex-col justify-center bg-[#1D1B2E] px-5 pt-20 pb-20 sm:px-8 lg:px-14"
    >
      <div data-depth-layer="front" className="mx-auto w-full max-w-[1440px]">
        <div className="mb-5 flex flex-col justify-between gap-2 sm:mb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#A99BEA] sm:text-xs">
              Coaching Approach
            </p>
            <h2
              id="coaching-heading"
              className="font-display mt-1.5 text-3xl font-bold uppercase leading-[0.94] tracking-[-0.02em] text-[#FBF9F2] sm:text-5xl lg:text-6xl"
            >
              Guided on Every Rep
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#BDB9D2] sm:text-base">
            Meet our coaching team in person during evening training hours at Polo Field
            Indoor Hall.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:gap-5 md:grid-cols-3">
          {SITE_CONFIG.coaches.map((coach) => (
            <article
              key={coach.id}
              className="flex flex-col justify-between rounded-2xl border border-[#FBF9F2]/12 bg-[#151422] p-3.5 sm:p-7"
            >
              <div>
                <div className="flex items-center gap-3 md:block">
                  <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#A99BEA]/30 bg-[#A99BEA]/10 text-[#A99BEA] sm:h-10 sm:w-10">
                    <ShieldCheck className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                  </div>
                  <div className="md:mt-4">
                    <p className="font-mono-tech text-[9px] uppercase tracking-[0.18em] text-[#F4E7A1] sm:text-[11px]">
                      {coach.role}
                    </p>
                    <h3 className="font-display text-xl font-bold uppercase leading-tight text-[#FBF9F2] sm:mt-1 sm:text-2xl">
                      {coach.title}
                    </h3>
                  </div>
                </div>
                <p className="mt-2.5 text-xs leading-snug text-[#BDB9D2] sm:mt-3 sm:text-sm sm:leading-relaxed">
                  {coach.summary}
                </p>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[#FBF9F2]/10 pt-3 sm:mt-5 sm:gap-2 sm:pt-4">
                {coach.focus.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#FBF9F2]/12 bg-[#1D1B2E] px-2.5 py-0.5 font-mono-tech text-[9px] uppercase tracking-[0.1em] text-[#B9B4CE] sm:px-3 sm:py-1 sm:text-[10px]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
