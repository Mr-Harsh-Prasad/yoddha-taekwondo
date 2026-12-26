'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  FileText,
  Instagram,
  MapPin,
  Maximize2,
  Navigation,
  ShieldCheck,
  Star,
  X,
} from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { academyData } from '@/config/academyData';
import { getGoogleMapsSearchUrl, getMapsDirectionsUrl } from '@/lib/site-utils';

/**
 * Slide 02 — About (Yellow Belt: #FACC15 bg, #1D4ED8 blue, #EC4899 pink, #0F172A navy text)
 */
export function AboutSlide() {
  return (
    <section
      aria-labelledby="about-heading"
      className="relative flex h-full w-full flex-col justify-center overflow-clip bg-transparent px-5 pt-16 pb-24 text-[#0F172A] sm:px-8 lg:px-14"
    >
      <div
        aria-hidden="true"
        data-depth-layer="back"
        className="pointer-events-none absolute inset-0"
      >
        <img
          src="/images/group-3.jpeg"
          alt=""
          loading="lazy"
          className="h-full w-full object-cover opacity-[0.07]"
        />
      </div>

      <div
        data-depth-layer="front"
        className="relative z-10 mx-auto w-full max-w-[1120px]"
      >
        <div className="mb-3 flex items-center gap-2.5">
          <span className="h-4 w-[3px] bg-[#1D4ED8]" aria-hidden="true" />
          <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.22em] text-[#1D4ED8] sm:text-xs">
            About Yoddha · Darbhanga
          </p>
        </div>

        <h2
          id="about-heading"
          className="font-display text-[clamp(2.1rem,7.8vw,4.6rem)] font-bold uppercase leading-[0.94] tracking-[-0.02em] text-[#0F172A]"
        >
          <span className="flex flex-wrap gap-x-[0.22em]">
            <span data-kinetic-beat="0" className="inline-block origin-center will-change-transform">
              Built on
            </span>
            <span
              data-kinetic-beat="1"
              className="inline-block origin-center text-[#1D4ED8] will-change-transform"
            >
              Discipline
            </span>
          </span>
          <span className="flex flex-wrap gap-x-[0.22em]">
            <span data-kinetic-beat="2" className="inline-block origin-center will-change-transform">
              &amp; Mutual
            </span>
            <span
              data-kinetic-beat="3"
              className="inline-block origin-center text-[#BE185D] will-change-transform"
            >
              Respect.
            </span>
          </span>
        </h2>

        <p className="mt-3 max-w-2xl text-xs font-medium leading-relaxed text-[#0F172A]/85 sm:text-base">
          Every evening at Polo Field Indoor Hall, repetition builds discipline before force.
          Through crisp stances, honest effort, and mutual respect on the mat, students
          develop practical strength and calm confidence that carries far beyond Laheriasarai.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-6 sm:grid-cols-4 sm:gap-4">
          {SITE_CONFIG.highlights.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#0F172A]/15 bg-[#0F172A]/[0.06] p-3.5 sm:p-5"
            >
              <p className="font-display text-2xl font-bold uppercase leading-none text-[#0F172A] tabular-nums sm:text-4xl">
                {stat.value}
              </p>
              <p className="font-mono-tech mt-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#1D4ED8] sm:text-[10px]">
                {stat.label}
              </p>
              <p className="mt-1 hidden text-[11px] leading-snug text-[#0F172A]/75 sm:block">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-[#0F172A]/15 pt-3 font-mono-tech text-[9px] font-semibold uppercase tracking-[0.16em] text-[#0F172A]/75 sm:text-[11px]">
          <span>{SITE_CONFIG.schedule.daysLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{SITE_CONFIG.schedule.hoursLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{SITE_CONFIG.address.street}</span>
        </div>
      </div>
    </section>
  );
}

/**
 * Slide 03 — Coach + Achievements (Green Belt: #065F46 bg, #B45309 bronze-brown, #FEFCE8 ivory)
 * Includes Coach Instagram link on card + inside full bio modal.
 */
export function CoachSlide() {
  const [modalOpen, setModalOpen] = useState(false);
  const { coachProfile, coachAchievements } = academyData;
  const coachIgUrl = coachProfile.instagramUrl?.trim() || null;
  const coachIgHandle = coachProfile.instagramHandle?.trim() || null;

  useEffect(() => {
    if (!modalOpen) return;
    document.documentElement.dataset.scrollLock = 'true';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      delete document.documentElement.dataset.scrollLock;
    };
  }, [modalOpen]);

  return (
    <section
      aria-labelledby="coach-heading"
      className="relative flex h-full w-full flex-col justify-center bg-transparent px-5 pt-16 pb-24 text-[#FEFCE8] sm:px-8 lg:px-14"
    >
      <div data-depth-layer="front" className="mx-auto w-full max-w-[1120px]">
        <div className="mb-4 sm:mb-6">
          <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F59E0B] sm:text-xs">
            Coach &amp; Achievements
          </p>
          <h2
            id="coach-heading"
            className="font-display mt-1 text-[clamp(2.1rem,7.8vw,4.4rem)] font-bold uppercase leading-[0.94] tracking-[-0.02em] text-[#FEFCE8]"
          >
            <span className="flex flex-wrap gap-x-[0.22em]">
              <span data-kinetic-beat="0" className="inline-block origin-center will-change-transform">
                Guided
              </span>
              <span data-kinetic-beat="1" className="inline-block origin-center will-change-transform">
                on Every
              </span>
              <span
                data-kinetic-beat="2"
                className="inline-block origin-center text-[#F59E0B] will-change-transform"
              >
                Rep
              </span>
            </span>
          </h2>
        </div>

        {/* Tappable Coach Profile Card */}
        <div className="rounded-2xl border border-[#FEFCE8]/15 bg-[#04392B]/80 p-4 sm:p-6">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="group w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
          >
            <div className="flex items-start gap-3.5 sm:gap-5">
              {coachProfile.photoUrl ? (
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-[#F59E0B]/45 bg-gradient-to-b from-[#FEFCE8] to-[#D6D3D1] shadow-md sm:h-24 sm:w-24">
                  <img
                    src={coachProfile.photoUrl}
                    alt={coachProfile.name ?? coachProfile.role}
                    className="h-full w-full object-cover object-[53%_48%]"
                  />
                </div>
              ) : (
                <div
                  aria-hidden="true"
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#B45309]/70 bg-[#B45309]/25 font-display text-xl font-bold uppercase text-[#FEFCE8] sm:h-20 sm:w-20 sm:text-2xl"
                >
                  {coachProfile.monogram}
                </div>
              )}

              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-mono-tech text-[9px] uppercase tracking-[0.18em] text-[#F59E0B] sm:text-[10px]">
                      {coachProfile.role}
                    </p>
                    <h3 className="font-display mt-0.5 text-xl font-bold uppercase leading-tight text-[#FEFCE8] sm:text-3xl">
                      {coachProfile.name ?? 'Lead Instructor Profile'}
                    </h3>
                  </div>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#FEFCE8]/20 text-[#FEFCE8] transition-colors group-hover:border-[#F59E0B] group-hover:bg-[#B45309]">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="mt-1.5 flex flex-wrap gap-1.5 font-mono-tech text-[9px] uppercase tracking-[0.12em] text-[#FEFCE8]/85 sm:text-[10px]">
                  {coachProfile.beltRank && (
                    <span className="rounded-full border border-[#FEFCE8]/20 bg-[#065F46] px-2.5 py-0.5">
                      {coachProfile.beltRank}
                    </span>
                  )}
                  {coachProfile.experienceYears && (
                    <span className="rounded-full border border-[#FEFCE8]/20 bg-[#065F46] px-2.5 py-0.5">
                      {coachProfile.experienceYears}
                    </span>
                  )}
                  {!coachProfile.name && (
                    <span className="rounded-full border border-[#FEFCE8]/15 bg-[#065F46]/80 px-2.5 py-0.5 text-[#FEFCE8]/80">
                      Tap for full coaching bio
                    </span>
                  )}
                </div>

                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#FEFCE8]/85 sm:text-sm">
                  {coachProfile.shortBio}
                </p>
              </div>
            </div>
          </button>

          {/* Coach IG + Bio Action Bar */}
          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#FEFCE8]/12 pt-3">
            {coachIgUrl ? (
              <a
                href={coachIgUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/50 bg-[#B45309]/35 px-3.5 py-1.5 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FEFCE8] transition-colors hover:bg-[#B45309]"
              >
                <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{coachIgHandle ?? 'Coach Instagram'}</span>
                <ExternalLink className="h-3 w-3 opacity-80" aria-hidden="true" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-[#FEFCE8]/20 bg-[#065F46]/50 px-3.5 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#FEFCE8]/70">
                <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{coachIgHandle ?? 'Coach IG · Not Set'}</span>
              </span>
            )}

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F59E0B] hover:text-[#FEFCE8]"
            >
              View Full Bio →
            </button>
          </div>
        </div>

        {/* Achievements Strip */}
        <div className="mt-3 sm:mt-4">
          <div className="mb-2 flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#FEFCE8]/80">
            <Award className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
            <span>Achievements</span>
          </div>

          {coachAchievements.length > 0 ? (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
              {coachAchievements.slice(0, 4).map((item) => (
                <article
                  key={item.id}
                  className="rounded-xl border border-[#FEFCE8]/15 bg-[#04392B]/80 p-3.5"
                >
                  <div className="flex items-center justify-between gap-2 font-mono-tech text-[9px] uppercase tracking-[0.14em] text-[#F59E0B]">
                    <span>{item.level}</span>
                    <span>{item.year}</span>
                  </div>
                  <h4 className="font-display mt-1 text-base font-bold uppercase text-[#FEFCE8]">
                    {item.title}
                  </h4>
                  <p className="mt-0.5 text-[11px] text-[#FEFCE8]/80">{item.event}</p>
                </article>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">
              {coachProfile.highlights.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#FEFCE8]/12 bg-[#04392B]/70 p-3 sm:p-4"
                >
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                    <span className="font-mono-tech text-[9px] uppercase tracking-[0.14em] text-[#F59E0B]">
                      {item.role}
                    </span>
                  </div>
                  <p className="font-display mt-1.5 text-base font-bold uppercase leading-tight text-[#FEFCE8] sm:text-lg">
                    {item.title}
                  </p>
                  <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-[#FEFCE8]/80">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Full Bio Modal */}
      {modalOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="coach-bio-modal-title"
            data-no-tab-swipe="true"
            className="fixed inset-0 z-[120] flex items-end justify-center p-3 sm:items-center sm:p-6"
          >
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close coach bio"
              className="fixed inset-0 bg-[#04392B]/85 backdrop-blur-sm"
            />
            <div className="relative z-10 max-h-[82dvh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#FEFCE8]/20 bg-[#064E3B] p-5 text-[#FEFCE8] shadow-2xl sm:p-8">
              <div className="flex items-start justify-between gap-4 border-b border-[#FEFCE8]/15 pb-4">
                <div className="flex items-center gap-3.5">
                  {coachProfile.photoUrl ? (
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-[#F59E0B]/50 bg-gradient-to-b from-[#FEFCE8] to-[#D6D3D1] shadow-md">
                      <img
                        src={coachProfile.photoUrl}
                        alt={coachProfile.name ?? coachProfile.role}
                        className="h-full w-full object-cover object-[53%_48%]"
                      />
                    </div>
                  ) : (
                    <div
                      aria-hidden="true"
                      className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#B45309] bg-[#B45309]/30 font-display text-xl font-bold uppercase text-[#FEFCE8]"
                    >
                      {coachProfile.monogram}
                    </div>
                  )}
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#F59E0B]">
                      {coachProfile.role}
                    </p>
                    <h3
                      id="coach-bio-modal-title"
                      className="font-display text-2xl font-bold uppercase leading-tight sm:text-3xl"
                    >
                      {coachProfile.name ?? 'Lead Instructor Profile'}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#FEFCE8]/20 hover:border-[#F59E0B] hover:text-[#F59E0B]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                {coachProfile.beltRank && (
                  <span className="rounded-full border border-[#F59E0B]/40 bg-[#B45309]/25 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#FEFCE8]">
                    {coachProfile.beltRank}
                  </span>
                )}
                {coachProfile.experienceYears && (
                  <span className="rounded-full border border-[#FEFCE8]/20 bg-[#04392B] px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#FEFCE8]/85">
                    {coachProfile.experienceYears}
                  </span>
                )}
                {coachIgUrl ? (
                  <a
                    href={coachIgUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#F59E0B]/50 bg-[#B45309]/40 px-3 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FEFCE8] hover:bg-[#B45309]"
                  >
                    <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{coachIgHandle ?? 'Coach Instagram'}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-[#FEFCE8]/25 bg-[#04392B]/60 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#FEFCE8]/70">
                    <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{coachIgHandle ?? 'Coach IG · Not Set'}</span>
                  </span>
                )}
              </div>

              <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#FEFCE8]/85">
                {coachProfile.fullBio.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              {coachProfile.certifications.length > 0 && (
                <div className="mt-5 border-t border-[#FEFCE8]/15 pt-4">
                  <p className="font-mono-tech mb-2 text-[10px] uppercase tracking-[0.18em] text-[#F59E0B]">
                    Certifications
                  </p>
                  <ul className="space-y-1.5 text-sm text-[#FEFCE8]">
                    {coachProfile.certifications.map((cert) => (
                      <li key={cert}>• {cert}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-5 border-t border-[#FEFCE8]/15 pt-4">
                <p className="font-mono-tech mb-2 text-[10px] uppercase tracking-[0.18em] text-[#F59E0B]">
                  Achievements
                </p>
                {coachAchievements.length > 0 ? (
                  <div className="space-y-2">
                    {coachAchievements.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-xl border border-[#FEFCE8]/15 bg-[#04392B] p-3"
                      >
                        <div className="flex items-center justify-between font-mono-tech text-[9px] uppercase tracking-[0.14em] text-[#F59E0B]">
                          <span>{item.level}</span>
                          <span>{item.year}</span>
                        </div>
                        <p className="font-display mt-0.5 text-base font-bold uppercase text-[#FEFCE8]">
                          {item.title}
                        </p>
                        <p className="text-xs text-[#FEFCE8]/80">{item.event}</p>
                        {item.note && (
                          <p className="mt-1 text-[11px] text-[#FEFCE8]/70">{item.note}</p>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="rounded-xl border border-dashed border-[#FEFCE8]/20 bg-[#04392B]/60 p-3.5 text-xs text-[#FEFCE8]/75">
                    Verified competition medals and coaching recognitions will appear here once added.
                    Visit Polo Field Indoor Hall during evening hours to meet the coaching team in person.
                  </p>
                )}
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#FEFCE8]/15 pt-4">
                {coachProfile.specialties.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#FEFCE8]/15 bg-[#04392B] px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#FEFCE8]/85"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}

/**
 * Slide 04 — Affiliations Grid (Blue Belt: #0F172A bg, #38BDF8 cyan, #F1F5F9 silver)
 */
export function AffiliationsSlide() {
  return (
    <section
      aria-labelledby="affiliations-heading"
      className="relative flex h-full w-full flex-col justify-center bg-transparent px-5 pt-16 pb-24 text-[#F1F5F9] sm:px-8 lg:px-14"
    >
      <div data-depth-layer="front" className="relative z-10 mx-auto w-full max-w-[1120px]">
        <div className="mb-5 sm:mb-8">
          <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.22em] text-[#38BDF8] sm:text-xs">
            Recognitions &amp; Standards
          </p>
          <h2
            id="affiliations-heading"
            className="font-display mt-1.5 text-[clamp(2.2rem,8.4vw,4.8rem)] font-bold uppercase leading-[0.94] tracking-[-0.02em] text-[#F1F5F9]"
          >
            <span className="flex flex-wrap gap-x-[0.22em]">
              <span data-kinetic-beat="0" className="inline-block origin-center will-change-transform">
                Trusted
              </span>
              <span
                data-kinetic-beat="1"
                className="inline-block origin-center text-[#38BDF8] will-change-transform"
              >
                Affiliations
              </span>
            </span>
          </h2>
          <p className="mt-2 max-w-lg text-xs leading-relaxed text-[#F1F5F9]/75 sm:text-sm">
            Official federation, state, district, and grading body recognitions are
            displayed here as verified credentials are added.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {academyData.affiliations.map((item) => {
            const populated = Boolean(item.name);
            return (
              <article
                key={item.id}
                className={`flex min-h-[148px] flex-col justify-between rounded-2xl border p-4 sm:min-h-[188px] sm:p-5 ${
                  populated
                    ? 'border-[#38BDF8]/40 bg-[#0F172A]/85'
                    : 'border-dashed border-[#38BDF8]/28 bg-[#0F172A]/68'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  {item.logoUrl ? (
                    <img
                      src={item.logoUrl}
                      alt={item.name ?? item.level}
                      className="h-10 w-10 rounded-xl border border-[#38BDF8]/30 bg-[#091122] object-contain p-1"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#38BDF8]/35 bg-[#38BDF8]/12 font-mono-tech text-xs font-semibold text-[#38BDF8]"
                    >
                      {item.shortCode}
                    </div>
                  )}
                  <span className="font-mono-tech text-[8px] uppercase tracking-[0.14em] text-[#F1F5F9]/65 sm:text-[9px]">
                    {item.level}
                  </span>
                </div>

                <div className="mt-4">
                  <h3 className="font-display text-lg font-bold uppercase leading-tight text-[#F1F5F9] sm:text-xl">
                    {item.name ?? item.level}
                  </h3>
                  <p className="mt-1 font-mono-tech text-[9px] uppercase tracking-[0.12em] text-[#38BDF8]/85">
                    {item.affiliationId ?? item.statusLabel}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/**
 * Slide 05 — Reviews + Location / Timings (Red/Brown Belt: #7F1D1D bg, #291512 espresso, #F59E0B gold)
 * Includes Academy Instagram button/strip alongside reviews/map.
 */
export function ReviewsLocationSlide() {
  const directionsUrl = getMapsDirectionsUrl();
  const reviewsUrl = SITE_CONFIG.googleReviewsUrl || getGoogleMapsSearchUrl();
  const academyIgUrl = academyData.academyInfo.instagramUrl?.trim() || null;
  const academyIgHandle = academyData.academyInfo.instagramHandle?.trim() || null;

  return (
    <section
      aria-labelledby="reviews-heading"
      className="relative flex h-full w-full flex-col justify-center bg-transparent px-5 pt-16 pb-24 text-[#FEF3C7] sm:px-8 lg:px-14"
    >
      <div data-depth-layer="front" className="mx-auto w-full max-w-[1120px]">
        <div className="mb-4 sm:mb-6">
          <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F59E0B] sm:text-xs">
            Visit Evening Training
          </p>
          <h2
            id="reviews-heading"
            className="font-display mt-1 text-[clamp(2.1rem,7.8vw,4.4rem)] font-bold uppercase leading-[0.94] tracking-[-0.02em] text-[#FEF3C7]"
          >
            <span className="flex flex-wrap gap-x-[0.22em]">
              <span data-kinetic-beat="0" className="inline-block origin-center will-change-transform">
                Reviews
              </span>
              <span
                data-kinetic-beat="1"
                className="inline-block origin-center text-[#F59E0B] will-change-transform"
              >
                &amp; Location
              </span>
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:gap-5 lg:grid-cols-12">
          {/* Rating Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#F59E0B]/20 bg-[#291512]/80 p-4 sm:p-6 lg:col-span-5">
            <div>
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#FEF3C7]/75">
                Verified {SITE_CONFIG.rating.sourceLabel}
              </p>
              <div className="mt-2.5 flex items-baseline gap-2.5">
                <span className="font-display text-5xl font-bold leading-none text-[#FEF3C7] tabular-nums sm:text-7xl">
                  {SITE_CONFIG.rating.score.toFixed(1)}
                </span>
                <span className="font-display text-xl text-[#FEF3C7]/65">
                  / {SITE_CONFIG.rating.maxScore.toFixed(1)}
                </span>
              </div>
              <div className="mt-2 flex items-center gap-1" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B] sm:h-5 sm:w-5"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="font-mono-tech mt-2 text-[10px] uppercase tracking-[0.14em] text-[#FEF3C7]/80">
                Based on {SITE_CONFIG.rating.reviewCount} {SITE_CONFIG.rating.sourceLabel}
              </p>
            </div>

            <a
              href={reviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F59E0B] hover:text-[#FEF3C7]"
            >
              View Google Reviews
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Venue + Timings Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#F59E0B]/20 bg-[#291512]/80 p-4 sm:p-6 lg:col-span-7">
            <div className="space-y-3">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-2xl font-bold uppercase leading-tight text-[#FEF3C7] sm:text-3xl">
                    {SITE_CONFIG.address.venue}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#FEF3C7]/80 sm:text-sm">
                    {SITE_CONFIG.address.street}, {SITE_CONFIG.address.city},{' '}
                    {SITE_CONFIG.address.state} {SITE_CONFIG.address.postalCode},{' '}
                    {SITE_CONFIG.address.country}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 border-t border-[#FEF3C7]/12 pt-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#FEF3C7] sm:text-xs">
                    {SITE_CONFIG.schedule.daysLabel} · {SITE_CONFIG.schedule.hoursLabel}
                  </p>
                  <p className="mt-0.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#FEF3C7]/70">
                    {SITE_CONFIG.schedule.closedLabel} · Walk-in inquiries welcome
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2.5 border-t border-[#FEF3C7]/12 pt-3">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#F59E0B] px-5 text-xs font-bold uppercase tracking-[0.14em] text-[#291512] transition-colors hover:bg-[#FEF3C7] sm:flex-none"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Get Directions
              </a>

              {academyData.admissionFormPdfUrl && (
                <a
                  href={academyData.admissionFormPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#F59E0B]/50 bg-[#291512] px-4 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FEF3C7] transition-colors hover:bg-[#F59E0B]/20"
                >
                  <FileText className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
                  <span>Admission Form</span>
                </a>
              )}

              {academyIgUrl ? (
                <a
                  href={academyIgUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#F59E0B]/45 bg-[#7F1D1D]/55 px-4 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FEF3C7] transition-colors hover:bg-[#F59E0B]/20"
                >
                  <Instagram className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
                  <span>{academyIgHandle ?? 'Instagram'}</span>
                </a>
              ) : (
                <span className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-dashed border-[#FEF3C7]/25 bg-[#291512]/50 px-4 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#FEF3C7]/65">
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                  <span>{academyIgHandle ?? 'Academy IG · Not Set'}</span>
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Slide 06 — Swipeable Academy Photo Gallery Carousel (hall-1, hall-2, group-0..4)
 */
export function PhotosSlide() {
  const items = SITE_CONFIG.gallery;
  const trackRef = useRef<HTMLDivElement | null>(null);
  const lightboxTouchXRef = useRef<number | null>(null);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const scrollToIndex = useCallback((idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(items.length - 1, idx));
    const card = track.children[clamped] as HTMLElement | undefined;
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
    setActiveSlideIdx(clamped);
  }, [items.length]);

  const handleTrackScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let closestIdx = 0;
    let closestDist = Number.POSITIVE_INFINITY;
    for (let i = 0; i < track.children.length; i++) {
      const child = track.children[i] as HTMLElement;
      const childCenter = child.offsetLeft + child.offsetWidth / 2;
      const dist = Math.abs(childCenter - center);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = i;
      }
    }
    setActiveSlideIdx(closestIdx);
  }, []);

  const prevLightbox = useCallback(() => {
    setLightboxIdx((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length
    );
  }, [items.length]);

  const nextLightbox = useCallback(() => {
    setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % items.length));
  }, [items.length]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    document.documentElement.dataset.scrollLock = 'true';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowLeft') prevLightbox();
      if (e.key === 'ArrowRight') nextLightbox();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      delete document.documentElement.dataset.scrollLock;
    };
  }, [lightboxIdx, prevLightbox, nextLightbox]);

  const activeLightboxItem = lightboxIdx !== null ? items[lightboxIdx] : null;

  return (
    <section
      aria-labelledby="photos-heading"
      className="relative flex h-full w-full flex-col justify-center bg-transparent px-5 pt-16 pb-24 text-[#FAFAFA] sm:px-8 lg:px-14"
    >
      <div data-depth-layer="front" className="mx-auto w-full max-w-[1160px]">
        <div className="mb-4 flex items-end justify-between gap-4 sm:mb-6">
          <div>
            <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A99BEA] sm:text-xs">
              Inside the Hall · Swipe or Tap
            </p>
            <h2
              id="photos-heading"
              className="font-display mt-1 text-[clamp(2.1rem,7.8vw,4.4rem)] font-bold uppercase leading-[0.94] tracking-[-0.02em] text-[#FAFAFA]"
            >
              <span className="flex flex-wrap gap-x-[0.22em]">
                <span data-kinetic-beat="0" className="inline-block origin-center will-change-transform">
                  Academy
                </span>
                <span
                  data-kinetic-beat="1"
                  className="inline-block origin-center text-[#F59E0B] will-change-transform"
                >
                  Gallery
                </span>
              </span>
            </h2>
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <span className="font-mono-tech mr-2 text-xs uppercase tracking-[0.14em] text-[#FAFAFA]/70 tabular-nums">
              {String(activeSlideIdx + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => scrollToIndex(activeSlideIdx - 1)}
              disabled={activeSlideIdx === 0}
              aria-label="Previous photo"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors hover:border-[#F59E0B] hover:text-[#F59E0B] disabled:opacity-35"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToIndex(activeSlideIdx + 1)}
              disabled={activeSlideIdx === items.length - 1}
              aria-label="Next photo"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors hover:border-[#F59E0B] hover:text-[#F59E0B] disabled:opacity-35"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Swipeable Horizontal Snap Track (blocks parent tab-swipe) */}
        <div
          ref={trackRef}
          data-no-tab-swipe="true"
          onScroll={handleTrackScroll}
          className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:gap-4 sm:px-0"
        >
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group relative flex w-[78vw] max-w-[360px] shrink-0 snap-center flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#18181B]/90 text-left transition-colors hover:border-[#F59E0B]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] sm:w-[320px] lg:w-[340px]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0F0F12]">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                    item.aspect === 'portrait' ? 'object-cover object-center' : 'object-cover object-top'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/90 via-transparent to-transparent" />
                <span
                  aria-hidden="true"
                  className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-[#09090B]/65 text-white backdrop-blur-sm transition-colors group-hover:border-[#F59E0B] group-hover:text-[#F59E0B]"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
                <span className="absolute left-3 top-3 rounded-full border border-white/20 bg-[#09090B]/65 px-2.5 py-0.5 font-mono-tech text-[9px] uppercase tracking-[0.14em] text-[#A99BEA] backdrop-blur-sm">
                  {item.category}
                </span>
              </div>
              <div className="p-3.5 sm:p-4">
                <h3 className="font-display text-lg font-bold uppercase leading-tight text-[#FAFAFA] sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-[#FAFAFA]/75 sm:text-xs">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Dots + Mobile Counter */}
        <div
          data-no-tab-swipe="true"
          className="mt-4 flex items-center justify-center gap-2 sm:mt-5"
        >
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToIndex(idx)}
              aria-label={`View photo ${idx + 1}: ${item.title}`}
              className={`h-2 rounded-full transition-all ${
                idx === activeSlideIdx
                  ? 'w-7 bg-[#F59E0B]'
                  : 'w-2 bg-white/30 hover:bg-white/60'
              }`}
            />
          ))}
        </div>
        <p className="mt-2 text-center font-mono-tech text-[9px] uppercase tracking-[0.16em] text-[#FAFAFA]/60 sm:hidden">
          Swipe photos left / right · Tap to zoom
        </p>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activeLightboxItem &&
        lightboxIdx !== null &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Viewing ${activeLightboxItem.title}`}
            data-no-tab-swipe="true"
            className="fixed inset-0 z-[130] flex flex-col justify-between bg-[#09090B]/95 p-4 backdrop-blur-md sm:p-8"
            onTouchStart={(e) => {
              lightboxTouchXRef.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (lightboxTouchXRef.current === null) return;
              const delta = (e.changedTouches[0]?.clientX ?? 0) - lightboxTouchXRef.current;
              if (delta > 56) prevLightbox();
              if (delta < -56) nextLightbox();
              lightboxTouchXRef.current = null;
            }}
          >
            <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-4">
              <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#A99BEA] tabular-nums">
                {String(lightboxIdx + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')} · {activeLightboxItem.category}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close photo viewer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-[#F59E0B] hover:text-[#F59E0B]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative mx-auto my-4 flex min-h-0 w-full max-w-[1280px] flex-1 items-center justify-center">
              <button
                type="button"
                onClick={prevLightbox}
                aria-label="Previous photo"
                className="absolute left-0 z-10 hidden h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-[#09090B]/70 text-white transition-colors hover:border-[#F59E0B] hover:text-[#F59E0B] sm:inline-flex"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <img
                src={activeLightboxItem.image}
                alt={activeLightboxItem.imageAlt}
                className="max-h-[70dvh] max-w-full rounded-xl border border-white/15 object-contain shadow-2xl"
              />
              <button
                type="button"
                onClick={nextLightbox}
                aria-label="Next photo"
                className="absolute right-0 z-10 hidden h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-[#09090B]/70 text-white transition-colors hover:border-[#F59E0B] hover:text-[#F59E0B] sm:inline-flex"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mx-auto max-w-2xl text-center">
              <h3 className="font-display text-2xl font-bold uppercase text-white sm:text-3xl">
                {activeLightboxItem.title}
              </h3>
              <p className="mt-1.5 text-xs text-white/75 sm:text-sm">
                {activeLightboxItem.caption}
              </p>
              <div className="mt-4 flex justify-center gap-4 sm:hidden">
                <button
                  type="button"
                  onClick={prevLightbox}
                  aria-label="Previous photo"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={nextLightbox}
                  aria-label="Next photo"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white"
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

/**
 * Slide 07 — CTA to /booking & /taekwondo (Black Belt: #09090B bg, #EAB308 gold, #FAFAFA white)
 * Includes small Instagram icon link and Admission Form PDF link.
 */
export function CtaSlide({
  onNavigateTab,
}: {
  onNavigateTab: (path: '/taekwondo' | '/booking') => void;
}) {
  const academyIgUrl = academyData.academyInfo.instagramUrl?.trim() || null;
  const academyIgHandle = academyData.academyInfo.instagramHandle?.trim() || null;

  return (
    <section
      aria-labelledby="cta-heading"
      className="relative flex h-full w-full flex-col justify-center bg-transparent px-5 pt-16 pb-24 text-[#FAFAFA] sm:px-8 lg:px-14"
    >
      <div
        aria-hidden="true"
        data-depth-layer="back"
        className="pointer-events-none absolute inset-0"
      >
        <img
          src="/images/hall-2.jpeg"
          alt=""
          loading="lazy"
          className="h-full w-full object-cover opacity-[0.12]"
        />
      </div>

      <div
        data-depth-layer="front"
        className="relative z-10 mx-auto w-full max-w-[920px] text-center"
      >
        <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.22em] text-[#EAB308] sm:text-xs">
          Start Your First Evening
        </p>
        <h2
          id="cta-heading"
          className="font-display mt-2 text-[clamp(2.5rem,9.8vw,5.8rem)] font-bold uppercase leading-[0.9] tracking-[-0.025em] text-[#FAFAFA]"
        >
          <span className="flex flex-wrap justify-center gap-x-[0.22em]">
            <span data-kinetic-beat="0" className="inline-block origin-center will-change-transform">
              Ready to
            </span>
            <span data-kinetic-beat="1" className="inline-block origin-center will-change-transform">
              Step
            </span>
          </span>
          <span className="flex flex-wrap justify-center gap-x-[0.22em]">
            <span
              data-kinetic-beat="2"
              className="inline-block origin-center text-[#EAB308] will-change-transform"
            >
              Onto
            </span>
            <span
              data-kinetic-beat="3"
              className="inline-block origin-center text-[#EAB308] will-change-transform"
            >
              the Mat?
            </span>
          </span>
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#FAFAFA]/80 sm:text-base">
          Book a trial session at {SITE_CONFIG.address.venue} or explore Taekwondo
          programs, belt ranks, tenets, and technique theory.
        </p>

        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
          <button
            type="button"
            onClick={() => onNavigateTab('/booking')}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#EAB308] px-8 text-xs font-bold uppercase tracking-[0.16em] text-[#09090B] transition-colors hover:bg-[#FAFAFA]"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            Book a Trial
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab('/taekwondo')}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#FAFAFA]/25 bg-[#FAFAFA]/10 px-8 text-xs font-bold uppercase tracking-[0.16em] text-[#FAFAFA] transition-colors hover:border-[#EAB308] hover:text-[#EAB308]"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            Explore Taekwondo
          </button>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#FAFAFA]/70">
          <span>
            {SITE_CONFIG.schedule.daysLabel} · {SITE_CONFIG.schedule.hoursLabel}
          </span>
          {academyData.admissionFormPdfUrl && (
            <a
              href={academyData.admissionFormPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#EAB308]/45 px-3 py-1 text-[#EAB308] transition-colors hover:bg-[#EAB308] hover:text-[#09090B]"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Admission Form</span>
            </a>
          )}
          {academyIgUrl ? (
            <a
              href={academyIgUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={academyIgHandle ? `Instagram ${academyIgHandle}` : 'Yoddha Taekwondo Academy on Instagram'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#EAB308]/45 text-[#EAB308] transition-colors hover:bg-[#EAB308] hover:text-[#09090B]"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <span
              aria-label="Instagram link not set"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-dashed border-[#FAFAFA]/25 text-[#FAFAFA]/45"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
