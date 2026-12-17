import React from 'react';

export default function Section({
  tone = 'midnight',
  id,
  className = '',
  noPadding = false,
  divider = null, // 'curve' | 'slant' | null
  glow = false,
  dotGrid = false,
  children,
}) {
  return (
    <section
      id={id}
      data-tone={tone}
      className={`relative overflow-hidden ${noPadding ? '' : 'py-16 md:py-24'} ${className}`}
      style={{
        background: 'var(--sec-bg)',
        color: 'var(--sec-text)',
      }}
    >
      {/* Optional faint dot-grid for light sections */}
      {dotGrid && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 tone-dot-grid opacity-70"
        />
      )}

      {/* Optional faint accent-tinted radial glow (6-8% opacity) for dark sections */}
      {glow && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-28 w-[480px] h-[480px] rounded-full blur-[120px] opacity-15"
          style={{
            background: 'radial-gradient(circle, rgba(34, 211, 238, 0.55) 0%, rgba(139, 92, 246, 0.35) 50%, transparent 75%)',
          }}
        />
      )}

      <div className="relative z-10">{children}</div>

      {/* Optional subtle 48-64px curved or slanted SVG edge at bottom */}
      {divider === 'curve' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-12 md:h-16 overflow-hidden leading-none z-20"
        >
          <svg
            viewBox="0 0 1440 64"
            preserveAspectRatio="none"
            className="w-full h-full block"
          >
            <path
              d="M0,64 C480,0 960,0 1440,64 L1440,64 L0,64 Z"
              fill="currentColor"
              style={{ color: 'var(--next-bg, transparent)' }}
            />
          </svg>
        </div>
      )}

      {divider === 'slant' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-12 md:h-14 overflow-hidden leading-none z-20"
        >
          <svg
            viewBox="0 0 1440 56"
            preserveAspectRatio="none"
            className="w-full h-full block"
          >
            <polygon
              points="0,56 1440,0 1440,56"
              fill="currentColor"
              style={{ color: 'var(--next-bg, transparent)' }}
            />
          </svg>
        </div>
      )}
    </section>
  );
}
