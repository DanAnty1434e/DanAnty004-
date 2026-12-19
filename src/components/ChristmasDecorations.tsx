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
    return Array.from({ length: 26 }, (_, idx) => {
      const seed = (idx * 37 + 13) % 100;
      const left = `${(idx * 4 + (seed % 4)) % 98}%`;
      const sizePx = idx % 3 === 0 ? 15 : idx % 2 === 0 ? 11 : 7;
      const durationSec = 10 + (idx % 7) * 2.1;
      const delaySec = -((idx * 1.6) % 14);
      const driftPx = idx % 2 === 0 ? 28 + (idx % 18) : -(22 + (idx % 18));
      const opacity = idx % 3 === 0 ? 0.72 : 0.45;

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
 * Twinkling fairy light strand with golden wire along top edges of red banners.
 */
export function ChristmasLightGarland({ className = '' }: { className?: string }) {
  const bulbs = [
    '#fef08a',
    '#22c55e',
    '#ffffff',
    '#f59e0b',
    '#4ade80',
    '#fef08a',
    '#f87171',
    '#ffffff',
    '#facc15',
    '#22c55e',
    '#fef08a',
    '#ffffff',
    '#4ade80',
    '#f59e0b',
    '#fef08a',
    '#22c55e',
  ];

  return (
    <div
      aria-hidden="true"
      className={`relative w-full flex items-start justify-between px-3 sm:px-6 overflow-hidden pointer-events-none ${className}`}
    >
      <div className="absolute top-[2px] inset-x-0 h-[1.5px] bg-amber-300/60" />
      {bulbs.map((color, idx) => (
        <span
          key={idx}
          className="christmas-bulb relative z-10 flex flex-col items-center shrink-0"
          style={
            {
              '--bulb-duration': `${2.0 + (idx % 4) * 0.45}s`,
              '--bulb-delay': `${(idx * 0.2).toFixed(2)}s`,
            } as React.CSSProperties
          }
        >
          <span className="w-1.5 h-1 bg-[#052e16] rounded-b-[1px]" />
          <span
            className="w-2 h-2.5 rounded-full"
            style={{
              backgroundColor: color,
              boxShadow: `0 0 9px ${color}`,
            }}
          />
        </span>
      ))}
    </div>
  );
}

/**
 * Gently swaying hanging Christmas baubles for rich red banner corners.
 */
export function ChristmasHangingOrnaments({ className = '' }: { className?: string }) {
  const items = [
    { x: 'right-5', len: 'h-10', color: 'from-amber-200 via-amber-400 to-amber-600', size: 'w-6 h-6', delay: '0s', dur: '4.4s' },
    { x: 'right-14', len: 'h-16', color: 'from-emerald-400 via-emerald-600 to-[#052e16]', size: 'w-7 h-7', delay: '0.6s', dur: '5.1s' },
    { x: 'right-24', len: 'h-8', color: 'from-white via-sky-100 to-slate-200', size: 'w-5 h-5', delay: '1.2s', dur: '3.9s' },
  ];

  return (
    <div aria-hidden="true" className={`hidden sm:block pointer-events-none select-none ${className}`}>
      {items.map((item, i) => (
        <div
          key={i}
          className={`christmas-ornament absolute top-0 ${item.x} flex flex-col items-center`}
          style={{ '--sway-delay': item.delay, '--sway-duration': item.dur } as React.CSSProperties}
        >
          <div className={`w-[1.5px] ${item.len} bg-amber-300/75`} />
          <div className="w-2.5 h-1.5 rounded-t-sm bg-amber-300 border border-amber-500/60" />
          <div className={`${item.size} rounded-full bg-gradient-to-br ${item.color} shadow-lg border border-amber-200/70 relative`}>
            <div className="w-2 h-2 rounded-full bg-white/60 absolute top-1 left-1" />
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Crisp inline SVG pine branch & holly berry corner accent.
 */
export function ChristmasCornerHolly({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path d="M4 6 C18 28 36 32 58 24 C42 40 24 44 8 34 Z" fill="#15803d" stroke="#052e16" strokeWidth="1.5" />
      <path d="M8 4 C28 10 40 22 48 44 C30 34 16 24 6 12 Z" fill="#16a34a" stroke="#052e16" strokeWidth="1.5" opacity="0.92" />
      <circle cx="18" cy="20" r="4.5" fill="#fef08a" stroke="#b45309" strokeWidth="1" />
      <circle cx="26" cy="24" r="4" fill="#ef4444" stroke="#fef08a" strokeWidth="1" />
      <circle cx="16" cy="28" r="3.5" fill="#dc2626" stroke="#fef08a" strokeWidth="1" />
    </svg>
  );
}

/**
 * Minimal crisp inline SVG Christmas tree & holly emblem.
 */
export function ChristmasHollyIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M12 2L6 10h3l-4 7h14l-4-7h3L12 2z" fill="#16a34a" stroke="#052e16" strokeWidth="1.2" strokeLinejoin="round" />
      <rect x="10.5" y="17" width="3" height="4" rx="0.8" fill="#78350f" />
      <circle cx="12" cy="2.6" r="1.6" fill="#fef08a" />
      <circle cx="9.8" cy="11.5" r="1.2" fill="#ef4444" />
      <circle cx="14.2" cy="13.5" r="1.2" fill="#fef08a" />
      <circle cx="12" cy="14.8" r="1.1" fill="#ef4444" />
    </svg>
  );
}
