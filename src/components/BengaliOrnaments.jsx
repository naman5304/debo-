import React from 'react';

/**
 * Traditional Bengali Lotus & Alpana Horizontal Ornament
 */
export function AlpanaDivider({ light = false }) {
  const strokeColor = light ? 'rgba(246, 219, 152, 0.78)' : 'rgba(212, 162, 78, 0.85)';
  const accentColor = light ? '#f8dfa0' : '#d4a24e';

  return (
    <div className="section-ornament" aria-hidden="true">
      <span className="ornament-line" />
      <svg width="46" height="22" viewBox="0 0 46 22" fill="none">
        {/* Central Lotus */}
        <path
          d="M23 3C25.5 7 26.5 11.5 23 16C19.5 11.5 20.5 7 23 3Z"
          fill={accentColor}
          fillOpacity="0.88"
        />
        <path
          d="M23 16C18 14.5 15 11 16 6.5C19 8.2 21 11.5 23 16Z"
          stroke={strokeColor}
          strokeWidth="1.15"
          fill={accentColor}
          fillOpacity="0.35"
        />
        <path
          d="M23 16C28 14.5 31 11 30 6.5C27 8.2 25 11.5 23 16Z"
          stroke={strokeColor}
          strokeWidth="1.15"
          fill={accentColor}
          fillOpacity="0.35"
        />
        <path
          d="M14 15.5C10.5 14 8.5 11.5 9.5 9C12 10 13.5 12.2 14.5 15.5"
          stroke={strokeColor}
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M32 15.5C35.5 14 37.5 11.5 36.5 9C34 10 32.5 12.2 31.5 15.5"
          stroke={strokeColor}
          strokeWidth="1"
          strokeLinecap="round"
        />
        {/* Alpana dots */}
        <circle cx="4" cy="11" r="1.5" fill={accentColor} />
        <circle cx="42" cy="11" r="1.5" fill={accentColor} />
        <circle cx="23" cy="19" r="1.4" fill={accentColor} />
      </svg>
      <span className="ornament-line" />
    </div>
  );
}

/**
 * Subtle Golden Mandala Watermark Behind Sections
 */
export function MandalaBackdrop({ className = '', size = 280, opacity = 0.08 }) {
  return (
    <svg
      className={`mandala-spin ${className}`}
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      style={{ opacity, pointerEvents: 'none' }}
    >
      <circle cx="100" cy="100" r="92" stroke="#f2cf84" strokeWidth="0.9" strokeDasharray="4 4" />
      <circle cx="100" cy="100" r="78" stroke="#f2cf84" strokeWidth="0.8" />
      <circle cx="100" cy="100" r="56" stroke="#f2cf84" strokeWidth="0.8" strokeDasharray="2 3" />
      <circle cx="100" cy="100" r="32" stroke="#f2cf84" strokeWidth="0.9" />
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const x1 = 100 + Math.cos(angle) * 32;
        const y1 = 100 + Math.sin(angle) * 32;
        const x2 = 100 + Math.cos(angle) * 78;
        const y2 = 100 + Math.sin(angle) * 78;
        return (
          <g key={i}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#f2cf84" strokeWidth="0.6" />
            <ellipse
              cx={100 + Math.cos(angle) * 66}
              cy={100 + Math.sin(angle) * 66}
              rx="10"
              ry="4.2"
              transform={`rotate(${i * 30} ${100 + Math.cos(angle) * 66} ${100 + Math.sin(angle) * 66})`}
              stroke="#f2cf84"
              strokeWidth="0.8"
            />
          </g>
        );
      })}
      {Array.from({ length: 8 }).map((_, i) => {
        const deg = i * 45;
        return (
          <path
            key={i}
            d="M100 68 C106 78 106 88 100 94 C94 88 94 78 100 68Z"
            stroke="#f2cf84"
            strokeWidth="0.8"
            transform={`rotate(${deg} 100 100)`}
          />
        );
      })}
    </svg>
  );
}

/**
 * Corner Alpana Filigree for Frames & Cards
 */
