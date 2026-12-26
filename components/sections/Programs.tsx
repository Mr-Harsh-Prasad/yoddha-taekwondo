'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, Clock, X } from 'lucide-react';
import { SITE_CONFIG, type ProgramItem } from '@/config/site';

interface ProgramDrawerProps {
  program: ProgramItem | null;
  onClose: () => void;
}

/**
 * Shared slide-over curriculum drawer rendered via `createPortal` into `document.body`
 * so `position: fixed` is never trapped inside a transformed tunnel slide.
 */
function ProgramDrawer({ program, onClose }: ProgramDrawerProps) {
  useEffect(() => {
    if (!program) return;

    document.documentElement.dataset.scrollLock = 'true';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      delete document.documentElement.dataset.scrollLock;
    };
  }, [program, onClose]);

  if (!program || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-program-title"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close program details overlay"
        className="fixed inset-0 bg-[#151422]/82 backdrop-blur-sm"
      />
      <div className="relative z-10 flex h-full w-full max-w-xl flex-col justify-between overflow-y-auto border-l border-[#FBF9F2]/15 bg-[#1D1B2E] p-6 shadow-2xl sm:p-10">
        <div>
          <div className="flex items-start justify-between gap-4 border-b border-[#FBF9F2]/10 pb-5">
            <div>
              <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#A99BEA]">
                Program {program.index} · {program.beltFocus}
              </span>
              <h3
                id="drawer-program-title"
                className="font-display mt-2 text-3xl font-bold uppercase leading-[0.98] text-[#FBF9F2] sm:text-4xl"
              >
                {program.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#B9B4CE]">{program.shortTag}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close program details"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#FBF9F2]/15 text-[#FBF9F2] transition-colors hover:border-[#A99BEA] hover:bg-[#A99BEA] hover:text-[#151422]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {program.image && (
            <div className="mt-5 overflow-hidden rounded-xl border border-[#FBF9F2]/10 bg-[#151422]">
              <img
                src={program.image}
                alt={program.imageAlt}
                className="h-48 w-full object-cover"
              />
            </div>
          )}

          <p className="mt-5 text-sm leading-relaxed text-[#BDB9D2] sm:text-base">
            {program.overview}
          </p>

          <div className="mt-6">
            <h4 className="font-mono-tech mb-3 text-xs uppercase tracking-[0.18em] text-[#B9B4CE]">
              Core Training Focus
            </h4>
            <ul className="space-y-2.5">
              {program.whatYouLearn.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-[#FBF9F2]"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#A99BEA]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 space-y-3 border-t border-[#FBF9F2]/10 pt-5 text-sm">
            <div>
              <span className="font-mono-tech mb-1 block text-[11px] uppercase tracking-[0.16em] text-[#B9B4CE]">
                Ideal For
              </span>
              <p className="text-[#FBF9F2]">{program.idealFor}</p>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#A99BEA]" aria-hidden="true" />
              <p className="text-[#FBF9F2]">{program.scheduleNote}</p>
            </div>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap gap-3 border-t border-[#FBF9F2]/10 pt-5">
          <Link
            href="/booking"
            onClick={onClose}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#A99BEA] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#151422] transition-colors hover:bg-[#F4E7A1]"
          >
            Book Trial Session
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[#FBF9F2]/20 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#FBF9F2] transition-colors hover:border-[#A99BEA] hover:text-[#A99BEA]"
          >
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

function ProgramCard({
  program,
  onSelect,
  compactMobile = false,
}: {
  program: ProgramItem;
  onSelect: (p: ProgramItem) => void;
  compactMobile?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(program)}
      className={`group relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#FBF9F2]/12 bg-[#1D1B2E] text-left transition-colors duration-200 hover:border-[#A99BEA]/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A99BEA] ${
        compactMobile ? 'min-h-[144px] p-4 sm:min-h-[210px] sm:p-6' : 'min-h-[112px] p-3.5 sm:min-h-[230px] sm:p-6'
      }`}
    >
      {program.image && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src={program.image}
            alt={program.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover opacity-28 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-38"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#151422] via-[#151422]/78 to-[#151422]/35" />
        </div>
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 right-0 top-0 h-[2px] opacity-80"
        style={{ backgroundColor: program.accentHex }}
      />

      <div className="relative z-10 flex w-full items-start justify-between gap-2">
        <span className="font-mono-tech text-[9px] uppercase tracking-[0.14em] text-[#B9B4CE] group-hover:text-[#A99BEA] sm:text-[11px]">
          <span className="sm:hidden">Track {program.index}</span>
          <span className="hidden sm:inline">
            {program.index} · {program.beltFocus}
          </span>
        </span>
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#FBF9F2]/15 bg-[#151422]/70 text-[#FBF9F2] transition-colors group-hover:border-[#A99BEA] group-hover:bg-[#A99BEA] group-hover:text-[#151422] sm:h-8 sm:w-8">
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>

      <div className="relative z-10 mt-3 sm:mt-6">
        <h3 className="font-display text-lg font-bold uppercase leading-[1.04] text-[#FBF9F2] sm:text-2xl">
          {program.title}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-[11px] leading-snug text-[#BDB9D2] sm:mt-2 sm:text-sm sm:leading-relaxed">
          {program.summary}
        </p>
        <p className="font-mono-tech mt-2 hidden text-[10px] uppercase tracking-[0.14em] text-[#A99BEA] sm:block">
          {program.shortTag}
        </p>
      </div>
    </button>
  );
}

/**
 * ProgramsPartOne — Tunnel Slide 03 (`01–04`: Core Foundations & Sparring).
 */
export function ProgramsPartOne() {
  const [selected, setSelected] = useState<ProgramItem | null>(null);
  const items = SITE_CONFIG.programs.slice(0, 4);

  return (
    <section
      aria-labelledby="programs-heading"
      className="relative flex h-full w-full flex-col justify-center bg-[#151422] px-5 pt-20 pb-20 sm:px-8 lg:px-14"
    >
      <div data-depth-layer="front" className="mx-auto w-full max-w-[1440px]">
        <div className="mb-5 flex flex-col justify-between gap-2 sm:mb-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#A99BEA] sm:text-xs">
              Tracks 01–04 · Tap any card for details
            </p>
            <h2
              id="programs-heading"
              className="font-display mt-1.5 text-3xl font-bold uppercase leading-[0.94] tracking-[-0.02em] text-[#FBF9F2] sm:text-5xl lg:text-6xl"
            >
              Core Programs
            </h2>
          </div>
          <span className="font-mono-tech hidden text-[11px] uppercase tracking-[0.16em] text-[#B9B4CE] sm:inline">
            Part 1 of 2
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-2">
          {items.map((program) => (
            <ProgramCard
              key={program.id}
              program={program}
              onSelect={setSelected}
              compactMobile
            />
          ))}
        </div>
      </div>

      <ProgramDrawer program={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

/**
 * ProgramsPartTwo — Tunnel Slide 04 (`05–07`: Forms, Grading & Conditioning).
 */
export function ProgramsPartTwo() {
  const [selected, setSelected] = useState<ProgramItem | null>(null);
  const items = SITE_CONFIG.programs.slice(4, 7);

  return (
    <section
      aria-labelledby="programs-2-heading"
      className="relative flex h-full w-full flex-col justify-center bg-[#151422] px-5 pt-20 pb-20 sm:px-8 lg:px-14"
    >
      <div data-depth-layer="front" className="mx-auto w-full max-w-[1440px]">
        <div className="mb-5 flex flex-col justify-between gap-2 sm:mb-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#A99BEA] sm:text-xs">
              Tracks 05–07 · Tap any card for details
            </p>
            <h2
              id="programs-2-heading"
              className="font-display mt-1.5 text-3xl font-bold uppercase leading-[0.94] tracking-[-0.02em] text-[#FBF9F2] sm:text-5xl lg:text-6xl"
            >
              Mastery &amp; Conditioning
            </h2>
          </div>
          <span className="font-mono-tech hidden text-[11px] uppercase tracking-[0.16em] text-[#B9B4CE] sm:inline">
            Part 2 of 2
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:gap-5 md:grid-cols-3">
          {items.map((program) => (
            <ProgramCard
              key={program.id}
              program={program}
              onSelect={setSelected}
            />
          ))}
        </div>
      </div>

      <ProgramDrawer program={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
