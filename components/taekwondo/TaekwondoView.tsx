'use client';

import { useMemo, useState } from 'react';
import { Check, Clock, Search, X } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';

type Category = 'all' | 'programs' | 'belts' | 'tenets' | 'technique' | 'flow';

const CATEGORIES: { id: Category; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'programs', label: 'Programs' },
  { id: 'belts', label: 'Belts' },
  { id: 'tenets', label: 'Tenets' },
  { id: 'technique', label: 'Technique' },
  { id: 'flow', label: 'Class Flow' },
];

function matchesQuery(q: string, fields: (string | undefined)[]) {
  if (!q) return true;
  return fields.some((f) => f?.toLowerCase().includes(q));
}

export function TaekwondoView() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category>('all');
  const [expandedProgram, setExpandedProgram] = useState<string | null>(null);

  const q = query.trim().toLowerCase();

  const filteredPrograms = useMemo(() => {
    if (category !== 'all' && category !== 'programs') return [];
    return SITE_CONFIG.programs.filter((p) =>
      matchesQuery(q, [p.title, p.shortTag, p.summary, p.overview, p.beltFocus, p.idealFor, ...p.whatYouLearn])
    );
  }, [category, q]);

  const filteredBelts = useMemo(() => {
    if (category !== 'all' && category !== 'belts') return [];
    return SITE_CONFIG.beltJourney.filter((b) =>
      matchesQuery(q, [b.rank, b.subtitle, b.beltName, b.focus, b.description, ...b.pillars])
    );
  }, [category, q]);

  const filteredTenets = useMemo(() => {
    if (category !== 'all' && category !== 'tenets') return [];
    return SITE_CONFIG.tenets.filter((t) =>
      matchesQuery(q, [t.korean, t.title, t.description])
    );
  }, [category, q]);

  const filteredAnatomy = useMemo(() => {
    if (category !== 'all' && category !== 'technique') return [];
    return SITE_CONFIG.anatomyStages.filter((s) =>
      matchesQuery(q, [s.label, s.headline, s.detail, s.focus, s.cue])
    );
  }, [category, q]);

  const filteredFlow = useMemo(() => {
    if (category !== 'all' && category !== 'flow') return [];
    return SITE_CONFIG.sessionFlow.filter((step) =>
      matchesQuery(q, [step.title, step.description, step.duration])
    );
  }, [category, q]);

  const showChecklist =
    (category === 'all' || category === 'flow') &&
    (!q || matchesQuery(q, ['first day checklist uniform water bottle dobok arrival', ...SITE_CONFIG.firstDayChecklist]));

  const totalResults =
    filteredPrograms.length +
    filteredBelts.length +
    filteredTenets.length +
    filteredAnatomy.length +
    filteredFlow.length +
    (showChecklist ? 1 : 0);

  return (
    <div className="min-h-full bg-gradient-to-b from-[#FDF8F3] via-[#FFF4F8] to-[#F1F5F9] px-5 pt-16 pb-[calc(96px+env(safe-area-inset-bottom))] text-[#2D1622] sm:px-8 lg:px-14">
      <div className="mx-auto max-w-[1120px]">
        {/* Header */}
        <header className="mb-6">
          <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E11D74] sm:text-xs">
            Knowledge &amp; Syllabus
          </p>
          <h1 className="font-display mt-1.5 text-4xl font-bold uppercase leading-[0.94] tracking-[-0.02em] text-[#2D1622] sm:text-5xl">
            Taekwondo Guide
          </h1>
          <p className="mt-2 max-w-xl text-xs leading-relaxed text-[#5C3B4D] sm:text-sm">
            Programs, belt progression, five Korean tenets, kick technique breakdown,
            and evening class flow — searchable in one place.
          </p>
        </header>

        {/* Compact Search & Category Chips */}
        <div className="sticky top-0 z-20 -mx-5 mb-7 border-b border-[#CBD5E1] bg-[#FDF8F3]/92 px-5 py-3 backdrop-blur-md sm:-mx-8 sm:px-8 lg:-mx-14 lg:px-14">
          <div className="mx-auto max-w-[1120px] space-y-2.5">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tenets, belts, kicks, poomsae, kyorugi..."
                aria-label="Search Taekwondo theory and syllabus"
                className="h-11 w-full rounded-full border border-[#CBD5E1] bg-white pl-10 pr-10 text-sm text-[#2D1622] shadow-sm placeholder:text-[#94A3B8] focus:border-[#E11D74] focus:outline-none focus:ring-2 focus:ring-[#FBCFE8]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#7E586B] hover:text-[#E11D74]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div
              className="no-scrollbar flex gap-2 overflow-x-auto pb-0.5"
              data-no-tab-swipe="true"
              role="tablist"
              aria-label="Filter Taekwondo categories"
            >
              {CATEGORIES.map((chip) => {
                const active = category === chip.id;
                return (
                  <button
                    key={chip.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(chip.id)}
                    className={`shrink-0 rounded-full border px-3.5 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] transition-colors ${
                      active
                        ? 'border-[#E11D74] bg-[#E11D74] font-semibold text-white shadow-sm'
                        : 'border-[#CBD5E1] bg-white/90 text-[#5C3B4D] hover:border-[#F472B6] hover:bg-[#FCE7F3] hover:text-[#2D1622]'
                    }`}
                  >
                    {chip.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {totalResults === 0 && (
          <div className="rounded-2xl border border-[#CBD5E1] bg-white/90 p-8 text-center shadow-sm">
            <p className="font-display text-xl uppercase text-[#2D1622]">
              No matching topics
            </p>
            <p className="mt-1 text-xs text-[#5C3B4D]">
              Try searching for &ldquo;poomsae&rdquo;, &ldquo;white&rdquo;, &ldquo;courtesy&rdquo;, or &ldquo;sparring&rdquo;.
            </p>
          </div>
        )}

        <div className="space-y-10">
          {/* Five Tenets (Korean Terminology) */}
          {filteredTenets.length > 0 && (
            <section aria-labelledby="tkd-tenets-heading">
              <div className="mb-3 flex items-baseline justify-between">
                <h2
                  id="tkd-tenets-heading"
                  className="font-display text-2xl font-bold uppercase text-[#2D1622] sm:text-3xl"
                >
                  Five Tenets of Taekwondo
                </h2>
                <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E11D74]">
                  Korean Terminology
                </span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {filteredTenets.map((tenet) => (
                  <article
                    key={tenet.index}
                    className="rounded-2xl border border-[#CBD5E1] bg-white/95 p-4 shadow-sm sm:p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-[10px] font-semibold text-[#E11D74]">
                        {tenet.index} / 05
                      </span>
                      <span className="rounded-full bg-[#FCE7F3] px-2.5 py-0.5 font-mono-tech text-[10px] text-[#9D174D]">
                        {tenet.korean}
                      </span>
                    </div>
                    <h3 className="font-display mt-2 text-2xl font-bold uppercase text-[#2D1622]">
                      {tenet.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5C3B4D] sm:text-sm">
                      {tenet.description}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* Belt Progression */}
          {filteredBelts.length > 0 && (
            <section aria-labelledby="tkd-belts-heading">
              <div className="mb-3 flex items-baseline justify-between">
                <h2
                  id="tkd-belts-heading"
                  className="font-display text-2xl font-bold uppercase text-[#2D1622] sm:text-3xl"
                >
                  Belt Progression
                </h2>
                <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E11D74]">
                  White → Black
                </span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {filteredBelts.map((stage) => (
                  <article
                    key={stage.rank}
                    className="rounded-2xl border border-[#CBD5E1] bg-white/95 p-4 shadow-sm sm:p-5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className="relative h-3.5 w-12 overflow-hidden rounded-sm border border-[#94A3B8]"
                          style={{ backgroundColor: stage.beltHex }}
                        >
                          {stage.beltStripeHex && (
                            <span className="absolute bottom-0 right-1 top-0 w-1.5 bg-[#F4E7A1]" />
                          )}
                        </span>
                        <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#64748B]">
                          Stage {stage.index}
                        </span>
                      </div>
                      <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E11D74]">
                        {stage.subtitle}
                      </span>
                    </div>
                    <h3 className="font-display mt-2.5 text-2xl font-bold uppercase text-[#2D1622]">
                      {stage.beltName}
                    </h3>
                    <p className="font-mono-tech mt-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9D174D]">
                      {stage.focus}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#5C3B4D] sm:text-sm">
                      {stage.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {stage.pillars.map((pillar) => (
                        <span
                          key={pillar}
                          className="rounded-full border border-[#CBD5E1] bg-[#F8FAFC] px-2.5 py-0.5 font-mono-tech text-[9px] uppercase tracking-[0.1em] text-[#334155]"
                        >
                          {pillar}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* Technique: Anatomy of a Kick */}
          {filteredAnatomy.length > 0 && (
            <section aria-labelledby="tkd-technique-heading">
              <div className="mb-3 flex items-baseline justify-between">
                <h2
                  id="tkd-technique-heading"
                  className="font-display text-2xl font-bold uppercase text-[#2D1622] sm:text-3xl"
                >
                  Anatomy of a Kick
                </h2>
                <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E11D74]">
                  4 Phases
                </span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {filteredAnatomy.map((stage) => (
                  <article
                    key={stage.id}
                    className="rounded-2xl border border-[#CBD5E1] bg-white/95 p-4 shadow-sm sm:p-5"
                  >
                    <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.14em]">
                      <span className="font-semibold text-[#E11D74]">Phase {stage.index}</span>
                      <span className="text-[#64748B]">{stage.focus}</span>
                    </div>
                    <h3 className="font-display mt-2 text-xl font-bold uppercase text-[#2D1622] sm:text-2xl">
                      {stage.label} — {stage.headline}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5C3B4D] sm:text-sm">
                      {stage.detail}
                    </p>
                    <p className="mt-2.5 border-t border-[#E2E8F0] pt-2.5 font-mono-tech text-[10px] text-[#334155]">
                      Cue: {stage.cue}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* Programs (All 7 tracks) */}
          {filteredPrograms.length > 0 && (
            <section aria-labelledby="tkd-programs-heading">
              <div className="mb-3 flex items-baseline justify-between">
                <h2
                  id="tkd-programs-heading"
                  className="font-display text-2xl font-bold uppercase text-[#2D1622] sm:text-3xl"
                >
                  Training Programs
                </h2>
                <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E11D74]">
                  {filteredPrograms.length} Tracks
                </span>
              </div>
              <div className="space-y-2.5">
                {filteredPrograms.map((program) => {
                  const isOpen = expandedProgram === program.id;
                  return (
                    <article
                      key={program.id}
                      className="overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white/95 shadow-sm"
                    >
                      <button
                        type="button"
                        onClick={() => setExpandedProgram(isOpen ? null : program.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-start justify-between gap-4 p-4 text-left sm:p-5"
                      >
                        <div>
                          <p className="font-mono-tech text-[9px] font-semibold uppercase tracking-[0.16em] text-[#E11D74] sm:text-[10px]">
                            Track {program.index} · {program.beltFocus}
                          </p>
                          <h3 className="font-display mt-1 text-xl font-bold uppercase text-[#2D1622] sm:text-2xl">
                            {program.title}
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-[#5C3B4D] sm:text-sm">
                            {program.summary}
                          </p>
                        </div>
                        <span className="mt-1 shrink-0 rounded-full border border-[#F472B6]/60 bg-[#FCE7F3] px-2.5 py-1 font-mono-tech text-[9px] font-semibold uppercase tracking-[0.12em] text-[#9D174D]">
                          {isOpen ? 'Less' : 'Details'}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="border-t border-[#E2E8F0] bg-[#FFF5F8] p-4 sm:p-5">
                          <p className="text-xs leading-relaxed text-[#5C3B4D] sm:text-sm">
                            {program.overview}
                          </p>
                          <ul className="mt-3 space-y-1.5">
                            {program.whatYouLearn.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2 text-xs text-[#2D1622] sm:text-sm"
                              >
                                <Check
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E11D74]"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                          <p className="mt-3 border-t border-[#E2E8F0] pt-2.5 font-mono-tech text-[10px] text-[#64748B]">
                            {program.scheduleNote}
                          </p>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* Class Flow + First-Day Checklist */}
          {(filteredFlow.length > 0 || showChecklist) && (
            <section aria-labelledby="tkd-flow-heading">
              <div className="mb-3 flex items-baseline justify-between">
                <h2
                  id="tkd-flow-heading"
                  className="font-display text-2xl font-bold uppercase text-[#2D1622] sm:text-3xl"
                >
                  Evening Class Flow
                </h2>
                <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E11D74]">
                  4:00 – 6:30 PM IST
                </span>
              </div>

              {filteredFlow.length > 0 && (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {filteredFlow.map((item) => (
                    <article
                      key={item.step}
                      className="rounded-2xl border border-[#CBD5E1] bg-white/95 p-4 shadow-sm sm:p-5"
                    >
                      <div className="flex items-center justify-between gap-2 font-mono-tech text-[10px] uppercase tracking-[0.14em]">
                        <span className="font-semibold text-[#E11D74]">Step {item.step}</span>
                        <span className="inline-flex items-center gap-1 text-[#64748B]">
                          <Clock className="h-3 w-3 text-[#E11D74]" aria-hidden="true" />
                          {item.duration}
                        </span>
                      </div>
                      <h3 className="font-display mt-2 text-xl font-bold uppercase text-[#2D1622]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#5C3B4D] sm:text-sm">
                        {item.description}
                      </p>
                    </article>
                  ))}
                </div>
              )}

              {showChecklist && (
                <div className="mt-3 rounded-2xl border border-[#F472B6]/45 bg-[#FFF5F8] p-4 shadow-sm sm:p-5">
                  <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E11D74]">
                    For New Students
                  </p>
                  <h3 className="font-display mt-1 text-xl font-bold uppercase text-[#2D1622]">
                    First-Day Checklist
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {SITE_CONFIG.firstDayChecklist.map((tip) => (
                      <li key={tip} className="flex items-start gap-2.5 text-xs text-[#2D1622] sm:text-sm">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E11D74]"
                          aria-hidden="true"
                        />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