export function AlpanaCorner({ position = 'top-left' }) {
  const transforms = {
    'top-left': 'rotate(0deg)',
    'top-right': 'scaleX(-1)',
    'bottom-left': 'scaleY(-1)',
    'bottom-right': 'scale(-1, -1)',
  };

  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 56 56"
      fill="none"
      aria-hidden="true"
      className={`alpana-corner alpana-${position}`}
      style={{ transform: transforms[position] }}
    >
      <path
        d="M4 46V16C4 9.373 9.373 4 16 4H46"
        stroke="#e8c373"
        strokeWidth="1.4"
        strokeOpacity="0.72"
      />
      <path
        d="M10 38V18C10 13.582 13.582 10 18 10H38"
        stroke="#e8c373"
        strokeWidth="0.9"
        strokeOpacity="0.5"
      />
      <path
        d="M10 10C15 10 18 13 18 18C13 18 10 15 10 10Z"
        fill="#e8c373"
        fillOpacity="0.5"
      />
      <circle cx="10" cy="42" r="1.8" fill="#f3d68b" fillOpacity="0.75" />
      <circle cx="42" cy="10" r="1.8" fill="#f3d68b" fillOpacity="0.75" />
      <circle cx="24" cy="10" r="1.2" fill="#f3d68b" fillOpacity="0.6" />
      <circle cx="10" cy="24" r="1.2" fill="#f3d68b" fillOpacity="0.6" />
    </svg>
  );
}

/**
 * Ornamental Scalloped Golden Date Plaque (Matches Image 1 Cover Centerpiece)
 */
export function GoldenDatePlaque({ month, day, weekday, year, subline }) {
  return (
    <div className="cover-plaque-wrap">
      <svg
        viewBox="0 0 320 175"
        className="cover-plaque-svg"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="plaqueGoldGrad" cx="50%" cy="42%" r="60%">
            <stop offset="0%" stopColor="#fff2cf" />
            <stop offset="48%" stopColor="#ebc77d" />
            <stop offset="85%" stopColor="#ca9746" />
            <stop offset="100%" stopColor="#9e6d27" />
          </radialGradient>
          <linearGradient id="plaqueRimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fff4d6" />
            <stop offset="50%" stopColor="#d49e46" />
            <stop offset="100%" stopColor="#7a4c14" />
          </linearGradient>
        </defs>
        {/* Outer scalloped Mughal-Bengali cartouche silhouette matching Image 1 */}
        <path
          d="M160 8
             C176 24, 198 30, 224 30
             C248 30, 266 44, 272 58
             C292 64, 304 74, 304 88
             C304 102, 292 112, 272 118
             C266 132, 248 146, 224 146
             C198 146, 176 152, 160 168
             C144 152, 122 146, 96 146
             C72 146, 54 132, 48 118
             C28 112, 16 102, 16 88
             C16 74, 28 64, 48 58
             C54 44, 72 30, 96 30
             C122 30, 144 24, 160 8 Z"
          fill="url(#plaqueGoldGrad)"
          stroke="url(#plaqueRimGrad)"
          strokeWidth="3"
        />
        {/* Inner dotted filigree outline */}
        <path
          d="M160 17
             C174 31, 196 37, 221 37
             C242 37, 258 49, 263 62
             C282 68, 294 77, 294 88
             C294 99, 282 108, 263 114
             C258 127, 242 139, 221 139
             C196 139, 174 145, 160 159
             C146 145, 124 139, 99 139
             C78 139, 62 127, 57 114
             C38 108, 26 99, 26 88
             C26 77, 38 68, 57 62
             C62 49, 78 37, 99 37
             C124 37, 146 31, 160 17 Z"
          fill="none"
          stroke="#6b1d14"
          strokeWidth="1.2"
          strokeDasharray="2.5 3"
          strokeOpacity="0.65"
        />
      </svg>

      <div className="cover-plaque-content">
        <div className="plaque-date-row">
          <span className="plaque-side-label">{month}</span>
          <span className="plaque-hairline" />
          <div className="plaque-center-day">
            <span className="plaque-day-num">{day}</span>
            <span className="plaque-weekday">{weekday}</span>
          </div>
          <span className="plaque-hairline" />
          <span className="plaque-side-label">{year}</span>
        </div>
        <div className="plaque-city">{subline}</div>
      </div>
    </div>
  );
}

/**
 * Smooth Scalloped Gold-Trimmed Band Divider Between Sections
 */
export function SectionWaveDivider({ fromColor = '#4a0914', toColor = '#37060f', flip = false }) {
  return (
    <div
      className="deckle-divider"
      style={{
        background: fromColor,
        transform: flip ? 'scaleY(-1)' : undefined,
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 400 28" preserveAspectRatio="none">
        <path
          d="M0,12 Q50,2 100,13 T200,13 T300,13 T400,12 L400,28 L0,28 Z"
          fill={toColor}
        />
        <path
          d="M0,12 Q50,2 100,13 T200,13 T300,13 T400,12"
          fill="none"
          stroke="rgba(232, 195, 115, 0.52)"
          strokeWidth="1.1"
        />
      </svg>
    </div>
  );
}
