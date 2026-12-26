'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { getIstBatchStatus, type IstBatchStatus } from '@/lib/batch-status';
import {
  TUNNEL_STATE_EVENT,
  requestTunnelJump,
  type TunnelStateDetail,
} from '@/components/tunnel/tunnel-config';

/**
 * Hero — Slide 01 (White Belt: #F5F3EE bg, #DC2626 red, #D4A017 gold, dark text).
 * Transparent shell lets the smooth GPU belt-color gradient morph shine through.
 */
export function Hero({
  onOpenBooking,
  onOpenTaekwondo,
}: {
  onOpenBooking?: () => void;
  onOpenTaekwondo?: () => void;
} = {}) {
  const [batchStatus, setBatchStatus] = useState<IstBatchStatus | null>(null);
  const [cueVisible, setCueVisible] = useState(true);

  useEffect(() => {
    const update = () => setBatchStatus(getIstBatchStatus(new Date()));
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onTunnelState = (event: Event) => {
      const detail = (event as CustomEvent<TunnelStateDetail>).detail;
      if (!detail) return;
      setCueVisible(detail.progress < 0.05);
    };
    window.addEventListener(TUNNEL_STATE_EVENT, onTunnelState);
    return () => window.removeEventListener(TUNNEL_STATE_EVENT, onTunnelState);
  }, []);

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex h-full w-full flex-col justify-between overflow-clip bg-transparent text-[#0F172A]"
    >
      {/* Subtle architectural hall texture behind dark-on-light White Belt canvas */}
      <div
        aria-hidden="true"
        data-depth-layer="back"
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <img
          src="/images/hall-2.jpeg"
          alt=""
          className="h-full w-full object-cover object-center opacity-[0.06]"
        />
      </div>

      {/* Hero Cutout Image positioned on the right side */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 right-0 z-[5] flex h-[64dvh] w-auto items-end justify-end sm:bottom-8 sm:right-2 sm:h-[80dvh] lg:bottom-0 lg:right-8 lg:h-[94dvh] xl:right-16"
      >
        {/* Subtle warm red/gold aura behind transparent cutout */}
        <div
          className="absolute bottom-[8%] right-[16%] h-[68%] w-[68%] rounded-full opacity-55 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(220,38,38,0.22) 0%, rgba(212,160,23,0.18) 52%, transparent 78%)',
          }}
        />
        <img
          src="/images/hero.png"
          alt=""
          className="relative h-[128%] w-auto max-w-none origin-bottom translate-x-[12%] translate-y-[11%] select-none object-contain object-bottom opacity-[0.28] drop-shadow-[0_24px_38px_rgba(15,23,42,0.24)] sm:translate-x-[6%] sm:opacity-95 lg:translate-x-0"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#E7E1D3] via-[#E7E1D3]/45 to-transparent sm:h-16"
        />
      </div>

      {/* Main Content (left side) */}
      <div
        data-depth-layer="front"
        className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 pt-16 pb-20 sm:px-8 sm:pt-20 sm:pr-[38vw] lg:px-14 lg:pr-[36vw]"
      >
        {/* Top Meta Strip */}
        <div className="flex flex-wrap items-center gap-2 font-mono-tech text-[9px] uppercase tracking-[0.16em] text-[#0F172A]/75 sm:gap-3 sm:text-[11px] sm:tracking-[0.2em]">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#0F172A]/15 bg-white/75 px-3 py-1">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                batchStatus?.isOpenNow ? 'bg-[#059669]' : 'bg-[#DC2626]'
              }`}
              aria-hidden="true"
            />
            <span className="font-semibold text-[#0F172A]">
              {batchStatus?.badgeText ?? 'Mon – Sat · 4:00 PM – 6:30 PM IST'}
            </span>
          </span>

          <span className="inline-flex items-center gap-1.5 text-[#0F172A]/75">
            <MapPin className="h-3 w-3 text-[#DC2626] sm:h-3.5 sm:w-3.5" aria-hidden="true" />
            Laheriasarai, Darbhanga
          </span>
        </div>

        {/* Display Headline with staggered rotating kinetic beats */}
        <div className="mt-4 max-w-4xl sm:mt-6">
          <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.22em] text-[#DC2626] sm:text-xs">
            Yoddha Taekwondo Academy
          </p>
          <h1
            id="hero-heading"
            className="font-display mt-2 text-[clamp(2.85rem,12vw,7.4rem)] font-bold uppercase leading-[0.9] tracking-[-0.025em] text-[#0F172A] sm:mt-3"
          >
            <span className="flex flex-wrap gap-x-[0.22em]">
              <span data-kinetic-beat="0" className="inline-block origin-center will-change-transform">
                Discipline
              </span>
              <span data-kinetic-beat="1" className="inline-block origin-center will-change-transform">
                Forged
              </span>
            </span>
            <span className="flex flex-wrap gap-x-[0.22em]">
              <span
                data-kinetic-beat="2"
                className="inline-block origin-center text-[#DC2626] will-change-transform"
              >
                Every
              </span>
              <span
                data-kinetic-beat="3"
                className="inline-block origin-center text-[#B4830E] will-change-transform"
              >
                Evening.
              </span>
            </span>
          </h1>
          <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-[#0F172A]/80 sm:mt-5 sm:text-lg">
            Structured Taekwondo training from White Belt to Black Belt at Polo Field
            Indoor Hall — building self-defense, fitness, confidence, and focus for
            kids, teens, and adults.
          </p>
        </div>

        {/* CTAs */}
        <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-7 sm:gap-4">
          {onOpenBooking ? (
            <button
              type="button"
              onClick={onOpenBooking}
              className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#DC2626] px-6 text-[11px] font-bold uppercase tracking-[0.15em] text-[#F5F3EE] transition-colors duration-200 hover:bg-[#0F172A] sm:h-[52px] sm:px-7 sm:text-xs"
            >
              Book a Free Trial
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </button>
          ) : (
            <Link
              href="/booking"
              className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#DC2626] px-6 text-[11px] font-bold uppercase tracking-[0.15em] text-[#F5F3EE] transition-colors duration-200 hover:bg-[#0F172A] sm:h-[52px] sm:px-7 sm:text-xs"
            >
              Book a Free Trial
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          )}

          {onOpenTaekwondo ? (
            <button
              type="button"
              onClick={onOpenTaekwondo}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#0F172A]/25 bg-white/70 px-5 text-[11px] font-bold uppercase tracking-[0.15em] text-[#0F172A] transition-colors duration-200 hover:border-[#D4A017] hover:bg-[#D4A017]/20 sm:h-[52px] sm:px-7 sm:text-xs"
            >
              Explore Taekwondo
            </button>
          ) : (
            <button
              type="button"
              onClick={() => requestTunnelJump('about')}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#0F172A]/25 bg-white/70 px-5 text-[11px] font-bold uppercase tracking-[0.15em] text-[#0F172A] transition-colors duration-200 hover:border-[#D4A017] hover:bg-[#D4A017]/20 sm:h-[52px] sm:px-7 sm:text-xs"
            >
              Explore Programs
            </button>
          )}
        </div>

        <p className="mt-3 font-mono-tech text-[9px] uppercase tracking-[0.16em] text-[#0F172A]/70 sm:mt-4 sm:text-[10px]">
          {SITE_CONFIG.rating.score.toFixed(1)}/5.0 ★ ({SITE_CONFIG.rating.reviewCount} Google Reviews) · Walk-in inquiries welcome
        </p>

        {/* Minimal entry swipe cue — fades after 5% scroll */}
        <div
          className={`mt-5 flex items-center gap-2 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.2em] text-[#DC2626] transition-opacity duration-300 sm:mt-6 ${
            cueVisible ? 'opacity-100' : 'pointer-events-none opacity-0'
          }`}
          aria-hidden={!cueVisible}
        >
          <span className="animate-swipe-cue inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#DC2626]/45">
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span>Swipe up to dive in</span>
        </div>
      </div>
    </section>
  );
}
