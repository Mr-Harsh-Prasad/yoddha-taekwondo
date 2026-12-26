'use client';

/**
 * Pure-CSS winter snowfall overlay (zero Canvas/WebGL, zero blur).
 * GPU transform/opacity only, pointer-events: none, respects prefers-reduced-motion.
 */
const FLAKES = Array.from({ length: 28 }, (_, i) => {
  const left = ((i * 37) % 100) + ((i % 3) * 0.6);
  const size = 2.5 + (i % 4) * 1.4;
  const duration = 9 + (i % 6) * 2.4;
  const delay = -((i * 1.7) % 12);
  const opacity = 0.45 + (i % 4) * 0.14;
  const drift = i % 2 === 0 ? 18 : -18;
  return { id: i, left, size, duration, delay, opacity, drift };
});

export function Snowfall() {
  return (
    <div
      aria-hidden="true"
      className="snowfall-layer pointer-events-none absolute inset-0 z-[5] overflow-hidden"
    >
      {FLAKES.map((flake) => (
        <span
          key={flake.id}
          className="snowflake"
          style={
            {
              left: `${flake.left.toFixed(1)}%`,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              opacity: flake.opacity,
              animationDuration: `${flake.duration}s`,
              animationDelay: `${flake.delay}s`,
              '--snow-drift': `${flake.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
