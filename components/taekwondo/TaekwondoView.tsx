'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, Clock, Search, Volume2, X } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { DICTIONARY } from '@/config/translations';

type Category = 'all' | 'programs' | 'belts' | 'tenets' | 'technique' | 'flow';

const CATEGORIES: { id: Category; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'programs', label: 'Programs' },
  { id: 'belts', label: 'Belts' },
  { id: 'tenets', label: 'Tenets' },
  { id: 'technique', label: 'Technique' },
  { id: 'flow', label: 'Class Flow' },
];

const BELT_PROGRESS_KEY = 'yoddha_belt_progress_v1';
const FIRST_DAY_KEY = 'yoddha_first_day_v1';

interface BeltProgressState {
  [rank: string]: boolean[];
}

function loadBeltProgress(): BeltProgressState {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(BELT_PROGRESS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveBeltProgress(progress: BeltProgressState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(BELT_PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // ignore
  }
}

function loadFirstDayChecklist(): boolean[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(FIRST_DAY_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveFirstDayChecklist(checked: boolean[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(FIRST_DAY_KEY, JSON.stringify(checked));
  } catch {
    // ignore
  }
}

function matchesQuery(q: string, fields: (string | undefined)[]) {
  if (!q) return true;
  return fields.some((f) => f?.toLowerCase().includes(q));
}

function speakKorean(text: string): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'ko-KR';
  utterance.rate = 0.9;
  utterance.pitch = 1.1;
  window.speechSynthesis.speak(utterance);
}

const CLASS_COMMANDS = [
  { korean: '차렷', romanized: 'Charyeot', english: 'Attention' },
  { korean: '경례', romanized: 'Kyungnye', english: 'Bow' },
  { korean: '준비', romanized: 'Joonbi', english: 'Ready' },
  { korean: '시작', romanized: 'Shijak', english: 'Begin' },
  { korean: '그만', romanized: 'Keuman', english: 'Stop' },
];

export function TaekwondoView() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category>('all');
  const [expandedProgram, setExpandedProgram] = useState<string | null>(null);
  const [speaking, setSpeaking] = useState<string | null>(null);
  const [beltProgress, setBeltProgress] = useState<BeltProgressState>(() => {
    if (typeof window === 'undefined') return {};
    return loadBeltProgress();
  });
  const [firstDayChecked, setFirstDayChecked] = useState<boolean[]>(() => {
    if (typeof window === 'undefined') return [];
    return loadFirstDayChecklist();
  });
  const synthRef = useRef<SpeechSynthesis | null>(null);

  const { lang } = useLanguage();
  const t = DICTIONARY[lang];

  const q = query.trim().toLowerCase();

  // Initialize speech synthesis reference on mount
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      synthRef.current = window.speechSynthesis;
    }
  }, []);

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

  const CHECKLIST_ITEMS = [t.checklistItem1, t.checklistItem2, t.checklistItem3, t.checklistItem4];
  const showChecklist =
    (category === 'all' || category === 'flow') &&
    (!q || matchesQuery(q, ['first day checklist uniform water bottle dobok arrival', ...CHECKLIST_ITEMS]));

  const totalResults =
    filteredPrograms.length +
    filteredBelts.length +
    filteredTenets.length +
    filteredAnatomy.length +
    filteredFlow.length +
    (showChecklist ? 1 : 0);

  const allFirstDayChecked = firstDayChecked.length === CHECKLIST_ITEMS.length && firstDayChecked.every(Boolean);

  const toggleBeltPillar = (rank: string, pillarIndex: number) => {
    const next = { ...beltProgress };
    const current = next[rank] ?? [false, false, false];
    const updated = [...current];
    updated[pillarIndex] = !updated[pillarIndex];
    next[rank] = updated;
    setBeltProgress(next);
    saveBeltProgress(next);
  };

  const toggleFirstDayItem = (index: number) => {
    const next = [...firstDayChecked];
    next[index] = !next[index];
    setFirstDayChecked(next);
    saveFirstDayChecklist(next);
  };

  const resetBeltProgress = () => {
    setBeltProgress({});
    saveBeltProgress({});
  };

  const goToBooking = () => {
    if (typeof window !== 'undefined') {
      window.location.href = '/booking';
    }
  };

  return (
    <div className="min-h-full bg-gradient-to-b from-[#FDF8F3] via-[#FFF4F8] to-[#F1F5F9] px-5 pt-[4.5rem] pb-[calc(6rem+env(safe-area-inset-bottom))] text-[#2D1622] sm:px-8 lg:px-14">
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
                className="h-11 w-full rounded-full border border-[#CBD5E1] bg-white pl-10 pr-12 text-base text-[#2D1622] shadow-sm placeholder:text-[#94A3B8] focus:border-[#E11D74] focus:outline-none focus:ring-2 focus:ring-[#FBCFE8]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-0.5 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-[#7E586B] hover:text-[#E11D74]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div
              className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto snap-x snap-mandatory px-1 pb-0.5 [-webkit-overflow-scrolling:touch]"
              data-no-tab-swipe="true"
              data-carousel="true"
              role="tablist"
              aria-label="Filter Taekwondo categories"
            >
              {CATEGORIES.map((chip) => {
                const active = category === chip.id;
                const catLabel = chip.id === 'all' ? t.catAll : chip.id === 'programs' ? t.catPrograms : chip.id === 'belts' ? t.catBelts : chip.id === 'tenets' ? t.catTenets : chip.id === 'technique' ? t.catTechnique : t.catFlow;
                return (
                  <button
                    key={chip.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(chip.id)}
                    className={`snap-start shrink-0 inline-flex min-h-[44px] items-center justify-center rounded-full border px-4 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.12em] transition-colors ${lang === 'hi' ? 'leading-normal' : ''} ${active
                      ? 'border-[#E11D74] bg-[#E11D74] font-semibold text-white shadow-sm'
                      : 'border-[#CBD5E1] bg-white/90 text-[#5C3B4D] hover:border-[#F472B6] hover:bg-[#FCE7F3] hover:text-[#2D1622]'}`}
                  >
                    {catLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {totalResults === 0 && (
          <div className="rounded-2xl border border-[#CBD5E1] bg-white/90 p-8 text-center shadow-sm">
            <p className="font-display text-xl uppercase text-[#2D1622]">No matching topics</p>
            <p className="mt-1 text-xs text-[#5C3B4D]">
              Try searching for &ldquo;poomsae&rdquo;, &ldquo;white&rdquo;, &ldquo;courtesy&rdquo;, or &ldquo;sparring&rdquo;.
            </p>
          </div>
        )}

        <div className="space-y-10">
          {/* Five Tenets (Korean Terminology) — with tap-to-pronounce */}
          {filteredTenets.length > 0 && (
            <section aria-labelledby="tkd-tenets-heading">
              <div className="mb-3 flex items-baseline justify-between">
                <h2 id="tkd-tenets-heading" className="font-display text-2xl font-bold uppercase text-[#2D1622] sm:text-3xl">
                  Five Tenets of Taekwondo
                </h2>
                <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E11D74]">
                  Korean Terminology
                </span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {filteredTenets.map((tenet) => {
                  const isSpeaking = speaking === tenet.index;
                  return (
                    <article key={tenet.index} className="rounded-2xl border border-[#CBD5E1] bg-white/95 p-4 shadow-sm sm:p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-tech text-[10px] font-semibold text-[#E11D74]">{tenet.index} / 05</span>
                        <span className="rounded-full bg-[#FCE7F3] px-2.5 py-0.5 font-mono-tech text-[10px] text-[#9D174D]">
                          {tenet.korean}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            speakKorean(tenet.korean);
                            setSpeaking(tenet.index);
                            window.setTimeout(() => setSpeaking(null), 2500);
                          }}
                          disabled={!('speechSynthesis' in window)}
                          className={cn(
                            'shrink-0 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border font-mono-tech text-[10px] uppercase tracking-[0.12em] transition-colors',
                            isSpeaking
                              ? 'border-[#E11D74] bg-[#E11D74] text-white'
                              : 'border-[#CBD5E1] bg-white text-[#5C3B4D] hover:bg-[#FCE7F3]'
                          )}
                          aria-label={`Listen to ${tenet.title} pronunciation`}
                        >
                          <Volume2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                      <h3 className="font-display mt-2 text-2xl font-bold uppercase text-[#2D1622]">
                        {tenet.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#5C3B4D] sm:text-sm">{tenet.description}</p>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* Basic Class Commands — tap-to-pronounce strip */}
          {(category === 'all' || category === 'tenets') && (
            <section aria-labelledby="tkd-commands-heading" className="mt-6">
              <div className="mb-3 flex items-baseline justify-between">
                <h2 id="tkd-commands-heading" className="font-display text-2xl font-bold uppercase text-[#2D1622] sm:text-3xl">
                  Basic Class Commands
                </h2>
                <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E11D74]">
                  Tap to Hear Pronunciation
                </span>
              </div>
              <p className="mt-1 text-xs text-[#5C3B4D]/80 max-w-md">
                Commands you&rsquo;ll hear in every evening batch at Polo Field Indoor Hall.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {CLASS_COMMANDS.map((cmd) => {
                  const isSpeaking = speaking === cmd.romanized;
                  return (
                    <button
                      key={cmd.romanized}
                      type="button"
                      onClick={() => {
                        speakKorean(cmd.korean);
                        setSpeaking(cmd.romanized);
                        window.setTimeout(() => setSpeaking(null), 2500);
                      }}
                      disabled={!('speechSynthesis' in window)}
                      className={cn(
                        'shrink-0 inline-flex min-h-[44px] flex-col items-center justify-center rounded-xl border px-4 py-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] transition-colors',
                        isSpeaking
                          ? 'border-[#E11D74] bg-[#E11D74] text-white shadow-sm'
                          : 'border-[#CBD5E1] bg-white text-[#5C3B4D] hover:bg-[#FCE7F3]'
                      )}
                      aria-label={`Listen to ${cmd.english} pronunciation`}
                    >
                      <div className="text-[10px] text-[#94A3B8]">{cmd.english}</div>
                      <div className="text-sm font-bold">{cmd.korean}</div>
                    </button>
                  );
                })}
              </div>
              {!('speechSynthesis' in window) && (
                <p className="mt-3 text-xs font-mono text-[#94A3B8]">
                  Browser speech synthesis not available — tap buttons to read instead.
                </p>
              )}
            </section>
          )}

          {/* Belt Progression — with interactive readiness checker */}
          {filteredBelts.length > 0 && (
            <section aria-labelledby="tkd-belts-heading">
              <div className="mb-3 flex items-baseline justify-between">
                <h2 id="tkd-belts-heading" className="font-display text-2xl font-bold uppercase text-[#2D1622] sm:text-3xl">
                  Belt Progression
                </h2>
                <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E11D74]">
                  White → Black
                </span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {filteredBelts.map((stage) => {
                  const done = beltProgress[stage.rank] ?? [false, false, false];
                  const doneCount = done.filter(Boolean).length;
                  const pct = (doneCount / 3) * 100;
                  return (
                    <article key={stage.rank} className="rounded-2xl border border-[#CBD5E1] bg-white/95 p-4 shadow-sm sm:p-5">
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
                      <h3 className="font-display mt-2.5 text-2xl font-bold uppercase text-[#2D1622]">{stage.beltName}</h3>
                      <p className="font-mono-tech mt-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9D174D]">
                        {stage.focus}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#5C3B4D] sm:text-sm">{stage.description}</p>

                      {/* Readiness checklist */}
                      <div className="mt-4 space-y-2">
                        <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9D174D]">
                          Practice Pillars ({doneCount} / 3)
                        </p>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-1.5 bg-[#E2E8F0] rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[#E11D74] transition-all duration-300"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <span className="font-mono-tech text-[10px] font-bold text-[#5C3B4D]">{pct}%</span>
                        </div>
                        <div className="grid grid-cols-3 gap-1.5 mt-2">
                          {stage.pillars.map((pillar, i) => (
                            <button
                              key={pillar}
                              type="button"
                              onClick={() => toggleBeltPillar(stage.rank, i)}
                              className={cn(
                                'min-h-[44px] rounded-lg border px-2 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.08em] transition-all',
                                done[i]
                                  ? 'border-[#E11D74] bg-[#E11D74] text-white'
                                  : 'border-[#CBD5E1] bg-[#F8FAFC] text-[#5C3B4D] hover:bg-[#FCE7F3]'
                              )}
                            >
                              {pillar}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {stage.pillars.map((pillar) => (
                          <span key={pillar} className="rounded-full border border-[#CBD5E1] bg-[#F8FAFC] px-2.5 py-0.5 font-mono-tech text-[9px] uppercase tracking-[0.1em] text-[#334155]">
                            {pillar}
                          </span>
                        ))}
                      </div>
                    </article>
                  );
                })}
              </div>
              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={resetBeltProgress}
                  className="inline-flex min-h-[44px] items-center px-3 text-xs font-mono font-semibold uppercase tracking-[0.12em] text-[#94A3B8] hover:text-[#E11D74]"
                >
                  Reset Progress
                </button>
              </div>
            </section>
          )}

          {/* Technique: Anatomy of a Kick */}
          {filteredAnatomy.length > 0 && (
            <section aria-labelledby="tkd-technique-heading">
              <div className="mb-3 flex items-baseline justify-between">
                <h2 id="tkd-technique-heading" className="font-display text-2xl font-bold uppercase text-[#2D1622] sm:text-3xl">
                  Anatomy of a Kick
                </h2>
                <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E11D74]">
                  4 Phases
                </span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {filteredAnatomy.map((stage) => (
                  <article key={stage.id} className="rounded-2xl border border-[#CBD5E1] bg-white/95 p-4 shadow-sm sm:p-5">
                    <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.14em]">
                      <span className="font-semibold text-[#E11D74]">Phase {stage.index}</span>
                      <span className="text-[#64748B]">{stage.focus}</span>
                    </div>
                    <h3 className="font-display mt-2 text-xl font-bold uppercase text-[#2D1622] sm:text-2xl">
                      {stage.label} — {stage.headline}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5C3B4D] sm:text-sm">{stage.detail}</p>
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
                <h2 id="tkd-programs-heading" className="font-display text-2xl font-bold uppercase text-[#2D1622] sm:text-3xl">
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
                    <article key={program.id} className="overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white/95 shadow-sm">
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
                          <p className="mt-1 text-xs leading-relaxed text-[#5C3B4D] sm:text-sm">{program.summary}</p>
                        </div>
                        <span className="mt-1 shrink-0 rounded-full border border-[#F472B6]/60 bg-[#FCE7F3] px-2.5 py-1 font-mono-tech text-[9px] font-semibold uppercase tracking-[0.12em] text-[#9D174D]">
                          {isOpen ? 'Less' : 'Details'}
                        </span>
                      </button>
                      {isOpen && (
                        <div className="border-t border-[#E2E8F0] bg-[#FFF5F8] p-4 sm:p-5">
                          <p className="text-xs leading-relaxed text-[#5C3B4D] sm:text-sm">{program.overview}</p>
                          <ul className="mt-3 space-y-1.5">
                            {program.whatYouLearn.map((item) => (
                              <li key={item} className="flex items-start gap-2 text-xs text-[#2D1622] sm:text-sm">
                                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E11D74]" aria-hidden="true" />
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
                <h2 id="tkd-flow-heading" className="font-display text-2xl font-bold uppercase text-[#2D1622] sm:text-3xl">
                  Evening Class Flow
                </h2>
                <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E11D74]">
                  4:00 – 6:30 PM IST
                </span>
              </div>

              {filteredFlow.length > 0 && (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {filteredFlow.map((item) => (
                    <article key={item.step} className="rounded-2xl border border-[#CBD5E1] bg-white/95 p-4 shadow-sm sm:p-5">
                      <div className="flex items-center justify-between gap-2 font-mono-tech text-[10px] uppercase tracking-[0.14em]">
                        <span className="font-semibold text-[#E11D74]">Step {item.step}</span>
                        <span className="inline-flex items-center gap-1 text-[#64748B]">
                          <Clock className="h-3 w-3 text-[#E11D74]" aria-hidden="true" />
                          {item.duration}
                        </span>
                      </div>
                      <h3 className="font-display mt-2 text-xl font-bold uppercase text-[#2D1622]">{item.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#5C3B4D] sm:text-sm">{item.description}</p>
                    </article>
                  ))}
                </div>
              )}

              {showChecklist && (
                <div className="mt-3 rounded-2xl border border-[#F472B6]/45 bg-[#FFF5F8] p-4 shadow-sm sm:p-5">
                  <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E11D74]">
                    For New Students
                  </p>
                  <h3 className="font-display mt-1 text-xl font-bold uppercase text-[#2D1622]">{t.checklistTitle}</h3>
                  <ul className="mt-3 space-y-2">
                    {CHECKLIST_ITEMS.map((tip, i) => (
                      <li key={tip} className="flex items-center gap-3 text-xs text-[#2D1622] sm:text-sm">
                        <button
                          type="button"
                          onClick={() => toggleFirstDayItem(i)}
                          className={cn(
                            'shrink-0 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border font-mono-tech text-[10px] font-bold uppercase tracking-[0.1em] transition-all',
                            firstDayChecked[i]
                              ? 'border-[#E11D74] bg-[#E11D74] text-white'
                              : 'border-[#CBD5E1] bg-white text-[#5C3B4D] hover:bg-[#FCE7F3]'
                          )}
                          aria-pressed={firstDayChecked[i]}
                          aria-label={firstDayChecked[i] ? `Uncheck: ${tip}` : `Check: ${tip}`}
                        >
                          {firstDayChecked[i] ? <Check className="w-4 h-4" aria-hidden="true" /> : null}
                        </button>
                        <span className={firstDayChecked[i] ? 'line-through text-[#94A3B8]' : ''}>{tip}</span>
                      </li>
                    ))}
                  </ul>
                  {allFirstDayChecked && (
                    <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-[#E11D74] bg-[#FCE7F3] p-4">
                      <Volume2 className="w-5 h-5 text-[#BE123C]" />
                      <div>
                        <p className="font-display text-sm font-bold uppercase text-[#2D1622]">{t.checklistReady}</p>
                        <p className="text-[10px] font-mono text-[#5C3B4D]">All first-day essentials checked off.</p>
                      </div>
                      <button
                        type="button"
                        onClick={goToBooking}
                        className="ml-auto shrink-0 inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#E11D74] bg-[#E11D74] px-5 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-white hover:bg-[#BE185D] transition"
                      >
                        {t.checklistBookTrial}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
