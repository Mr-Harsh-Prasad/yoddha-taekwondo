'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  TUNNEL_CHAPTERS,
  TUNNEL_JUMP_EVENT,
  TUNNEL_STATE_EVENT,
  type TunnelChapter,
  type TunnelStateDetail,
} from '@/components/tunnel/tunnel-config';
import { soundEngine } from '@/lib/soundEngine';

gsap.registerPlugin(ScrollTrigger);

interface DepthZoomTunnelProps {
  slides: React.ReactNode[];
  chapters?: readonly TunnelChapter[];
  /** Scroll distance per transition in `dvh` units. */
  stepSvh?: number;
  /** Scroll container driving this tunnel (for isolated tab pane scrolling). */
  scrollerRef: React.RefObject<HTMLDivElement | null>;
  /** Pause/restore tunnel animations and listeners when switching tabs. */
  isActive: boolean;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(x: number): number {
  const c = clamp01(x);
  return c * c * (3 - 2 * c);
}

function easeOutCubic(x: number): number {
  return 1 - Math.pow(1 - x, 3);
}

function easeInQuad(x: number): number {
  return x * x;
}

function evaluateSlide(
  index: number,
  total: number,
  t: number
): { scale: number; opacity: number; y: number } {
  if (index === 0) {
    if (t <= 0.24) return { scale: 1, opacity: 1, y: 0 };
    if (t >= 0.86) return { scale: 1.38, opacity: 0, y: -18 };
    const p = easeInQuad(clamp01((t - 0.24) / 0.62));
    return { scale: 1 + p * 0.38, opacity: 1 - p, y: -p * 18 };
  }

  if (index === total - 1) {
    const enterStart = index - 0.68;
    const enterEnd = index - 0.14;
    if (t <= enterStart) return { scale: 0.55, opacity: 0, y: 18 };
    if (t >= enterEnd) return { scale: 1, opacity: 1, y: 0 };
    const p = easeOutCubic(clamp01((t - enterStart) / (enterEnd - enterStart)));
    return { scale: 0.55 + p * 0.45, opacity: p, y: (1 - p) * 18 };
  }

  const local = t - index;
  if (local <= -0.68) return { scale: 0.55, opacity: 0, y: 18 };
  if (local < -0.14) {
    const p = easeOutCubic(clamp01((local + 0.68) / 0.54));
    return { scale: 0.55 + p * 0.45, opacity: p, y: (1 - p) * 18 };
  }
  if (local <= 0.18) {
    return { scale: 1, opacity: 1, y: 0 };
  }
  if (local < 0.8) {
    const p = easeInQuad(clamp01((local - 0.18) / 0.62));
    return { scale: 1 + p * 0.38, opacity: 1 - p, y: -p * 18 };
  }
  return { scale: 1.38, opacity: 0, y: -18 };
}

/**
 * Sequential kinetic beat transform (`rotateZ` -14°/+14°, `scale` 0.65→1→1.35, `opacity`).
 * GPU transform/opacity only — never all words at once.
 */
function evaluateKineticBeat(
  slideIndex: number,
  totalSlides: number,
  beatIndex: number,
  totalBeats: number,
  t: number
): { scale: number; rotate: number; opacity: number; y: number } {
  const dir = beatIndex % 2 === 0 ? -1 : 1;
  const spread = totalBeats > 1 ? Math.min(0.36, (totalBeats - 1) * 0.12) : 0;
  const frac = totalBeats > 1 ? beatIndex / (totalBeats - 1) : 0;

  if (slideIndex === 0) {
    // At t = 0: lead beat sharp at focus; subsequent beats stagger in on very first scroll
    const enterEnd = frac * 0.16;
    const holdEnd = 0.22 + frac * 0.22;
    const exitEnd = holdEnd + 0.42;

    if (t < enterEnd) {
      const p = easeOutCubic(clamp01(t / Math.max(0.001, enterEnd)));
      return {
        scale: 0.86 + p * 0.14,
        rotate: dir * 10 * (1 - p),
        opacity: 0.42 + p * 0.58,
        y: (1 - p) * 10,
      };
    }
    if (t <= holdEnd) {
      return { scale: 1, rotate: 0, opacity: 1, y: 0 };
    }
    if (t < exitEnd) {
      const p = easeInQuad(clamp01((t - holdEnd) / (exitEnd - holdEnd)));
      return {
        scale: 1 + p * 0.35,
        rotate: -dir * 14 * p,
        opacity: 1 - p,
        y: -p * 12,
      };
    }
    return { scale: 1.35, rotate: -dir * 14, opacity: 0, y: -12 };
  }

  const local = t - slideIndex;
  const offset = totalBeats > 1 ? (frac - 0.5) * spread : 0;
  const bt = local - offset;

  const isLast = slideIndex === totalSlides - 1;
  const enterStart = -0.68;
  const enterEnd = -0.14;
  const exitStart = 0.14;
  const exitEnd = 0.72;

  if (bt <= enterStart) {
    return { scale: 0.65, rotate: dir * 14, opacity: 0, y: 14 };
  }
  if (bt < enterEnd) {
    const p = easeOutCubic(clamp01((bt - enterStart) / (enterEnd - enterStart)));
    return {
      scale: 0.65 + p * 0.35,
      rotate: dir * 14 * (1 - p),
      opacity: p,
      y: (1 - p) * 14,
    };
  }
  if (isLast || bt <= exitStart) {
    return { scale: 1, rotate: 0, opacity: 1, y: 0 };
  }
  if (bt < exitEnd) {
    const p = easeInQuad(clamp01((bt - exitStart) / (exitEnd - exitStart)));
    return {
      scale: 1 + p * 0.35,
      rotate: -dir * 14 * p,
      opacity: 1 - p,
      y: -p * 14,
    };
  }
  return { scale: 1.35, rotate: -dir * 14, opacity: 0, y: -14 };
}

// Precomputed 28 radial edge speed-lines (pure SVG, outer perimeter only)
const SPEED_LINES = Array.from({ length: 28 }, (_, i) => {
  const angle = (i / 28) * Math.PI * 2;
  const innerR = i % 3 === 0 ? 35 : 41;
  const outerR = 62;
  return {
    key: i,
    x1: (50 + Math.cos(angle) * innerR).toFixed(2),
    y1: (50 + Math.sin(angle) * innerR).toFixed(2),
    x2: (50 + Math.cos(angle) * outerR).toFixed(2),
    y2: (50 + Math.sin(angle) * outerR).toFixed(2),
    width: i % 3 === 0 ? 0.28 : 0.16,
  };
});

/**
 * DepthZoomTunnel — Fixed-Window Infinite Depth-Zoom (Z-Axis Tunnel) Scroll for `/` ONLY.
 * - 6 stacked GPU-opacity belt gradient layers (White → Yellow → Green → Blue → Red/Brown → Black).
 * - Staggered rotating kinetic typography (`rotateZ` -14°/+14°, `scale` 0.65→1→1.35, `opacity`).
 * - Pure CSS/SVG rotating concentric arcs, edge radial speed-lines, parallax watermark (`태권도`).
 * - Top slim morphing belt-stripe progress bar.
 * - `100dvh`, `ignoreMobileResize: true`, active slide `pointer-events: auto` else `none`.
 */
export function DepthZoomTunnel({
  slides,
  chapters = TUNNEL_CHAPTERS,
  stepSvh = 82,
  scrollerRef,
  isActive,
}: DepthZoomTunnelProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const beltLayerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stripeLayerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const watermarkRefs = useRef<(HTMLDivElement | null)[]>([]);
  const ringOuterRef = useRef<SVGGElement>(null);
  const ringMidRef = useRef<SVGGElement>(null);
  const ringInnerRef = useRef<SVGGElement>(null);
  const speedLinesRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const savedScrollTopRef = useRef(0);
  const savedProgressRef = useRef(0);
  const isActiveRef = useRef(isActive);
  const prevWinnerIdxRef = useRef(0);
  const lastBeatSignatureRef = useRef('');
  const hasInteractedScrollRef = useRef(false);

  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const totalSlides = slides.length;
  const totalUnits = Math.max(1, totalSlides - 1);

  const emitState = useCallback(
    (winnerIdx: number, p: number) => {
      const chapter = chapters[winnerIdx] ?? chapters[0];
      const theme = chapter?.theme ?? 'dark';

      const detail: TunnelStateDetail = {
        activeIndex: winnerIdx,
        activeId: chapter?.id ?? 'top',
        theme,
        progress: p,
        inTunnel: isActiveRef.current,
      };
      if (isActiveRef.current) {
        document.documentElement.dataset.tunnelTheme = theme;
      }
      window.dispatchEvent(new CustomEvent(TUNNEL_STATE_EVENT, { detail }));

      setActiveIndex(winnerIdx);
      setProgress((prev) => (Math.abs(prev - p) < 0.004 ? prev : p));
    },
    [chapters]
  );

  const applyProgress = useCallback(
    (pRaw: number) => {
      const p = clamp01(pRaw);
      savedProgressRef.current = p;
      const t = p * totalUnits;

      // 1. GPU opacity crossfade of 6 stacked belt gradient layers + top belt stripe
      const baseIdx = Math.min(totalSlides - 1, Math.floor(t));
      const frac = t - baseIdx;
      const easedFrac = smoothstep(frac);

      for (let i = 0; i < totalSlides; i++) {
        let layerOpacity = 0;
        if (i === baseIdx) layerOpacity = 1;
        else if (i === baseIdx + 1) layerOpacity = easedFrac;

        const bgEl = beltLayerRefs.current[i];
        if (bgEl) bgEl.style.opacity = layerOpacity.toFixed(3);

        const stripeEl = stripeLayerRefs.current[i];
        if (stripeEl) stripeEl.style.opacity = layerOpacity.toFixed(3);
      }

      // 2. Evaluate slides, parallax depth layers, watermarks & kinetic beats
      let winnerIdx = 0;
      let winnerOpacity = -1;

      for (let i = 0; i < totalSlides; i++) {
        const el = slideRefs.current[i];
        if (!el) continue;

        const { scale, opacity, y } = evaluateSlide(i, totalSlides, t);
        const local = t - i;

        el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
        el.style.opacity = opacity.toFixed(3);

        // Watermark parallax (moves slower than foreground)
        const wm = watermarkRefs.current[i];
        if (wm) {
          const wmScale = 0.88 + (scale - 0.55) * 0.24;
          const wmY = -local * 36;
          wm.style.transform = `translate3d(0, ${wmY.toFixed(2)}px, 0) scale(${wmScale.toFixed(4)})`;
        }

        if (opacity > 0.01) {
          const back = el.querySelector<HTMLElement>('[data-depth-layer="back"]');
          if (back) {
            const backScale = 1 + (scale - 1) * -0.18 + (1 - opacity) * 0.04;
            back.style.transform = `scale(${Math.max(0.95, Math.min(1.12, backScale)).toFixed(4)})`;
          }
          const front = el.querySelector<HTMLElement>('[data-depth-layer="front"]');
          if (front) {
            front.style.transform = `translate3d(0, ${(-local * 10).toFixed(2)}px, 0)`;
          }

          // Staggered rotating kinetic headline beats
          const beats = el.querySelectorAll<HTMLElement>('[data-kinetic-beat]');
          const beatCount = beats.length;
          for (let b = 0; b < beatCount; b++) {
            const beatEl = beats[b];
            const k = evaluateKineticBeat(i, totalSlides, b, beatCount, t);
            beatEl.style.transform = `translate3d(0, ${k.y.toFixed(2)}px, 0) rotate(${k.rotate.toFixed(2)}deg) scale(${k.scale.toFixed(4)})`;
            beatEl.style.opacity = k.opacity.toFixed(3);
            if (isActiveRef.current && hasInteractedScrollRef.current && k.opacity > 0.92 && Math.abs(k.rotate) < 1.8) {
              const sig = `${i}:${b}`;
              if (sig !== lastBeatSignatureRef.current) {
                lastBeatSignatureRef.current = sig;
                soundEngine.textTick();
              }
            }
          }
        }

        if (opacity > winnerOpacity) {
          winnerOpacity = opacity;
          winnerIdx = i;
        }
      }

      // Trigger subtle scroll sound effects (throttled inside soundEngine)
      if (isActiveRef.current) {
        if (Math.abs(p) > 0.005) hasInteractedScrollRef.current = true;
        if (hasInteractedScrollRef.current && winnerIdx !== prevWinnerIdxRef.current) {
          prevWinnerIdxRef.current = winnerIdx;
          soundEngine.slideStep(winnerIdx);
        }
        if (winnerIdx === totalSlides - 1 && p >= 0.94 && hasInteractedScrollRef.current) {
          soundEngine.blackBeltArrive();
        } else if (p < 0.8) {
          soundEngine.resetBlackBeltArrive();
        }
      }

      // 3. Single interactive winner pointer-events gating + dynamic will-change
      for (let i = 0; i < totalSlides; i++) {
        const el = slideRefs.current[i];
        if (!el) continue;

        const isInteractive = isActiveRef.current && i === winnerIdx && winnerOpacity >= 0.6;
        el.style.pointerEvents = isInteractive ? 'auto' : 'none';
        el.inert = !isInteractive;

        const isNeighbor = isActiveRef.current && Math.abs(i - winnerIdx) <= 1;
        el.style.willChange = isNeighbor ? 'transform, opacity' : 'auto';
      }

      // 4. Concentric rotating SVG arcs (GPU transform only)
      if (ringOuterRef.current) {
        ringOuterRef.current.style.transform = `rotate(${(t * 28).toFixed(2)}deg)`;
      }
      if (ringMidRef.current) {
        ringMidRef.current.style.transform = `rotate(${(-t * 46).toFixed(2)}deg)`;
      }
      if (ringInnerRef.current) {
        ringInnerRef.current.style.transform = `rotate(${(t * 68).toFixed(2)}deg)`;
      }

      // 5. Edge radial speed-lines flare between slide transitions
      if (speedLinesRef.current) {
        const flare = Math.sin(frac * Math.PI);
        const speedOpacity = Math.pow(flare, 1.35) * 0.72;
        const speedScale = 0.95 + flare * 0.14;
        speedLinesRef.current.style.opacity = speedOpacity.toFixed(3);
        speedLinesRef.current.style.transform = `scale(${speedScale.toFixed(4)})`;
      }

      emitState(winnerIdx, p);
    },
    [emitState, totalSlides, totalUnits]
  );

  // Setup GSAP ScrollTrigger bound to the `/` tab scroller
  useEffect(() => {
    const track = trackRef.current;
    const scroller = scrollerRef.current;
    if (!track || !scroller) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const onJump = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      const targetId = customEvent.detail;
      if (!targetId || !isActiveRef.current) return;

      if (prefersReduced) {
        const el = track.querySelector<HTMLElement>(`#${targetId}`);
        el?.scrollIntoView({ behavior: 'auto', block: 'start' });
        return;
      }

      const chapterIdx = chapters.findIndex((c) => c.id === targetId);
      const trigger = triggerRef.current;
      if (chapterIdx >= 0 && trigger) {
        const focalProgress = chapterIdx / totalUnits;
        const targetY = trigger.start + focalProgress * (trigger.end - trigger.start);
        scroller.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    };

    window.addEventListener(TUNNEL_JUMP_EVENT, onJump);

    if (prefersReduced) {
      slideRefs.current.forEach((el) => {
        if (!el) return;
        el.style.transform = 'none';
        el.style.opacity = '1';
        el.style.pointerEvents = 'auto';
        el.style.willChange = 'auto';
        el.inert = false;
        el.querySelectorAll<HTMLElement>('[data-kinetic-beat]').forEach((b) => {
          b.style.transform = 'none';
          b.style.opacity = '1';
        });
      });
      return () => {
        window.removeEventListener(TUNNEL_JUMP_EVENT, onJump);
      };
    }

    ScrollTrigger.config({ ignoreMobileResize: true });

    const ctx = gsap.context(() => {
      const driver = { p: savedProgressRef.current };

      const tween = gsap.to(driver, {
        p: 1,
        ease: 'none',
        onUpdate: () => {
          if (!isActiveRef.current) return;
          applyProgress(driver.p);
        },
        scrollTrigger: {
          trigger: track,
          scroller,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.45,
          invalidateOnRefresh: true,
        },
      });

      triggerRef.current = tween.scrollTrigger ?? null;
      applyProgress(savedProgressRef.current);
    }, track);

    let orientTimer = 0;
    const onOrientationChange = () => {
      if (!isActiveRef.current) return;
      window.clearTimeout(orientTimer);
      orientTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 220);
    };
    window.addEventListener('orientationchange', onOrientationChange);

    return () => {
      window.clearTimeout(orientTimer);
      window.removeEventListener(TUNNEL_JUMP_EVENT, onJump);
      window.removeEventListener('orientationchange', onOrientationChange);
      triggerRef.current = null;
      ctx.revert();
    };
  }, [applyProgress, chapters, scrollerRef, totalUnits]);

