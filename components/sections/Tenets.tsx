'use client';

import { useState } from 'react';
import { SITE_CONFIG } from '@/config/site';

/**
 * Tenets — Slide 08 of the Depth-Zoom Tunnel.
 * Interactive pill selector + featured card on mobile portrait; full 5-column grid on desktop.
 */
export function Tenets() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = SITE_CONFIG.tenets[activeIdx] ?? SITE_CONFIG.tenets[0];

  return (
    <section
      aria-labelledby="tenets-heading"
      className="relative flex h-full w-full flex-col justify-center bg-[#1D1B2E] px-5 pt-20 pb-20 sm:px-8 lg:px-14"
    >
      <div data-depth-layer="front" className="mx-auto w-full max-w-[1440px]">
        <div className="mb-6 flex flex-col justify-between gap-3 sm:mb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#A99BEA] sm:text-xs">
              Core Values
            </p>
            <h2
              id="tenets-heading"
              className="font-display mt-1.5 text-3xl font-bold uppercase leading-[0.94] tracking-[-0.02em] text-[#FBF9F2] sm:text-5xl lg:text-6xl"
            >
              Five Tenets of Taekwondo
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#BDB9D2] sm:text-base">
            Physical skill is only half the discipline. Every class reinforces five
            timeless principles on and off the mat.
          </p>
        </div>

        {/* Mobile interactive view */}
        <div className="lg:hidden">
          <div
            role="tablist"
            aria-label="Five tenets of Taekwondo"
            className="mb-4 flex flex-wrap gap-2"
          >
            {SITE_CONFIG.tenets.map((tenet, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={tenet.index}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIdx(idx)}
                  className={`rounded-full border px-3.5 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.12em] transition-colors ${
                    isActive
                      ? 'border-[#A99BEA] bg-[#A99BEA] font-semibold text-[#151422]'
                      : 'border-[#FBF9F2]/12 bg-[#151422] text-[#B9B4CE]'
                  }`}
                >
                  {tenet.index} · {tenet.title}
                </button>
              );
            })}
          </div>

          <article className="rounded-2xl border border-[#FBF9F2]/12 bg-[#151422] p-6">
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-mono-tech text-xs text-[#F4E7A1]">
                Tenet {active.index} / 05
              </span>
              <span className="font-mono-tech text-[11px] text-[#B9B4CE]">
                {active.korean}
              </span>
            </div>
            <h3 className="font-display mt-3 text-4xl font-bold uppercase text-[#FBF9F2]">
              {active.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#BDB9D2]">
              {active.description}
            </p>
          </article>
        </div>

        {/* Desktop 5-column showcase */}
        <div className="hidden gap-4 lg:grid lg:grid-cols-5">
          {SITE_CONFIG.tenets.map((tenet) => (
            <article
              key={tenet.index}
              className="flex flex-col justify-between rounded-2xl border border-[#FBF9F2]/12 bg-[#151422] p-6 transition-colors duration-200 hover:border-[#A99BEA]/55"
            >
              <div>
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#F4E7A1]">
                  {tenet.index}
                </span>
                <p className="font-mono-tech mt-2 text-[11px] tracking-[0.06em] text-[#B9B4CE]">
                  {tenet.korean}
                </p>
                <h3 className="font-display mt-3 text-2xl font-bold uppercase text-[#FBF9F2]">
                  {tenet.title}
                </h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#BDB9D2]">
                {tenet.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
