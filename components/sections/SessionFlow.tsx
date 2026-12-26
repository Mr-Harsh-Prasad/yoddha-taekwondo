'use client';

import { useState } from 'react';
import { Check, Clock } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';

/**
 * SessionFlow — Slide 06 of the Depth-Zoom Tunnel.
 * Mobile uses a crisp 2-tab switcher (Class Flow | First-Day Checklist) so nothing clips;
 * desktop displays both columns side-by-side.
 */
export function SessionFlow() {
  const [mobileTab, setMobileTab] = useState<'flow' | 'checklist'>('flow');

  return (
    <section
      aria-labelledby="class-flow-heading"
      className="relative flex h-full w-full flex-col justify-center bg-[#151422] px-5 pt-20 pb-20 sm:px-8 lg:px-14"
    >
      <div data-depth-layer="front" className="mx-auto w-full max-w-[1440px]">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3 sm:mb-8">
          <div>
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#A99BEA] sm:text-xs">
              Inside an Evening Batch
            </p>
            <h2
              id="class-flow-heading"
              className="font-display mt-1.5 text-3xl font-bold uppercase leading-[0.94] tracking-[-0.02em] text-[#FBF9F2] sm:text-5xl lg:text-6xl"
            >
              What Happens in Class
            </h2>
          </div>

          {/* Mobile switcher */}
          <div
            role="tablist"
            aria-label="Class flow view"
            className="inline-flex rounded-full border border-[#FBF9F2]/12 bg-[#1D1B2E] p-1 lg:hidden"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mobileTab === 'flow'}
              onClick={() => setMobileTab('flow')}
              className={`rounded-full px-3.5 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] transition-colors ${
                mobileTab === 'flow'
                  ? 'bg-[#A99BEA] font-semibold text-[#151422]'
                  : 'text-[#B9B4CE]'
              }`}
            >
              Class Flow
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mobileTab === 'checklist'}
              onClick={() => setMobileTab('checklist')}
              className={`rounded-full px-3.5 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] transition-colors ${
                mobileTab === 'checklist'
                  ? 'bg-[#A99BEA] font-semibold text-[#151422]'
                  : 'text-[#B9B4CE]'
              }`}
            >
              1st Day List
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
          {/* 4-step class flow */}
          <div
            className={`lg:col-span-8 lg:block ${
              mobileTab === 'flow' ? 'block' : 'hidden'
            }`}
          >
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {SITE_CONFIG.sessionFlow.map((item) => (
                <article
                  key={item.step}
                  className="rounded-2xl border border-[#FBF9F2]/12 bg-[#1D1B2E] p-4 sm:p-6"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[9px] uppercase tracking-[0.16em] text-[#A99BEA] sm:text-xs">
                      Step {item.step}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono-tech text-[9px] uppercase tracking-[0.1em] text-[#F4E7A1] sm:text-[11px]">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {item.duration}
                    </span>
                  </div>
                  <h3 className="font-display mt-2.5 text-lg font-bold uppercase leading-[1.06] text-[#FBF9F2] sm:mt-3.5 sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[11px] leading-snug text-[#BDB9D2] sm:mt-2 sm:text-sm sm:leading-relaxed">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* First-day checklist */}
          <div
            className={`flex flex-col justify-between rounded-2xl border border-[#A99BEA]/25 bg-[#1D1B2E] p-5 sm:p-7 lg:col-span-4 lg:flex ${
              mobileTab === 'checklist' ? 'flex' : 'hidden'
            }`}
          >
            <div>
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#F4E7A1] sm:text-xs">
                For New Students
              </p>
              <h3 className="font-display mt-1.5 text-2xl font-bold uppercase leading-[1.0] text-[#FBF9F2] sm:text-3xl">
                First-Day Checklist
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#BDB9D2] sm:text-sm">
                No uniform or sparring gear required for your first trial evening:
              </p>

              <ul className="mt-4 space-y-3 sm:mt-5">
                {SITE_CONFIG.firstDayChecklist.map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5 text-xs text-[#FBF9F2] sm:text-sm">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#A99BEA]/20 text-[#A99BEA]">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span className="leading-snug sm:leading-relaxed">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 border-t border-[#FBF9F2]/10 pt-4 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#B9B4CE]">
              {SITE_CONFIG.schedule.daysLabel} · {SITE_CONFIG.schedule.hoursLabel}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
