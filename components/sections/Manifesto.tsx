/**
 * Manifesto — Slide 07 of the Depth-Zoom Tunnel (porcelain light focal beat).
 * High-contrast editorial statement; dobok image sits alongside on desktop and as subtle accent on mobile.
 */
export function Manifesto() {
  return (
    <section
      aria-labelledby="manifesto-heading"
      className="relative flex h-full w-full flex-col justify-center overflow-clip bg-[#FBF9F2] px-5 pt-20 pb-20 text-[#151422] sm:px-8 lg:px-14"
    >
      <div
        aria-hidden="true"
        data-depth-layer="back"
        className="pointer-events-none absolute inset-0 lg:hidden"
      >
        <img
          src="/images/manifesto-dobok.jpg"
          alt=""
          loading="lazy"
          className="h-full w-full object-cover opacity-[0.09]"
        />
      </div>

      <div
        data-depth-layer="front"
        className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14"
      >
        <div className="lg:col-span-8">
          <div className="mb-4 flex items-center gap-3 sm:mb-6">
            <span className="h-5 w-[2px] bg-[#6F5FD6]" aria-hidden="true" />
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#151422]/65 sm:text-xs">
              Academy Ethos · Darbhanga
            </p>
          </div>

          <h2
            id="manifesto-heading"
            className="font-display text-[clamp(1.85rem,6.5vw,3.9rem)] font-bold uppercase leading-[1.02] tracking-[-0.02em] text-[#151422]"
          >
            Every evening at Polo Field Indoor Hall, repetition builds{' '}
            <span className="text-[#5A49B8]">discipline</span> before force.
            Through crisp stances, honest effort, and mutual{' '}
            <span className="text-[#5A49B8]">respect</span> on the mat, students
            develop practical <span className="text-[#5A49B8]">strength</span>{' '}
            and calm <span className="text-[#5A49B8]">confidence</span> that
            carries far beyond Laheriasarai.
          </h2>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#151422]/15 pt-4 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#151422]/65 sm:mt-8 sm:pt-5 sm:text-xs">
            <span>Monday – Saturday</span>
            <span aria-hidden="true">·</span>
            <span>4:00 PM – 6:30 PM IST</span>
            <span aria-hidden="true">·</span>
            <span>PWD Colony, Laheriasarai</span>
          </div>
        </div>

        <div className="hidden lg:col-span-4 lg:block">
          <div className="overflow-hidden rounded-2xl border border-[#151422]/12 bg-[#151422] shadow-xl">
            <img
              src="/images/manifesto-dobok.jpg"
              alt="Macro texture of a white cotton Taekwondo dobok lapel and tied black belt"
              loading="lazy"
              className="aspect-[3/4] max-h-[56vh] w-full object-cover"
            />
          </div>
          <p className="font-mono-tech mt-3 text-[11px] uppercase tracking-[0.14em] text-[#151422]/60">
            Traditional cotton dobok · Focus before speed
          </p>
        </div>
      </div>
    </section>
  );
}
