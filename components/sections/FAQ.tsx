'use client';

import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';

/**
 * FAQ — Accessible smooth-height accordion styled for Cream / Rose Pink / Silver theme.
 * Copy matches server-rendered FAQPage JSON-LD word-for-word.
 */
export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(SITE_CONFIG.faqs[0]?.id ?? null);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative scroll-mt-20 border-y border-[#CBD5E1] bg-[#FFF5F8]/80 py-20 text-[#2D1622] sm:py-24"
    >
      <div className="mx-auto max-w-[1520px] px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-5 w-[2px] bg-[#E11D74]" />
              <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.22em] text-[#E11D74]">
                Questions &amp; Answers
              </p>
            </div>
            <h2
              id="faq-heading"
              className="font-display text-4xl font-bold uppercase leading-[0.94] tracking-[-0.02em] text-[#2D1622] sm:text-5xl"
            >
              Before Your First Session
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[#5C3B4D] sm:text-base">
              Practical answers for parents and students around Laheriasarai and Darbhanga
              planning to visit our evening batch.
            </p>

            <div className="mt-8 flex items-center gap-3 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#5C3B4D]">
              <span className="h-8 w-2 rounded-full bg-[#E11D74]" />
              <span>Monday – Saturday · 4:00 PM – 6:30 PM IST</span>
            </div>
          </div>

          <div className="divide-y divide-[#CBD5E1] border-y border-[#CBD5E1] lg:col-span-8">
            {SITE_CONFIG.faqs.map((faq, idx) => {
              const isOpen = openId === faq.id;
              const panelId = `faq-panel-${faq.id}`;
              const triggerId = `faq-trigger-${faq.id}`;

              return (
                <div key={faq.id}>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D74]"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span className="font-mono-tech text-xs font-semibold text-[#E11D74] tabular-nums">
                        0{idx + 1}
                      </span>
                      <span className="font-display text-xl font-semibold uppercase tracking-[0.01em] text-[#2D1622] transition-colors group-hover:text-[#E11D74] sm:text-2xl">
                        {faq.question}
                      </span>
                    </div>

                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#CBD5E1] bg-white text-[#2D1622] transition-all duration-200 group-hover:border-[#E11D74] group-hover:bg-[#E11D74] group-hover:text-white">
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className="grid transition-[grid-template-rows,opacity] duration-300 ease-out"
                    style={{
                      gridTemplateRows: isOpen ? '1fr' : '0fr',
                      opacity: isOpen ? 1 : 0,
                    }}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-2xl pb-6 pl-8 pr-4 text-sm leading-relaxed text-[#5C3B4D] sm:pl-12 sm:text-base">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