  // Pause & restore scroll / slide position when switching tabs
  useEffect(() => {
    const scroller = scrollerRef.current;
    const trigger = triggerRef.current;
    const wasActive = isActiveRef.current;
    isActiveRef.current = isActive;

    if (wasActive && !isActive) {
      if (scroller) {
        savedScrollTopRef.current = scroller.scrollTop;
      }
      trigger?.disable(false);
      slideRefs.current.forEach((el) => {
        if (!el) return;
        el.style.pointerEvents = 'none';
        el.style.willChange = 'auto';
        el.inert = true;
      });
    } else if (!wasActive && isActive) {
      trigger?.enable(false);
      if (scroller) {
        scroller.scrollTop = savedScrollTopRef.current;
      }
      requestAnimationFrame(() => {
        applyProgress(savedProgressRef.current);
        trigger?.refresh();
      });
    }
  }, [applyProgress, isActive, scrollerRef]);

  const trackHeight = `calc(100dvh + ${(totalSlides - 1) * stepSvh}dvh)`;
  const current = chapters[activeIndex] ?? chapters[0];
  const isCurrentLight = current?.belt.isLight ?? false;

  return (
    <div
      ref={trackRef}
      className="relative w-full"
      style={{ height: trackHeight }}
      data-tunnel-root="true"
    >
      <div className="tunnel-stage">
        {/* 1. Stacked Belt-Color Gradient Layers (GPU opacity crossfade only) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-clip"
        >
          {chapters.map((chapter, idx) => (
            <div
              key={chapter.belt.id}
              ref={(el) => {
                beltLayerRefs.current[idx] = el;
              }}
              className="absolute inset-0 will-change-[opacity]"
              style={{
                background: chapter.belt.gradient,
                opacity: idx === 0 ? 1 : 0,
              }}
            />
          ))}
        </div>

        {/* 2. Pure SVG Rotating Concentric Rings / Arcs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] flex items-center justify-center overflow-clip"
        >
          <svg
            viewBox="0 0 600 600"
            className="h-[118vmin] w-[118vmin] max-h-[1080px] max-w-[1080px] transition-colors duration-300"
            style={{ color: current?.belt.ringColor ?? 'rgba(220,38,38,0.2)' }}
            fill="none"
          >
            <g
              ref={ringOuterRef}
              style={{ transformOrigin: '300px 300px' }}
              className="will-change-transform"
            >
              <circle
                cx="300"
                cy="300"
                r="282"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="110 42 18 42"
              />
              <circle
                cx="300"
                cy="300"
                r="268"
                stroke="currentColor"
                strokeWidth="0.7"
                strokeDasharray="6 18"
                opacity="0.75"
              />
            </g>

            <g
              ref={ringMidRef}
              style={{ transformOrigin: '300px 300px' }}
              className="will-change-transform"
            >
              <circle
                cx="300"
                cy="300"
                r="214"
                stroke="currentColor"
                strokeWidth="1.1"
                strokeDasharray="88 64 24 64"
              />
              <path
                d="M 300 68 A 232 232 0 0 1 532 300"
                stroke="currentColor"
                strokeWidth="1.5"
                opacity="0.55"
              />
              <path
                d="M 300 532 A 232 232 0 0 1 68 300"
                stroke="currentColor"
                strokeWidth="1.5"
                opacity="0.55"
              />
            </g>

            <g
              ref={ringInnerRef}
              style={{ transformOrigin: '300px 300px' }}
              className="will-change-transform"
            >
              <circle
                cx="300"
                cy="300"
                r="146"
                stroke="currentColor"
                strokeWidth="0.9"
                strokeDasharray="46 32"
                opacity="0.65"
              />
              <line x1="300" y1="132" x2="300" y2="148" stroke="currentColor" strokeWidth="1.2" />
              <line x1="300" y1="452" x2="300" y2="468" stroke="currentColor" strokeWidth="1.2" />
              <line x1="132" y1="300" x2="148" y2="300" stroke="currentColor" strokeWidth="1.2" />
              <line x1="452" y1="300" x2="468" y2="300" stroke="currentColor" strokeWidth="1.2" />
            </g>
          </svg>
        </div>

        {/* 3. Edge Radial Speed-Lines (flare between slide transitions) */}
        <div
          ref={speedLinesRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[3] flex items-center justify-center overflow-clip will-change-transform"
          style={{
            opacity: 0,
            color: current?.belt.speedLineColor ?? 'rgba(220,38,38,0.35)',
          }}
        >
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full"
          >
            {SPEED_LINES.map((l) => (
              <line
                key={l.key}
                x1={l.x1}
                y1={l.y1}
                x2={l.x2}
                y2={l.y2}
                stroke="currentColor"
                strokeWidth={l.width}
                strokeLinecap="round"
              />
            ))}
          </svg>
        </div>

        {/* 4. Slides stacked front-to-back with parallax watermark behind each slide */}
        {slides.map((slide, idx) => {
          const chapter = chapters[idx];
          const wmColor = chapter?.belt.isLight
            ? 'rgba(15, 23, 42, 0.065)'
            : 'rgba(255, 255, 255, 0.055)';

          return (
            <div
              key={chapter?.id ?? idx}
              ref={(el) => {
                slideRefs.current[idx] = el;
              }}
              id={chapter?.id}
              data-tunnel-slide={idx}
              data-header-theme={chapter?.theme ?? 'dark'}
              className="tunnel-slide"
              style={{
                zIndex: totalSlides - idx + 10,
                opacity: idx === 0 ? 1 : 0,
                transform:
                  idx === 0
                    ? 'translate3d(0, 0px, 0) scale(1)'
                    : 'translate3d(0, 18px, 0) scale(0.55)',
                pointerEvents: idx === 0 && isActive ? 'auto' : 'none',
              }}
            >
              {/* Huge low-opacity parallax watermark (slide number + 태권도) */}
              <div
                ref={(el) => {
                  watermarkRefs.current[idx] = el;
                }}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 flex select-none flex-col items-center justify-center overflow-clip will-change-transform"
                style={{ color: wmColor }}
              >
                <span className="font-display text-[clamp(8.5rem,38vw,22rem)] font-black leading-[0.82] tracking-[-0.06em] tabular-nums">
                  {chapter?.number ?? String(idx + 1).padStart(2, '0')}
                </span>
                <span className="mt-1 text-[clamp(2.4rem,11vw,6.2rem)] font-bold tracking-[0.22em]">
                  태권도
                </span>
              </div>

              <div className="relative z-10 flex h-full w-full flex-col justify-center">
                {slide}
              </div>
            </div>
          );
        })}

        {/* 5. Top Slim Morphing Belt-Stripe Progress Bar + Compact Belt Pill */}
        {isActive && (
          <>
            <div
              className="pointer-events-none fixed left-0 right-0 top-0 z-[60] h-[5px]"
              style={{
                backgroundColor: isCurrentLight
                  ? 'rgba(15, 23, 42, 0.14)'
                  : 'rgba(255, 255, 255, 0.12)',
              }}
              aria-hidden="true"
            >
              <div
                className="relative h-full w-full origin-left will-change-transform"
                style={{
                  transform: `scaleX(${Math.max(0.02, Math.min(1, progress)).toFixed(4)})`,
                }}
              >
                {chapters.map((chapter, idx) => (
                  <div
                    key={chapter.belt.id}
                    ref={(el) => {
                      stripeLayerRefs.current[idx] = el;
                    }}
                    className="absolute inset-0 will-change-[opacity]"
                    style={{
                      background: chapter.belt.stripeGradient,
                      opacity: idx === 0 ? 1 : 0,
                    }}
                  />
                ))}
                {/* Slim belt bar rank tip */}
                <span
                  className="absolute bottom-0 right-0 top-0 w-[6px]"
                  style={{
                    backgroundColor: current?.belt.accent2 ?? '#EAB308',
                  }}
                />
              </div>
            </div>

            <div
              className="pointer-events-none fixed right-4 top-3.5 z-[55] flex items-center gap-2 rounded-full border px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.14em] backdrop-blur-sm transition-colors duration-300"
              style={{
                backgroundColor: isCurrentLight
                  ? 'rgba(255,255,255,0.72)'
                  : 'rgba(9,9,11,0.58)',
                borderColor: isCurrentLight
                  ? 'rgba(15,23,42,0.18)'
                  : 'rgba(255,255,255,0.18)',
                color: current?.belt.text ?? '#FAFAFA',
              }}
            >
              <span
                aria-hidden="true"
                className="h-2 w-4 rounded-[2px] border border-black/20"
                style={{ backgroundColor: current?.belt.bg }}
              />
              <span className="font-semibold tabular-nums">
                {current?.number}/{String(totalSlides).padStart(2, '0')}
              </span>
              <span className="opacity-80">{current?.shortLabel}</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
