'use client';

import { useState } from 'react';
import { SITE_CONFIG } from '@/config/site';

/**
 * BeltJourney — Slide 09 of the Depth-Zoom Tunnel.
 * Compact interactive belt selector + featured card on mobile; 6-rank overview strip on desktop.
 */
export function BeltJourney() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = SITE_CONFIG.beltJourney[activeIndex] ?? SITE_CONFIG.beltJourney[0];

  return (
    <section
      aria-labelledby="journey-heading"
      className="relative flex h-full w-full flex-col justify-center bg-[#151422] px-5 pt-20 pb-20 sm:px-8 lg:px-14"
    >
      <div
        aria-hidden="true"
        data-depth-layer="back"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 65% 55% at 50% 52%, ${active.glowHex}, transparent 72%)`,
        }}
      />

      <div data-depth-layer="front" className="relative z-10 mx-auto w-full max-w-[1440px]">
        <div className="mb-5 flex flex-col justify-between gap-2 sm:mb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#A99BEA] sm:text-xs">
              Structured Rank Pathway
            </p>
            <h2
              id="journey-heading"
              className="font-display mt-1.5 text-3xl font-bold uppercase leading-[0.94] tracking-[-0.02em] text-[#FBF9F2] sm:text-5xl lg:text-6xl"
            >
              Belt Progression
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#BDB9D2] sm:text-base">
            Every belt is earned through consistent attendance, precision, and
            composure—never rushed.
          </p>
        </div>

        {/* Belt selector pills */}
        <div
          role="tablist"
          aria-label="Belt rank stages"
          className="mb-4 flex flex-wrap gap-2 sm:mb-6 sm:gap-2.5"
        >
          {SITE_CONFIG.beltJourney.map((stage, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={stage.rank}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors sm:px-4 sm:py-2 sm:text-xs ${
                  isActive
                    ? 'border-[#A99BEA] bg-[#A99BEA]/15 text-[#FBF9F2]'
                    : 'border-[#FBF9F2]/12 bg-[#1D1B2E]/70 text-[#B9B4CE] hover:border-[#FBF9F2]/30 hover:text-[#FBF9F2]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="h-2.5 w-5 rounded-sm border border-[#FBF9F2]/25 sm:w-6"
                  style={{ backgroundColor: stage.beltHex }}
                />
                <span>{stage.rank}</span>
              </button>
            );
          })}
        </div>

        {/* Featured active belt panel */}
        <div className="grid grid-cols-1 items-center gap-5 rounded-2xl border border-[#FBF9F2]/12 bg-[#1D1B2E] p-5 sm:p-9 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <div
                className="relative h-4 w-16 overflow-hidden rounded-sm border border-[#FBF9F2]/20 sm:w-20"
                style={{ backgroundColor: active.beltHex }}
                aria-hidden="true"
              >
                {active.beltStripeHex && (
                  <span className="absolute bottom-0 right-1.5 top-0 w-2 bg-[#F4E7A1]" />
                )}
              </div>
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#B9B4CE] sm:text-xs">
                Stage {active.index} / 06
              </span>
            </div>

            <p className="font-mono-tech mt-3 text-[10px] uppercase tracking-[0.2em] text-[#A99BEA] sm:mt-4 sm:text-xs">
              {active.subtitle}
            </p>
            <h3 className="font-display mt-1 text-4xl font-bold uppercase leading-none text-[#FBF9F2] sm:text-6xl">
              {active.beltName}
            </h3>
            <p className="font-display mt-2 text-lg uppercase tracking-[0.02em] text-[#F4E7A1] sm:text-xl">
              {active.focus}
            </p>
          </div>

          <div className="lg:col-span-7">
            <p className="text-sm leading-relaxed text-[#BDB9D2] sm:text-lg">
              {active.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2 sm:mt-6">
              {active.pillars.map((pillar) => (
                <span
                  key={pillar}
                  className="rounded-full border border-[#FBF9F2]/12 bg-[#151422] px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#FBF9F2] sm:px-4 sm:py-1.5 sm:text-[11px]"
                >
                  {pillar}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* All 6 ranks strip on desktop/tablet */}
        <div className="mt-5 hidden grid-cols-6 gap-3 md:grid">
          {SITE_CONFIG.beltJourney.map((stage, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={stage.rank}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`rounded-xl border p-3.5 text-left transition-colors ${
                  isActive
                    ? 'border-[#A99BEA] bg-[#1D1B2E]'
                    : 'border-[#FBF9F2]/10 bg-[#1D1B2E]/45 hover:border-[#FBF9F2]/25'
                }`}
              >
                <div
                  className="mb-2.5 h-2 w-full rounded-sm border border-[#FBF9F2]/15"
                  style={{ backgroundColor: stage.beltHex }}
                  aria-hidden="true"
                />
                <span className="font-mono-tech block text-[10px] text-[#B9B4CE]">
                  {stage.index} · {stage.subtitle}
                </span>
                <span className="font-display mt-0.5 block text-lg font-bold uppercase text-[#FBF9F2]">
                  {stage.rank}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
