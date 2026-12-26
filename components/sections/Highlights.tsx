import { SITE_CONFIG } from '@/config/site';

/**
 * Highlights — Slide 02 of the Depth-Zoom Tunnel.
 * 2×2 compact grid on mobile portrait, 4 columns on desktop.
 */
export function Highlights() {
  return (
    <section
      aria-labelledby="highlights-heading"
      className="relative flex h-full w-full flex-col justify-center bg-[#151422] px-5 pt-20 pb-20 sm:px-8 lg:px-14"
    >
      <div
        aria-hidden="true"
        data-depth-layer="back"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(169,155,234,0.12)_0%,transparent_65%)]"
      />

      <div data-depth-layer="front" className="relative z-10 mx-auto w-full max-w-[1440px]">
        <div className="mb-6 text-center sm:mb-10">
          <p className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#A99BEA] sm:text-xs">
            Laheriasarai · Darbhanga
          </p>
          <h2
            id="highlights-heading"
            className="font-display mt-2 text-3xl font-bold uppercase leading-[0.94] tracking-[-0.02em] text-[#FBF9F2] sm:text-5xl lg:text-6xl"
          >
            Built for Real Growth
          </h2>
          <p className="mx-auto mt-2.5 max-w-lg text-xs leading-relaxed text-[#BDB9D2] sm:mt-3 sm:text-base">
            Consistent evening discipline, clear belt progression, and safe coaching
            at Polo Field Indoor Hall.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {SITE_CONFIG.highlights.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-[#FBF9F2]/12 bg-[#1D1B2E]/88 p-4 sm:p-7"
            >
              <p className="font-display text-3xl font-bold uppercase leading-none text-[#FBF9F2] tabular-nums sm:text-5xl">
                {item.value}
              </p>
              <p className="font-mono-tech mt-2 text-[10px] uppercase tracking-[0.16em] text-[#A99BEA] sm:mt-3 sm:text-xs">
                {item.label}
              </p>
              <p className="mt-1.5 text-[11px] leading-snug text-[#BDB9D2] sm:mt-2 sm:text-sm sm:leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
