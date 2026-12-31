'use client';

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  CalendarCheck,
  ExternalLink,
  Instagram,
  MapPin,
  ShieldCheck,
  Star,
  Clock,
  FileText,
  X,
  MessageCircle,
  Award,
  Users,
} from "lucide-react";
import { getIstBatchStatus } from "@/lib/batch-status";
import { SITE_CONFIG } from "@/config/site";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { DICTIONARY } from "@/config/translations";

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface YoddhaScrollViewProps {
  /** Scroll container ref from AppTabShell.tsx so ScrollTrigger tracks tab scrolling */
  scrollerRef?: React.RefObject<HTMLDivElement | null>;
  /** Switch tabs inside AppTabShell without hard reload */
  onNavigateTab?: (path: "/" | "/taekwondo" | "/booking") => void;
}

const GALLERY_IMAGES = [
  { src: "/images/hall-1.jpeg", alt: "Polo Field Indoor Hall Mat Area" },
  { src: "/images/hall-2.jpeg", alt: "Evening Training Floor" },
  { src: "/images/group-0.jpeg", alt: "Yoddha Taekwondo Academy Group" },
  { src: "/images/group-1.jpeg", alt: "Students Training Session" },
  { src: "/images/group-2.jpeg", alt: "Evening Batch Practice" },
  { src: "/images/group-3.jpeg", alt: "Academy Team Photo" },
  { src: "/images/group-4.jpeg", alt: "Yoddha Athletes" },
];

const WHATSAPP_LINK =
  "https://wa.me/917700839835?text=" +
  encodeURIComponent(
    "Hello Yoddha Taekwondo Academy, I would like to inquire about a free trial session."
  );

const MAPS_LINK =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(
    "Polo Field Indoor Hall, PWD Colony, Laheriasarai, Darbhanga, Bihar 846001"
  );

