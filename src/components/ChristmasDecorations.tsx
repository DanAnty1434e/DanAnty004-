import React, { useMemo } from 'react';

interface ChristmasSnowfallProps {
  enabled: boolean;
}

interface SnowflakeSpec {
  id: number;
  left: string;
  size: string;
  duration: string;
  delay: string;
  drift: string;
  opacity: number;
  glyph: string;
}

/**
 * Lightweight, non-interactive snowfall overlay (compositor-only transforms).
 * Automatically hidden when prefers-reduced-motion is enabled.
 */
export function ChristmasSnowfall({ enabled }: ChristmasSnowfallProps) {
  const flakes = useMemo<SnowflakeSpec[]>(() => {
    const glyphs = ['❄', '❅', '•', '·', '❆'];
    return Array.from({ length: 24 }, (_, idx) => {
      const seed = (idx * 37 + 13) % 100;
      const left = `${(idx * 4.2 + (seed % 5)) % 98}%`;
      const sizePx = idx % 3 === 0 ? 14 : idx % 2 === 0 ? 10 : 7;
      const durationSec = 10 + (idx % 7) * 2.2;
      const delaySec = -((idx * 1.7) % 14);
      const driftPx = idx % 2 === 0 ? 28 + (idx % 18) : -(22 + (idx % 18));
      const opacity = idx % 3 === 0 ? 0.65 : 0.42;

      return {
        id: idx,
        left,
        size: `${sizePx}px`,
        duration: `${durationSec.toFixed(1)}s`,
        delay: `${delaySec.toFixed(1)}s`,
        drift: `${driftPx}px`,
        opacity,
        glyph: glyphs[idx % glyphs.length],
      };
    });
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="fixed inset-0 overflow-hidden pointer-events-none z-30">
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className="christmas-snowflake"
          style={
            {
              left: flake.left,
              fontSize: flake.size,
              '--snow-duration': flake.duration,
              '--snow-delay': flake.delay,
              '--snow-drift': flake.drift,
              '--snow-opacity': flake.opacity,
            } as React.CSSProperties
          }
        >
          {flake.glyph}
        </span>
      ))}
    </div>
  );
}

/**
 * Refined festive light-strand border strip rendered along hero edges or header dividers.
 */
export function ChristmasLightGarland({ className = '' }: { className?: string }) {
  const bulbs = [
    '#facc15',
    '#ef4444',
    '#22c55e',
    '#f59e0b',
    '#f87171',
    '#fde047',
    '#34d399',
    '#dc2626',
    '#facc15',
    '#22c55e',
    '#ef4444',
    '#fde047',
    '#34d399',
    '#f59e0b',
    '#ef4444',
    '#facc15',
  ];

  return (
    <div
      aria-hidden="true"
      className={`w-full flex items-center justify-between px-3 sm:px-6 overflow-hidden pointer-events-none ${className}`}
    >
      {bulbs.map((color, idx) => (
        <span
          key={idx}
          className="christmas-bulb flex flex-col items-center shrink-0"
          style={
            {
              '--bulb-duration': `${2.1 + (idx % 4) * 0.45}s`,
              '--bulb-delay': `${(idx * 0.22).toFixed(2)}s`,
            } as React.CSSProperties
          }
        >
          <span className="w-1 h-1 bg-green-950/90 rounded-b-[1px]" />
          <span
            className="w-2 h-2.5 rounded-full"
            style={{
              backgroundColor: color,
              boxShadow: `0 0 8px ${color}`,
            }}
          />
        </span>
      ))}
    </div>
  );
}

/**
 * Minimal crisp inline SVG Christmas pine & holly emblem.
 */
export function ChristmasHollyIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M12 2L6 10h3l-4 7h14l-4-7h3L12 2z" fill="#15803d" stroke="#14532d" strokeWidth="1.2" strokeLinejoin="round" />
      <rect x="10.5" y="17" width="3" height="4" rx="0.8" fill="#78350f" />
      <circle cx="12" cy="2.6" r="1.5" fill="#facc15" />
      <circle cx="9.8" cy="11.5" r="1.1" fill="#ef4444" />
      <circle cx="14.2" cy="13.5" r="1.1" fill="#facc15" />
      <circle cx="12" cy="14.8" r="1" fill="#ef4444" />
    </svg>
  );
}
