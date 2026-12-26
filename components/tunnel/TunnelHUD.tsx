'use client';

import { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp, List, X } from 'lucide-react';
import {
  TUNNEL_CHAPTERS,
  requestTunnelJump,
  type TunnelChapter,
} from '@/components/tunnel/tunnel-config';
import { cn } from '@/lib/utils';

interface TunnelHUDProps {
  activeIndex: number;
  progress: number;
  inTunnel: boolean;
  theme: 'dark' | 'light';
  chapters?: readonly TunnelChapter[];
}

/**
 * Persistent minimal progress HUD for the Fixed-Window Depth-Zoom Tunnel.
 * - Top razor progress line tracks total tunnel depth (0 → 1).
 * - Compact thumb-friendly bottom chapter pill lets phone users see `01 / 11`,
 *   tap prev/next, or open the quick chapter jump sheet.
 */
export function TunnelHUD({
  activeIndex,
  progress,
  inTunnel,
  theme,
  chapters = TUNNEL_CHAPTERS,
}: TunnelHUDProps) {
  const [sheetOpen, setSheetOpen] = useState(false);

  useEffect(() => {
    if (!sheetOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSheetOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [sheetOpen]);

  const total = chapters.length;
  const clampedIdx = Math.max(0, Math.min(total - 1, activeIndex));
  const current = chapters[clampedIdx] ?? chapters[0];
  const isLight = theme === 'light' && inTunnel;
  const paddedIndex = String(clampedIdx + 1).padStart(2, '0');
  const paddedTotal = String(total).padStart(2, '0');

  const goPrev = () => {
    if (clampedIdx > 0) {
      requestTunnelJump(chapters[clampedIdx - 1].id);
    }
  };

  const goNext = () => {
    if (clampedIdx < total - 1) {
      requestTunnelJump(chapters[clampedIdx + 1].id);
    } else {
      requestTunnelJump('location');
    }
  };

  const handleJump = (id: string) => {
    setSheetOpen(false);
    requestTunnelJump(id);
  };

  return (
    <>
      {/* Top thin depth progress bar */}
      <div
        className="pointer-events-none fixed left-0 right-0 top-0 z-[60] h-[3px] bg-[#FBF9F2]/10"
        aria-hidden="true"
      >
        <div
          className="belt-progress-fill h-full w-full origin-left"
          style={{
            transform: `scaleX(${Math.max(0, Math.min(1, progress)).toFixed(4)})`,
          }}
        />
      </div>

      {/* Bottom compact chapter pill — hides cleanly once scrolled past tunnel */}
      <div
        className={cn(
          'fixed bottom-3 left-1/2 z-[55] -translate-x-1/2 pb-[env(safe-area-inset-bottom)] transition-[opacity,transform] duration-300 sm:bottom-4',
          inTunnel
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-4 opacity-0'
        )}
      >
        <div
          className={cn(
            'flex items-center gap-1 rounded-full border px-1.5 py-1 shadow-[0_14px_36px_-18px_rgba(0,0,0,0.75)] backdrop-blur-md transition-colors duration-300',
            isLight
              ? 'border-[#29283C]/15 bg-[#FBF9F2]/88 text-[#29283C]'
              : 'border-[#FBF9F2]/15 bg-[#1D1B2E]/84 text-[#FBF9F2]'
          )}
        >
          <button
            type="button"
            onClick={goPrev}
            disabled={clampedIdx === 0}
            aria-label="Previous chapter"
            className={cn(
              'inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors disabled:opacity-30',
              isLight ? 'hover:bg-[#29283C]/10' : 'hover:bg-[#FBF9F2]/10'
            )}
          >
            <ChevronUp className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            aria-label={`Jump to chapter (${paddedIndex} of ${paddedTotal}: ${current.label})`}
            className="flex min-w-[148px] items-center justify-between gap-2.5 rounded-full px-2.5 py-1 text-left transition-colors sm:min-w-[190px]"
          >
            <span className="flex items-center gap-2 overflow-hidden">
              <span
                className={cn(
                  'font-mono-tech text-[10px] font-semibold tabular-nums',
                  isLight ? 'text-[#5A49B8]' : 'text-[#A99BEA]'
                )}
              >
                {paddedIndex}/{paddedTotal}
              </span>
              <span className="truncate font-mono-tech text-[10px] uppercase tracking-[0.14em]">
                {current.shortLabel}
              </span>
            </span>
            <List className="h-3.5 w-3.5 shrink-0 opacity-70" aria-hidden="true" />
          </button>

          {/* Compact progress track (desktop & wider phones) */}
          <div
            aria-hidden="true"
            className={cn(
              'hidden h-[3px] w-16 overflow-hidden rounded-full sm:block',
              isLight ? 'bg-[#29283C]/15' : 'bg-[#FBF9F2]/15'
            )}
          >
            <div
              className="belt-progress-fill h-full w-full origin-left"
              style={{
                transform: `scaleX(${Math.max(0.04, Math.min(1, progress)).toFixed(4)})`,
              }}
            />
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label={clampedIdx < total - 1 ? 'Next chapter' : 'Skip to Location and Schedule'}
            className={cn(
              'inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors',
              isLight ? 'hover:bg-[#29283C]/10' : 'hover:bg-[#FBF9F2]/10'
            )}
          >
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Quick chapter jump sheet */}
      {sheetOpen && (
        <div
          className="fixed inset-0 z-[95] flex items-end justify-center p-3 sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Jump to tunnel chapter"
        >
          <button
            type="button"
            onClick={() => setSheetOpen(false)}
            aria-label="Close chapter menu"
            className="fixed inset-0 bg-[#151422]/80 backdrop-blur-sm"
          />
          <div className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-[#FBF9F2]/15 bg-[#1D1B2E] p-5 text-[#FBF9F2] shadow-2xl sm:p-6">
            <div className="mb-4 flex items-center justify-between border-b border-[#FBF9F2]/10 pb-3">
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#A99BEA]">
                  Depth-Zoom Chapters
                </p>
                <h3 className="font-display mt-0.5 text-2xl font-bold uppercase leading-none">
                  Jump to Slide
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                aria-label="Close"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#FBF9F2]/15 hover:border-[#A99BEA] hover:text-[#A99BEA]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid max-h-[60svh] grid-cols-1 gap-1.5 overflow-y-auto pr-1">
              {chapters.map((chapter, idx) => {
                const isActive = idx === clampedIdx;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => handleJump(chapter.id)}
                    className={cn(
                      'flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-colors',
                      isActive
                        ? 'border-[#A99BEA] bg-[#A99BEA]/15 text-[#FBF9F2]'
                        : 'border-[#FBF9F2]/8 bg-[#151422]/60 text-[#BDB9D2] hover:border-[#A99BEA]/40 hover:text-[#FBF9F2]'
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono-tech text-xs text-[#A99BEA]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-display text-lg font-semibold uppercase tracking-[0.02em]">
                        {chapter.label}
                      </span>
                    </span>
                    {isActive && (
                      <span className="font-mono-tech text-[9px] uppercase tracking-[0.16em] text-[#F4E7A1]">
                        Current
                      </span>
                    )}
                  </button>
                );
              })}

              <div className="mt-2 grid grid-cols-2 gap-1.5 border-t border-[#FBF9F2]/10 pt-3">
                <button
                  type="button"
                  onClick={() => handleJump('location')}
                  className="rounded-xl border border-[#FBF9F2]/12 bg-[#151422] px-3 py-2.5 text-center font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#F4E7A1] hover:border-[#F4E7A1]/50"
                >
                  Location &amp; Hours
                </button>
                <button
                  type="button"
                  onClick={() => handleJump('faq')}
                  className="rounded-xl border border-[#FBF9F2]/12 bg-[#151422] px-3 py-2.5 text-center font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#F4E7A1] hover:border-[#F4E7A1]/50"
                >
                  FAQ &amp; Booking
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