export default function YoddhaScrollView({
  scrollerRef,
  onNavigateTab,
}: YoddhaScrollViewProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [bioOpen, setBioOpen] = useState(false);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [batchStatus, setBatchStatus] = useState<{
    text: string;
    isOpen: boolean;
  } | null>(null);

  const { lang } = useLanguage();
  const t = DICTIONARY[lang];

  // Live IST batch status (polls every 30s, same as Hero previously)
  useEffect(() => {
    const update = () => {
      const status = getIstBatchStatus(new Date());
      setBatchStatus({ text: status.badgeText, isOpen: status.isOpenNow });
    };
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !rootRef.current) return;

    const scroller = scrollerRef?.current ?? undefined;

    const ctx = gsap.context(() => {
      // Hero instant split-entry slam (no scroll wait)
      gsap.fromTo(
        ".hero-left",
        { x: -80, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.85, ease: "power4.out", stagger: 0.08 }
      );
      gsap.fromTo(
        ".hero-right",
        { x: 80, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.85, ease: "power4.out", delay: 0.08 }
      );

      // Alternating side-entry headlines on scroll
      gsap.utils.toArray<HTMLElement>("[data-belt-section]").forEach((section) => {
        const leftItems = section.querySelectorAll(".slide-left");
        const rightItems = section.querySelectorAll(".slide-right");
        const stripe = section.querySelector(".belt-stripe");

        if (stripe) {
          gsap.fromTo(
            stripe,
            { scaleX: 0, transformOrigin: "left center" },
            {
              scaleX: 1,
              duration: 0.75,
              ease: "power3.out",
              scrollTrigger: {
                trigger: section,
                scroller,
                start: "top 85%",
                once: true,
              },
            }
          );
        }

        if (leftItems.length) {
          gsap.fromTo(
            leftItems,
            { x: -72, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.8,
              ease: "power4.out",
              stagger: 0.08,
              scrollTrigger: {
                trigger: section,
                scroller,
                start: "top 78%",
                once: true,
              },
            }
          );
        }

        if (rightItems.length) {
          gsap.fromTo(
            rightItems,
            { x: 72, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.8,
              ease: "power4.out",
              stagger: 0.08,
              scrollTrigger: {
                trigger: section,
                scroller,
                start: "top 78%",
                once: true,
              },
            }
          );
        }
      });
    }, rootRef);

    return () => ctx.revert();
  }, [scrollerRef]);

  const go = (path: "/" | "/taekwondo" | "/booking") => {
    if (onNavigateTab) {
      onNavigateTab(path);
    } else if (typeof window !== "undefined") {
      window.location.href = path;
    }
  };

  const badgeText = batchStatus?.text ?? t.heroBadge;
  const isOpen = batchStatus?.isOpen ?? false;

  return (
    <div ref={rootRef} className="w-full overflow-x-clip pb-[calc(6rem+env(safe-area-inset-bottom))]">
      {/* 01 — WHITE BELT HERO */}
      <section className="relative min-h-[88svh] bg-[#F5F3EE] text-[#0F172A] px-5 pt-[4.5rem] pb-14 flex flex-col justify-between overflow-x-clip overflow-y-hidden sm:pt-12">
        {/* Coach cutout in background — right aligned, subtle on mobile */}
        <div className="pointer-events-none absolute right-0 bottom-0 h-[62svh] sm:h-[74svh] w-auto max-w-none opacity-[0.35] sm:opacity-[0.55]">
          <img
            src="/images/hero.png"
            alt="Yoddha Taekwondo Academy coach cutout"
            loading="eager"
            className="h-full w-auto max-w-none object-contain object-bottom scale-[1.06] origin-bottom select-none"
          />
        </div>
        <div className="max-w-6xl mx-auto w-full flex flex-wrap items-center justify-between gap-2.5 z-10 relative sm:pr-28">
          <div className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#0F172A]/15 bg-white/85 px-3.5 py-1.5 text-xs font-mono font-semibold uppercase tracking-wider">
            <span
              className={`h-2 w-2 shrink-0 rounded-full ${isOpen ? "bg-emerald-500 animate-pulse" : "bg-[#DC2626]"
                }`}
            />
            <span className={lang === "hi" ? "leading-normal py-0.5" : ""}>{badgeText}</span>
          </div>
          <div className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#0F172A] text-[#F5F3EE] px-3.5 py-1.5 text-xs font-mono">
            <Star className="w-3.5 h-3.5 shrink-0 fill-[#D4A017] text-[#D4A017]" />
            <span className={lang === "hi" ? "leading-normal py-0.5" : ""}>{t.heroReviews}</span>
          </div>
        </div>

        <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-12 gap-8 items-center my-8 relative z-10">
          <div className="lg:col-span-7 space-y-1">
            <p className="hero-left text-xs font-mono uppercase tracking-[0.25em] text-[#DC2626] font-bold mb-3">
              Yoddha Taekwondo Academy
            </p>
            <h1 className={`font-display font-bold uppercase tracking-tight ${lang === "hi" ? "leading-normal" : "leading-[0.88]"}`}>
              <span className={`hero-left block text-[clamp(3.2rem,11vw,6.8rem)] ${lang === "hi" ? "py-1" : ""}`}>
                {t.heroHeadline1}
              </span>
              <span className={`hero-right block text-[clamp(3.2rem,11vw,6.8rem)] text-[#DC2626] lg:pl-12 ${lang === "hi" ? "py-1" : ""}`}>
                {t.heroHeadline2}
              </span>
              <span className={`hero-left block text-[clamp(2.4rem,8vw,4.8rem)] text-[#0F172A]/90 ${lang === "hi" ? "py-1" : ""}`}>
                {t.heroHeadline3}
              </span>
            </h1>
            <p className="hero-left pt-4 max-w-md text-sm sm:text-base text-[#0F172A]/75">
              {t.heroSubhead}
            </p>
            <div className="hero-left pt-5 flex flex-wrap gap-3">
              <button
                onClick={() => go("/booking")}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#DC2626] text-white px-6 py-3 text-sm font-semibold shadow-lg hover:bg-[#B91C1C] transition"
              >
                <CalendarCheck className="w-4 h-4 shrink-0" />
                <span className={lang === "hi" ? "leading-normal py-0.5" : ""}>{t.heroCtaTrial}</span>
              </button>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#0F172A]/20 bg-white text-[#0F172A] px-5 py-3 text-sm font-semibold hover:bg-[#0F172A]/5 transition"
              >
                <MessageCircle className="w-4 h-4 shrink-0 text-emerald-600" />
                <span className={lang === "hi" ? "leading-normal py-0.5" : ""}>{t.heroCtaWhatsApp}</span>
              </a>
            </div>
          </div>

          {/* Academy Banner Card — replaces the old dark coach cutout box */}
          <div className="lg:col-span-5 relative overflow-hidden rounded-3xl bg-[#0F172A] shadow-2xl">
            <img
              src="/images/group-0.jpeg"
              alt="Yoddha Taekwondo Academy banner"
              className="w-full h-[420px] sm:h-[460px] object-cover object-center"
            />
            <div className="absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-[#0F172A]/95 to-transparent flex flex-col items-start justify-end px-4 pb-6">
              <span className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-[#F59E0B]">
                YODDHA TAEKWONDO ACADEMY
              </span>
              <span className="text-xs sm:text-sm font-semibold text-[#F5F3EE]/95 mt-0.5">
                Polo Field Indoor Hall · Laheriasarai
              </span>
              <span className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.12em] text-[#F59E0B]/90 mt-1">
                White → Black Belt Progression
              </span>
            </div>
          </div>
        </div>
      </section>

        {/* Notice Ticker — Achievement & Notice Board */}
        <section className="relative bg-[#151422] text-[#FBF9F2] px-5 py-4 overflow-x-clip">
          <div
            className="flex items-center gap-6 overflow-hidden whitespace-nowrap animate-marquee-left sm:animate-marquee-left"
            data-no-tab-swipe="true"
            aria-label="Academy notices and announcements"
          >
            <span className="inline-flex items-center gap-2 bg-[#A99BEA]/20 border border-[#A99BEA]/30 rounded-full px-4 py-2 text-[10px] sm:text-xs font-mono font-semibold uppercase tracking-wider text-[#FBF9F2]">
              <Star className="w-3 h-3 text-[#F59E0B]" />
              NOTICE BOARD
            </span>
            {SITE_CONFIG.notices.map((notice) => (
              <span
                key={notice}
                className="inline-flex items-center gap-2 bg-[#A99BEA]/10 border border-[#A99BEA]/20 rounded-full px-4 py-2 text-[10px] sm:text-xs font-mono font-semibold uppercase tracking-wider text-[#FBF9F2]/90 whitespace-nowrap"
              >
                <Star className="w-3 h-3 text-[#F59E0B]/80" />
                {notice}
              </span>
            ))}
            {/* Duplicate set for seamless loop */}
            <span className="inline-flex items-center gap-2 bg-[#A99BEA]/20 border border-[#A99BEA]/30 rounded-full px-4 py-2 text-[10px] sm:text-xs font-mono font-semibold uppercase tracking-wider text-[#FBF9F2]">
              <Star className="w-3 h-3 text-[#F59E0B]" />
              NOTICE BOARD
            </span>
            {SITE_CONFIG.notices.map((notice) => (
              <span
                key={notice + "-loop"}
                className="inline-flex items-center gap-2 bg-[#A99BEA]/10 border border-[#A99BEA]/20 rounded-full px-4 py-2 text-[10px] sm:text-xs font-mono font-semibold uppercase tracking-wider text-[#FBF9F2]/90 whitespace-nowrap"
              >
                <Star className="w-3 h-3 text-[#F59E0B]/80" />
                {notice}
              </span>
            ))}
          </div>
        </section>

        {/* 02 — YELLOW BELT ABOUT & STATS */}
      <section
        data-belt-section
        className="relative overflow-x-clip bg-[#FACC15] text-[#0F172A] px-5 py-16"
      >
        <div className="belt-stripe absolute top-0 inset-x-0 h-2 bg-[#1D4ED8]" />
        <div className="max-w-6xl mx-auto">
          <h2 className="mt-2 font-display font-bold uppercase leading-[0.9] tracking-tight text-[clamp(2.4rem,8vw,4.5rem)]">
            <span className="slide-left block">Built on Discipline</span>
            <span className="slide-right block text-[#1D4ED8]">
              &amp; Mutual Respect
            </span>
          </h2>

          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { value: "5.0★", label: "Google Rating (6 Reviews)" },
              { value: "07", label: "Training Tracks" },
              { value: "6 Days", label: "Mon–Sat Evening" },
              { value: "All Ages", label: "Kids, Teens & Adults" },
            ].map((stat, i) => (
              <div
                key={stat.label}
                className={`${i % 2 === 0 ? "slide-left" : "slide-right"
                  } rounded-2xl bg-[#0F172A] text-[#F5F3EE] p-5`}
              >
                <div className="font-display text-3xl sm:text-4xl font-bold text-[#FACC15]">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs font-mono text-[#F5F3EE]/80">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="slide-left mt-6 rounded-2xl bg-white/70 border border-[#0F172A]/10 p-4 flex flex-wrap items-center justify-between gap-3 text-sm font-medium">
            <span className="inline-flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#1D4ED8]" />
              {t.timingsLabel}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#DC2626]" />
              {t.venueLabel}
            </span>
          </div>
        </div>
      </section>

      {/* 03 — GREEN BELT COACH SPOTLIGHT (Editorial Upgrade) */}
      <section
        data-belt-section
        className="relative overflow-x-clip bg-[#065F46] text-[#FEFCE8] px-5 py-20"
      >
        <div className="belt-stripe absolute top-0 inset-x-0 h-2 bg-[#B45309]" />
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 slide-left">
            <div className="relative h-[360px] sm:h-[440px] flex items-end justify-center overflow-hidden rounded-3xl border-2 border-[#B45309] shadow-2xl bg-gradient-to-b from-[#043927] to-[#065F46]">
              <img
                src="/images/coach-profile.png"
                alt="Coach Kanhaiya Khandelwal"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-contain object-bottom scale-[1.12] origin-bottom"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display font-bold uppercase leading-[0.9] tracking-tight text-[clamp(2.5rem,8vw,4.5rem)]">
              <span className="slide-right block">Kanhaiya</span>
              <span className="slide-left block text-[#FDE68A]">Khandelwal</span>
            </h2>
            <div className="slide-right flex flex-wrap gap-2 text-xs font-mono">
              <span className="rounded-full bg-[#B45309] text-white px-3 py-1">
                Black Belt
              </span>
              <span className="rounded-full bg-white/10 border border-white/20 px-3 py-1">
                {t.coachTitle}
              </span>
            </div>
            <div className="slide-right flex items-center gap-2 mt-2 text-sm font-semibold text-[#FDE68A]">
              <ShieldCheck className="w-3 h-3" />
              <span>Approved by Darbhanga Taekwondo Association</span>
            </div>
            <p className="slide-right text-sm sm:text-base text-[#FEFCE8]/85 max-w-xl leading-relaxed">
              {t.coachBio1}
            </p>

            <div className="slide-right grid sm:grid-cols-3 gap-3 pt-2">
              {[
                {
                  icon: ShieldCheck,
                  title: "Lead Instruction",
                  desc: "Structured floor coaching",
                },
                {
                  icon: Award,
                  title: "Kyorugi & Safety",
                  desc: "Controlled sparring drills",
                },
                {
                  icon: Users,
                  title: "Kids & Teens",
                  desc: "Respect & focus mentorship",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl bg-black/20 border border-white/15 p-3.5"
                >
                  <item.icon className="w-4 h-4 text-[#FDE68A] mb-2" />
                  <div className="text-sm font-semibold">{item.title}</div>
                  <div className="text-xs text-[#FEFCE8]/70 mt-0.5">
                    {item.desc}
                  </div>
                </div>
              ))}
            </div>

            <div className="slide-right flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => setBioOpen(true)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#FEFCE8] text-[#065F46] px-5 py-2.5 text-sm font-semibold hover:bg-white transition"
              >
                Read Full Bio
              </button>
              <a
                href="https://www.instagram.com/kanhaiya_tkd_03/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold hover:bg-white/10 transition"
              >
                <Instagram className="w-4 h-4 shrink-0" />
                @kanhaiya_tkd_03
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 04 — BLUE BELT STANDARDS & TRUST (Replaces Empty Affiliation Placeholders) */}
      <section
        data-belt-section
        className="relative overflow-x-clip bg-[#0F172A] text-[#F1F5F9] px-5 py-16"
      >
        <div className="belt-stripe absolute top-0 inset-x-0 h-2 bg-[#38BDF8]" />
        <div className="max-w-6xl mx-auto">
          <h2 className="mt-2 font-display font-bold uppercase leading-[0.9] text-[clamp(2.2rem,7vw,4rem)]">
            <span className="slide-left block">Structured Training</span>
            <span className="slide-right block text-[#38BDF8]">
              Zero Shortcuts
            </span>
          </h2>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: "Evening Batches", desc: "Dedicated 4:00–6:30 PM IST schedule, 6 days a week." },
              { title: "Safe Sparring Gear", desc: "Controlled Kyorugi drills prioritizing safety first." },
              { title: "Rank Progression", desc: "Clear White → Black belt syllabus & grading milestones." },
              { title: "Darbhanga Taekwondo Association", desc: "Officially approved district association affiliation." },
            ].map((card, i) => (
              <div
                key={card.title}
                className={`${i % 2 === 0 ? "slide-left" : "slide-right"
                  } rounded-2xl border border-[#38BDF8]/25 bg-white/5 p-5`}
              >
                <div className="text-sm font-semibold text-[#38BDF8]">
                  {card.title}
                </div>
                <p className="mt-1.5 text-xs text-[#F1F5F9]/75 leading-relaxed">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 — RED BELT REVIEWS, LOCATION & ADMISSION */}
      <section
        data-belt-section
        className="relative overflow-x-clip bg-[#7F1D1D] text-[#FEFCE8] px-5 py-16"
      >
        <div className="belt-stripe absolute top-0 inset-x-0 h-2 bg-[#F59E0B]" />
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 items-center">
          <div className="slide-left space-y-3">
            <h2 className="font-display font-bold uppercase leading-[0.9] text-[clamp(2.2rem,7vw,4rem)]">
              Find Us In Darbhanga
            </h2>
            <p className="text-sm text-[#FEFCE8]/85">
              Polo Field Indoor Hall, PWD Colony, Laheriasarai, Darbhanga, Bihar
              846001
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#F59E0B] text-[#0F172A] px-5 py-2.5 text-sm font-semibold"
              >
                <MapPin className="w-4 h-4 shrink-0" />
                Get Directions
              </a>
              <a
                href="/admission-form/yoddha-admission-form.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold hover:bg-white/10"
              >
                <FileText className="w-4 h-4 shrink-0" />
                Admission Form
              </a>
            </div>
          </div>

          <div className="slide-right min-w-0 rounded-3xl bg-[#291512] border border-[#F59E0B]/30 p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#F59E0B]">
              <Star className="w-5 h-5 fill-[#F59E0B]" />
              <span className="font-display text-3xl font-bold">5.0 / 5.0</span>
            </div>
            <p className="text-sm text-[#FEFCE8]/80">
              Rated 5 stars across 6 Google Reviews from parents and students in
              Laheriasarai.
            </p>
            <a
              href="https://www.instagram.com/yoddha_taekwondo_academy_03/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 text-xs font-mono text-[#FCD34D] hover:underline"
            >
              <Instagram className="w-4 h-4 shrink-0" />
              @yoddha_taekwondo_academy_03
            </a>

            {/* Swipeable Parent/Student Reviews Strip */}
            <div className="mt-4">
              <p className="slide-left mb-2 text-xs font-mono uppercase tracking-[0.25em] text-[#FCD34D]">
                What Parents & Students Say
              </p>
              <div
                data-carousel="true"
                data-no-tab-swipe="true"
                className="no-scrollbar -mx-2 flex gap-4 overflow-x-auto snap-x snap-mandatory px-2 pb-2 [-webkit-overflow-scrolling:touch]"
              >
                {SITE_CONFIG.reviews.map((review) => (
                  <div
                    key={review.id}
                    className="snap-start shrink-0 w-[280px] sm:w-[320px] rounded-2xl border border-[#F59E0B]/30 bg-[#291512] p-4"
                  >
                    <div className="flex items-center gap-1 mb-2 text-[#F59E0B]">
                      {[1, 2, 3, 4, 5].map((star, i) => (
                        <Star
                          key={star}
                          className="w-3 h-3 fill-[#F59E0B]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <p className="text-sm text-[#FEFCE8]/90 leading-relaxed mb-3">
                      &quot;{review.text}&quot;
                    </p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-sm font-semibold text-[#FEFCE8]">
                        {review.author}
                      </span>
                      <span className="text-xs font-mono text-[#BDB9D2]/80 uppercase tracking-[0.1em]">
                        {review.role}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              {SITE_CONFIG.googleReviewsUrl && (
                <a
                  href={SITE_CONFIG.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-mono text-[#FCD34D] hover:underline"
                >
                  See all on Google Reviews
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 06 — GALLERY SNAP REEL */}
      <section
        data-belt-section
        className="relative overflow-x-clip bg-[#18181B] text-white px-5 py-16"
      >
        <div className="belt-stripe absolute top-0 inset-x-0 h-2 bg-[#A99BEA]" />
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between mb-6">
            <div>
              <h2 className="slide-left font-display font-bold uppercase text-3xl sm:text-5xl mt-1">
                Training Gallery
              </h2>
            </div>
            <span className="text-xs font-mono text-white/50 hidden sm:inline">
              Swipe →
            </span>
          </div>
          <div
            data-carousel="true"
            data-no-tab-swipe="true"
            className="no-scrollbar -mx-5 flex gap-4 overflow-x-auto snap-x snap-mandatory px-5 pb-3 [-webkit-overflow-scrolling:touch] sm:mx-0 sm:px-0"
          >
            {GALLERY_IMAGES.map((img) => (
              <button
                key={img.src}
                onClick={() => setLightboxSrc(img.src)}
                className="snap-start shrink-0 w-[260px] sm:w-[320px] h-[220px] rounded-2xl overflow-hidden border border-white/10 focus:outline-none focus:ring-2 focus:ring-[#A99BEA]"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover hover:scale-105 transition duration-300"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 07 — BLACK BELT CTA */}
      <section
        data-belt-section
        className="relative overflow-x-clip bg-[#09090B] text-[#FAFAFA] px-5 py-20 text-center"
      >
        <div className="belt-stripe absolute top-0 inset-x-0 h-2 bg-[#EAB308]" />
        <div className="max-w-3xl mx-auto space-y-5">
          <h2 className="font-display font-bold uppercase leading-[0.9] text-[clamp(2.5rem,9vw,5rem)]">
            <span className="slide-left block">Ready to Step</span>
            <span className="slide-right block text-[#EAB308]">
              Onto the Mat?
            </span>
          </h2>
          <div className="pt-4 flex flex-wrap justify-center gap-3">
            <button
              onClick={() => go("/booking")}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#EAB308] text-[#09090B] px-7 py-3.5 text-sm font-bold hover:bg-[#FACC15] transition"
            >
              Book a Trial
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
            <button
              onClick={() => go("/taekwondo")}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold hover:bg-white/10 transition"
            >
              Explore Taekwondo
            </button>
          </div>
        </div>
      </section>

      {/* Coach Bio Modal */}
      {bioOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setBioOpen(false)}
        >
          <div
            className="max-w-lg w-full rounded-3xl bg-[#065F46] text-[#FEFCE8] border border-[#B45309] p-6 relative space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setBioOpen(false)}
              className="absolute top-3 right-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/25 hover:bg-black/40"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="font-display text-2xl font-bold uppercase">
              Coach Kanhaiya Khandelwal
            </h3>
            <p className="text-xs font-mono text-[#FDE68A]">
              Black Belt · Head Coach &amp; Lead Instructor
            </p>
            <p className="text-sm leading-relaxed text-[#FEFCE8]/90">
              Kanhaiya leads evening training at Yoddha Taekwondo Academy with a
              disciplined focus on clean fundamentals, posture correction, and
              individual feedback so every student progresses safely.
            </p>
            <p className="text-sm leading-relaxed text-[#FEFCE8]/90">
              From kids building confidence and focus to teens and adults
              practicing controlled Kyorugi sparring and Poomsae forms, every
              session balances respect, fitness, and steady rank growth.
            </p>
          </div>
        </div>
      )}

      {/* Gallery Lightbox */}
      {lightboxSrc && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxSrc(null)}
        >
          <button
            onClick={() => setLightboxSrc(null)}
            className="absolute top-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={lightboxSrc}
            alt="Gallery preview"
            className="max-h-[85dvh] max-w-full rounded-2xl object-contain"
          />
        </div>
      )}
    </div>
  );
}
