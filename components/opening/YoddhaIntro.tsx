"use client";

import React, { useEffect, useState } from "react";

const WORD_1 = "TAEKWONDO".split(""); // 9 letters
const WORD_2 = "YODDHA".split(""); // 6 letters
const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

function randChar() {
  return ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
}

export default function YoddhaIntro() {
  const [visible, setVisible] = useState(false);
  const [phase, setPhase] = useState<"tkd" | "yoddha" | "exit">("tkd");
  const [chars, setChars] = useState<string[]>(() => WORD_1.map(() => randChar()));
  const [lockedCount, setLockedCount] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || sessionStorage.getItem("yoddha_intro_seen_v1")) return;

    sessionStorage.setItem("yoddha_intro_seen_v1", "1");
    window.setTimeout(() => setVisible(true), 0);

    let currentPhase: "tkd" | "yoddha" | "exit" = "tkd";
    let locked = 0;

    // Deliberate mechanical flip speed so every flip reads nicely
    const flipInterval = window.setInterval(() => {
      setChars((prev) => {
        const target = currentPhase === "tkd" ? WORD_1 : WORD_2;
        return target.map((letter, idx) =>
          idx < locked ? letter : randChar()
        );
      });
    }, 70);

    // Phase 1: T-A-E-K-W-O-N-D-O (initial spin 550ms, then 190ms per letter)
    const lockTimers: number[] = [];
    const tkdStart = 550;
    const tkdStep = 190;

    WORD_1.forEach((_, i) => {
      const t = window.setTimeout(() => {
        locked = i + 1;
        setLockedCount(locked);
        setChars((prev) =>
          WORD_1.map((ch, idx) => (idx < locked ? ch : prev[idx] ?? randChar()))
        );
      }, tkdStart + i * tkdStep);
      lockTimers.push(t);
    });

    // Hold TAEKWONDO for 900ms, then flip to YODDHA
    const tkdEnd = tkdStart + WORD_1.length * tkdStep + 900;
    const yoddhaStart = 320;
    const yoddhaStep = 210;

    const toYoddha = window.setTimeout(() => {
      currentPhase = "yoddha";
      locked = 0;
      setPhase("yoddha");
      setLockedCount(0);
      setChars(WORD_2.map(() => randChar()));

      WORD_2.forEach((_, i) => {
        const t = window.setTimeout(() => {
          locked = i + 1;
          setLockedCount(locked);
          setChars((prev) =>
            WORD_2.map((ch, idx) => (idx < locked ? ch : prev[idx] ?? randChar()))
          );
        }, yoddhaStart + i * yoddhaStep);
        lockTimers.push(t);
      });
    }, tkdEnd);

    // Hold YODDHA for 1100ms, then exit cleanly
    const exitStart = tkdEnd + yoddhaStart + WORD_2.length * yoddhaStep + 1100;
    const toExit = window.setTimeout(() => {
      currentPhase = "exit";
      setPhase("exit");
    }, exitStart);

    const doneTimer = window.setTimeout(() => {
      setVisible(false);
    }, exitStart + 500);

    return () => {
      window.clearInterval(flipInterval);
      lockTimers.forEach(window.clearTimeout);
      window.clearTimeout(toYoddha);
      window.clearTimeout(toExit);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (!visible) return null;

  const target = phase === "tkd" ? WORD_1 : WORD_2;

  const dismiss = () => {
    setPhase("exit");
    window.setTimeout(() => setVisible(false), 320);
  };

  return (
    <div
      onClick={dismiss}
      aria-label="Loading Yoddha Taekwondo Academy"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#151422] px-3 sm:px-4 select-none cursor-pointer overflow-hidden transition-all duration-500 ease-out ${
        phase === "exit"
          ? "opacity-0 scale-105 pointer-events-none"
          : "opacity-100 scale-100"
      }`}
    >
      {/* Subtle radial dojo vignette & faint diagonal stripe */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at center, rgba(234,179,8,0.08) 0%, rgba(21,20,34,0) 58%, rgba(0,0,0,0.65) 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-45deg, #FBF9F2 0px, #FBF9F2 1px, transparent 1px, transparent 28px)",
        }}
      />

      {/* Top & bottom martial belt tension bars */}
      <div className="pointer-events-none absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#DC2626] via-[#EAB308] to-[#DC2626]" />
      <div className="pointer-events-none absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-[#DC2626] via-[#EAB308] to-[#DC2626]" />

      {/* 4 Martial Corner Brackets */}
      <div className="pointer-events-none absolute top-5 left-5 h-7 w-7 border-t-2 border-l-2 border-[#EAB308]/60" />
      <div className="pointer-events-none absolute top-5 right-5 h-7 w-7 border-t-2 border-r-2 border-[#EAB308]/60" />
      <div className="pointer-events-none absolute bottom-5 left-5 h-7 w-7 border-b-2 border-l-2 border-[#EAB308]/60" />
      <div className="pointer-events-none absolute bottom-5 right-5 h-7 w-7 border-b-2 border-r-2 border-[#EAB308]/60" />

      {/* Left & Right Vertical Martial Watermarks (Hangul 태권도 / Yoddha) */}
      <div className="pointer-events-none hidden sm:flex absolute left-6 top-1/2 -translate-y-1/2 flex-col items-center gap-3 text-[11px] font-mono tracking-[0.35em] text-[#EAB308]/35 [writing-mode:vertical-rl]">
        태권도 · DISCIPLINE
      </div>
      <div className="pointer-events-none hidden sm:flex absolute right-6 top-1/2 -translate-y-1/2 flex-col items-center gap-3 text-[11px] font-mono tracking-[0.35em] text-[#EAB308]/35 [writing-mode:vertical-rl]">
        DARBHANGA · 2026
      </div>

      {/* Top small martial emblem line */}
      <div className="relative z-10 mb-5 flex items-center gap-3">
        <span className="h-[1px] w-8 bg-[#DC2626]" />
        <span className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.35em] text-[#EAB308]/90">
          {phase === "tkd" ? "태권도 · MARTIAL SPIRIT" : "EST. DARBHANGA · BIHAR"}
        </span>
        <span className="h-[1px] w-8 bg-[#DC2626]" />
      </div>

      {/* Split-flap tile row */}
      <div
        className={`relative z-10 flex w-full max-w-full flex-nowrap items-center justify-center gap-1 sm:gap-2.5 transition-transform duration-500 ${
          phase === "tkd" && lockedCount === WORD_1.length
            ? "scale-[1.03] sm:scale-105"
            : "scale-100"
        }`}
      >
        {target.map((_, idx) => {
          const isLocked = idx < lockedCount;
          const isYoddha = phase !== "tkd";
          return (
            <div
              key={`${phase}-${idx}`}
              className={`relative flex shrink-0 items-center justify-center rounded-md sm:rounded-lg border font-display font-bold uppercase transition-all duration-200 overflow-hidden
                ${
                  isYoddha
                    ? "h-14 w-11 sm:h-20 sm:w-16 text-3xl sm:text-5xl border-[#EAB308]/70 bg-[#1F1D33] text-[#FACC15]"
                    : "h-11 w-[31px] min-[400px]:w-8 sm:h-18 sm:w-14 text-xl min-[400px]:text-2xl sm:text-4xl border-white/20 bg-[#232138] text-[#FBF9F2]"
                }
                ${
                  isLocked
                    ? "scale-105 shadow-[0_0_24px_rgba(234,179,8,0.28)]"
                    : "opacity-80 scale-95"
                }
              `}
            >
              {/* Mechanical flip-calendar center split line */}
              <div className="pointer-events-none absolute inset-x-0 top-1/2 h-[1px] bg-black/55 z-10" />
              <span className="relative z-0 leading-none">{chars[idx]}</span>
            </div>
          );
        })}
      </div>

      {/* Subtle caption appears on YODDHA phase */}
      <div
        className={`relative z-10 mt-6 flex flex-col items-center gap-2 transition-opacity duration-500 ${
          phase === "yoddha" ? "opacity-100" : "opacity-0"
        }`}
      >
        <p className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.3em] text-[#BDB9D2]">
          Taekwondo Academy · Darbhanga
        </p>
        <div className="h-[2px] w-16 rounded-full bg-gradient-to-r from-[#DC2626] via-[#EAB308] to-[#DC2626]" />
      </div>

      <span className="relative z-10 absolute bottom-7 text-[10px] font-mono uppercase tracking-[0.25em] text-white/35">
        Tap anywhere to skip
      </span>
    </div>
  );
}
