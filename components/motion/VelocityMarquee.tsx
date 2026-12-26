const ITEMS = [
  'YODDHA',
  'LAHERIASARAI',
  'DARBHANGA',
  'KYORUGI',
  'POOMSAE',
  'SELF-DEFENSE',
  'DISCIPLINE',
  'RESPECT',
  'CONFIDENCE',
  'BELT GRADING',
  'KIDS & TEENS',
  'MON – SAT · 4:00 – 6:30 PM',
];

/**
 * Lightweight CSS-only infinite marquee tucked cleanly inside the Hero bottom band.
 * Pauses smoothly on hover and honors prefers-reduced-motion.
 */
export function VelocityMarquee() {
  return (
    <section
      aria-label="Academy Disciplines Marquee"
      className="relative select-none overflow-clip border-y border-[#FBF9F2]/10 bg-[#1D1B2E]/88 py-2.5 sm:py-3.5"
    >
      <div className="flex w-max animate-marquee-left">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
            {ITEMS.map((item) => (
              <div
                key={`${dup}-${item}`}
                className="flex shrink-0 items-center pr-6 sm:pr-10"
              >
                <span className="font-display text-lg font-bold uppercase tracking-[0.04em] text-[#FBF9F2]/90 sm:text-2xl">
                  {item}
                </span>
                <span
                  aria-hidden="true"
                  className="ml-6 h-1.5 w-1.5 rotate-45 bg-[#A99BEA] sm:ml-10 sm:h-2 sm:w-2"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
