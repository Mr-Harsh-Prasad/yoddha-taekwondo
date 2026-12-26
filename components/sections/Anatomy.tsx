'use client';

import { useState } from 'react';
import { SITE_CONFIG } from '@/config/site';

const STAGES = SITE_CONFIG.anatomyStages;

/**
 * Anatomy — Slide 05 of the Depth-Zoom Tunnel.
 * Compact portrait-safe interactive 4-phase kick technique breakdown.
 */
export function Anatomy() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = STAGES[activeIdx] ?? STAGES[0];

  return (
    <section
      aria-labelledby="anatomy-heading"
      className="relative flex h-full w-full flex-col justify-center bg-[#151422] px-5 pt-20 pb-20 sm:px-8 lg:px-14"
    >
      <div data-depth-layer="front" className="mx-auto w-full max-w-[1440px]">
        <div className="mb-4 flex flex-col justify-between gap-2 sm:mb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#A99BEA] sm:text-xs">
              Technique Breakdown
            </p>
            <h2
              id="anatomy-heading"
              className="font-display mt-1.5 text-3xl font-bold uppercase leading-[0.94] tracking-[-0.02em] text-[#FBF9F2] sm:text-5xl lg:text-6xl"
            >
              Anatomy of a Kick
            </h2>
          </div>
          <p className="hidden max-w-md text-sm leading-relaxed text-[#BDB9D2] sm:block sm:text-base">
            Every clean kick follows four disciplined phases. Tap each stage to see
            what coaches look for on the mat.
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-4 sm:gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Compact photography frame */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-[#FBF9F2]/12 bg-[#1D1B2E]">
              <img
                src="/images/action-scrub.jpg"
                alt="Taekwondo athlete demonstrating an extended kick with balanced posture"
                loading="lazy"
                className="aspect-[16/9] w-full object-cover object-center lg:aspect-[4/3]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#151422]/85 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 sm:bottom-5 sm:left-5">
                <span className="font-mono-tech text-[9px] uppercase tracking-[0.2em] text-[#F4E7A1] sm:text-[10px]">
                  Phase {active.index} / 0{STAGES.length}
                </span>
                <p className="font-display mt-0.5 text-xl font-bold uppercase text-[#FBF9F2] sm:text-3xl">
                  {active.label} — {active.focus}
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Phase Tabs & Detail */}
          <div className="flex flex-col gap-3 sm:gap-5 lg:col-span-6">
            <div
              role="tablist"
              aria-label="Kick technique phases"
              className="grid grid-cols-4 gap-2"
            >
              {STAGES.map((stage, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIdx(idx)}
                    className={`rounded-xl border px-2 py-2.5 text-center transition-colors duration-200 sm:px-3 sm:py-3 sm:text-left ${
                      isActive
                        ? 'border-[#A99BEA] bg-[#A99BEA]/15 text-[#FBF9F2]'
                        : 'border-[#FBF9F2]/10 bg-[#1D1B2E]/65 text-[#B9B4CE] hover:border-[#A99BEA]/40 hover:text-[#FBF9F2]'
                    }`}
                  >
                    <span className="block font-mono-tech text-[9px] tracking-[0.12em] text-[#A99BEA] sm:text-[10px]">
                      {stage.index}
                    </span>
                    <span className="font-display mt-0.5 block text-xs font-semibold uppercase tracking-[0.02em] sm:text-base">
                      {stage.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl border border-[#FBF9F2]/12 bg-[#1D1B2E] p-4 sm:p-8">
              <h3 className="font-display text-2xl font-bold uppercase leading-[1.0] text-[#FBF9F2] sm:text-4xl">
                {active.headline}
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-[#BDB9D2] sm:mt-3.5 sm:text-base">
                {active.detail}
              </p>
              <div className="mt-3.5 border-t border-[#FBF9F2]/10 pt-3 sm:mt-5 sm:pt-4">
                <span className="font-mono-tech text-[9px] uppercase tracking-[0.18em] text-[#F4E7A1] sm:text-[10px]">
                  Coaching Cue
                </span>
                <p className="mt-1 text-xs font-medium text-[#FBF9F2] sm:text-sm">
                  {active.cue}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
