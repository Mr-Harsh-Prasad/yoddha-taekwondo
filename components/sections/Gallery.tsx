'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';

/**
 * Gallery — Slide 11 (final tunnel slide) of the Depth-Zoom Tunnel.
 * 2×3 overlay mosaic on mobile portrait fits comfortably inside 360×640;
 * lightbox renders via `createPortal` into `document.body` so `position: fixed` never clips.
 */
export function Gallery() {
  const touchStartXRef = useRef<number | null>(null);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const items = SITE_CONFIG.gallery;

  const goPrev = useCallback(() => {
    setActiveIdx((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length
    );
  }, [items.length]);

  const goNext = useCallback(() => {
    setActiveIdx((prev) => (prev === null ? null : (prev + 1) % items.length));
  }, [items.length]);

  useEffect(() => {
    if (activeIdx === null) return;

    document.documentElement.dataset.scrollLock = 'true';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIdx(null);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      delete document.documentElement.dataset.scrollLock;
    };
  }, [activeIdx, goPrev, goNext]);

  const activeItem = activeIdx !== null ? items[activeIdx] : null;

  return (
    <section
      aria-labelledby="gallery-heading"
      className="relative flex h-full w-full flex-col justify-center bg-[#151422] px-5 pt-20 pb-20 sm:px-8 lg:px-14"
    >
      <div data-depth-layer="front" className="mx-auto w-full max-w-[1440px]">
        <div className="mb-4 flex flex-col justify-between gap-2 sm:mb-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#A99BEA] sm:text-xs">
              Training Moments · Tap to expand
            </p>
            <h2
              id="gallery-heading"
              className="font-display mt-1.5 text-3xl font-bold uppercase leading-[0.94] tracking-[-0.02em] text-[#FBF9F2] sm:text-5xl lg:text-6xl"
            >
              Inside the Hall
            </h2>
          </div>
          <p className="hidden max-w-sm text-sm leading-relaxed text-[#BDB9D2] sm:block">
            Keep scrolling below for venue directions, weekly batch timings, and FAQs.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className="group relative block w-full overflow-hidden rounded-xl border border-[#FBF9F2]/12 bg-[#1D1B2E] text-left transition-colors hover:border-[#A99BEA]/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A99BEA] sm:rounded-2xl"
            >
              <div className="relative aspect-[16/11] w-full overflow-hidden sm:aspect-[4/3]">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#151422]/90 via-[#151422]/15 to-transparent" />
                <span
                  aria-hidden="true"
                  className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full border border-[#FBF9F2]/25 bg-[#151422]/65 text-[#FBF9F2] opacity-80 transition-opacity group-hover:opacity-100 sm:right-3.5 sm:top-3.5 sm:h-9 sm:w-9"
                >
                  <Maximize2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </span>
                <div className="absolute bottom-2.5 left-3 right-3 sm:bottom-3.5 sm:left-4 sm:right-4">
                  <span className="font-mono-tech block text-[8px] uppercase tracking-[0.16em] text-[#A99BEA] sm:text-[10px]">
                    {item.category}
                  </span>
                  <h3 className="font-display mt-0.5 truncate text-sm font-bold uppercase text-[#FBF9F2] sm:text-xl">
                    {item.title}
                  </h3>
                </div>
              </div>
            </button>
          ))}
        </div>

        <p className="mt-4 text-center font-mono-tech text-[9px] uppercase tracking-[0.18em] text-[#F4E7A1] sm:hidden">
          Keep scrolling for location, timings &amp; FAQ ↓
        </p>
      </div>

      {/* Portal Lightbox */}
      {activeItem &&
        activeIdx !== null &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#151422]/96 p-4 backdrop-blur-md sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`Viewing ${activeItem.title}`}
            onTouchStart={(e) => {
              touchStartXRef.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartXRef.current === null) return;
              const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartXRef.current;
              if (delta > 60) goPrev();
              if (delta < -60) goNext();
              touchStartXRef.current = null;
            }}
          >
            <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4">
              <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#B9B4CE] tabular-nums">
                0{activeIdx + 1} / 0{items.length} · {activeItem.category}
              </span>
              <button
                type="button"
                onClick={() => setActiveIdx(null)}
                aria-label="Close gallery lightbox"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#FBF9F2]/20 text-[#FBF9F2] transition-colors hover:border-[#A99BEA] hover:bg-[#A99BEA] hover:text-[#151422]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative mx-auto my-4 flex min-h-0 w-full max-w-[1440px] flex-1 items-center justify-center">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous gallery image"
                className="absolute left-0 z-10 hidden h-12 w-12 items-center justify-center rounded-full border border-[#FBF9F2]/20 bg-[#151422]/70 text-[#FBF9F2] transition-colors hover:border-[#A99BEA] sm:inline-flex"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <img
                src={activeItem.image}
                alt={activeItem.imageAlt}
                className="max-h-[70svh] max-w-full rounded-xl border border-[#FBF9F2]/10 object-contain"
              />

              <button
                type="button"
                onClick={goNext}
                aria-label="Next gallery image"
                className="absolute right-0 z-10 hidden h-12 w-12 items-center justify-center rounded-full border border-[#FBF9F2]/20 bg-[#151422]/70 text-[#FBF9F2] transition-colors hover:border-[#A99BEA] sm:inline-flex"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mx-auto max-w-2xl text-center">
              <h3 className="font-display text-2xl font-bold uppercase text-[#FBF9F2] sm:text-3xl">
                {activeItem.title}
              </h3>
              <p className="mt-2 text-sm text-[#BDB9D2]">{activeItem.caption}</p>
              <div className="mt-4 flex justify-center gap-4 sm:hidden">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous image"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#FBF9F2]/20 text-[#FBF9F2]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next image"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#FBF9F2]/20 text-[#FBF9F2]"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
