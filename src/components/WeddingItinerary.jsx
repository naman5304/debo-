import React, { useEffect, useRef, useState } from 'react';
import { weddingConfig } from '../config/weddingConfig';

/**
 * Small Traditional Bengali Decorative SVG Icons per Event
 */
function EventMotifIcon({ type }) {
  switch (type) {
    case 'haldi':
      // Ceremonial Haldi bowl & marigold petals
      return (
        <svg viewBox="0 0 28 28" width="22" height="22" fill="none" aria-hidden="true">
          <path d="M6 15C6 20 9.5 23 14 23C18.5 23 22 20 22 15H6Z" fill="#e5b342" stroke="#f7df99" strokeWidth="1.2" />
          <path d="M9 15C10 11.5 12 10 14 10C16 10 18 11.5 19 15" fill="#f5c63d" />
          <circle cx="14" cy="7.5" r="2" fill="#f48b29" />
          <circle cx="9.5" cy="9" r="1.2" fill="#f7df99" />
          <circle cx="18.5" cy="9" r="1.2" fill="#f7df99" />
        </svg>
      );
    case 'breakfast':
      // Morning brass cup & lotus steam
      return (
        <svg viewBox="0 0 28 28" width="22" height="22" fill="none" aria-hidden="true">
          <path d="M7 13H19V17.5C19 20.5 16.5 22.5 13 22.5C9.5 22.5 7 20.5 7 17.5V13Z" fill="#d89d42" stroke="#f7df99" strokeWidth="1.2" />
          <path d="M19 14.5H21.2C22.3 14.5 23 15.3 23 16.4C23 17.5 22.3 18.3 21.2 18.3H19" stroke="#f7df99" strokeWidth="1.2" />
          <path d="M10.5 9.5C10.5 8 11.5 7.5 11.5 6" stroke="#f7df99" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M14.5 9.5C14.5 8 15.5 7.5 15.5 6" stroke="#f7df99" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case 'lunch':
      // Traditional festive thali / banana-leaf platter
      return (
        <svg viewBox="0 0 28 28" width="22" height="22" fill="none" aria-hidden="true">
          <ellipse cx="14" cy="15" rx="10" ry="6.5" fill="#9c1a2c" stroke="#f7df99" strokeWidth="1.3" />
          <circle cx="14" cy="15.5" r="3" fill="#f5d284" />
          <circle cx="9" cy="13.5" r="1.5" fill="#e5b342" />
          <circle cx="19" cy="13.5" r="1.5" fill="#e5b342" />
          <circle cx="14" cy="10.8" r="1.2" fill="#f7df99" />
        </svg>
      );
    case 'biye':
      // Auspicious Bengali Mangal Kalash & Topor-Lotus
      return (
        <svg viewBox="0 0 28 28" width="22" height="22" fill="none" aria-hidden="true">
          <path d="M14 5C16.5 7.5 16.5 10 14 11.5C11.5 10 11.5 7.5 14 5Z" fill="#f9d87c" />
          <path d="M9.5 11.5L11 9.5M18.5 11.5L17 9.5" stroke="#f7df99" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M9 14C9 12.6 10.5 11.8 14 11.8C17.5 11.8 19 12.6 19 14C20.5 16 20.5 21 16.5 23H11.5C7.5 21 7.5 16 9 14Z" fill="#c81d38" stroke="#f7df99" strokeWidth="1.3" />
          <path d="M11 17.5H17" stroke="#f7df99" strokeWidth="1.1" />
        </svg>
      );
    case 'refreshments':
      // Bengali sweets & chai kulhad
      return (
        <svg viewBox="0 0 28 28" width="22" height="22" fill="none" aria-hidden="true">
          <circle cx="10.5" cy="17.5" r="3.5" fill="#f4d58d" stroke="#f7df99" strokeWidth="1.1" />
          <circle cx="17.5" cy="17.5" r="3.5" fill="#e8b85c" stroke="#f7df99" strokeWidth="1.1" />
          <circle cx="14" cy="12" r="3.5" fill="#f9e4ae" stroke="#f7df99" strokeWidth="1.1" />
          <path d="M6 22H22" stroke="#f7df99" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'dinner':
    default:
      // Glowing celebratory brass diya
      return (
        <svg viewBox="0 0 28 28" width="22" height="22" fill="none" aria-hidden="true">
          <path d="M14 5C15.8 7.6 16.5 9.6 14 11.5C11.5 9.6 12.2 7.6 14 5Z" fill="#ffe17d" />
          <path d="M5.5 15.5C7.5 20.5 10.5 22 14 22C17.5 22 20.5 20.5 22.5 15.5H5.5Z" fill="#d99f3f" stroke="#f7df99" strokeWidth="1.3" />
          <ellipse cx="14" cy="15.5" rx="8.5" ry="1.8" fill="#8b1123" stroke="#f7df99" strokeWidth="1" />
        </svg>
      );
  }
}

/**
 * Wedding Itinerary Timeline (Preserves Reference Scroll-Tracking Spine & Active Nodes)
 * Displays all 6 events clearly without overlapping.
 */
export function WeddingItinerary({ scrollerRef }) {
  const wrapperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [travelerPercent, setTravelerPercent] = useState(8);
  const events = weddingConfig.itinerary;

  useEffect(() => {
    const scroller = scrollerRef?.current;
    if (!scroller) return;

    const handleScroll = () => {
      if (!wrapperRef.current) return;
      const rect = wrapperRef.current.getBoundingClientRect();
      const viewCenter = window.innerHeight * 0.52;
      const ratio = (viewCenter - rect.top) / Math.max(1, rect.height);
      const clamped = Math.max(0.05, Math.min(0.95, ratio));
      setTravelerPercent(clamped * 100);

      const idx = Math.min(
        events.length - 1,
        Math.max(0, Math.floor(clamped * events.length))
      );
      setActiveIndex(idx);
    };

    handleScroll();
    scroller.addEventListener('scroll', handleScroll, { passive: true });
    return () => scroller.removeEventListener('scroll', handleScroll);
  }, [scrollerRef, events.length]);

  return (
    <div ref={wrapperRef} className="timeline-wrapper">
      <div className="timeline-spine" aria-hidden="true" />

      {/* Scroll-tracking Gold Lotus Medallion Traveler */}
      <div
        className="timeline-traveler"
        style={{
          top: `${travelerPercent}%`,
          transform: `translate(-50%, -50%) rotate(${travelerPercent * 1.8}deg)`,
        }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 64 64" width="36" height="36">
          <defs>
            <radialGradient id="lotusMedallionGrad" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#d92b47" />
              <stop offset="60%" stopColor="#8b1124" />
              <stop offset="100%" stopColor="#42050f" />
            </radialGradient>
          </defs>
          <circle
            cx="32"
            cy="32"
            r="24"
            fill="url(#lotusMedallionGrad)"
            stroke="#f0cf82"
            strokeWidth="1.6"
          />
          <circle
            cx="32"
            cy="32"
            r="19"
            fill="none"
            stroke="rgba(248, 223, 160, 0.45)"
            strokeWidth="1"
            strokeDasharray="2 2.5"
          />
          {/* Inner Lotus */}
          <path
            d="M32 18C35.5 23 36.5 28.5 32 34C27.5 28.5 28.5 23 32 18Z"
            fill="#f7dc94"
          />
          <path
            d="M32 34C25.5 32 22 27.5 23.5 22C27.5 24 29.8 28.5 32 34Z"
            fill="#eab95a"
            fillOpacity="0.85"
          />
          <path
            d="M32 34C38.5 32 42 27.5 40.5 22C36.5 24 34.2 28.5 32 34Z"
            fill="#eab95a"
            fillOpacity="0.85"
          />
          <circle cx="32" cy="39" r="2.2" fill="#f7dc94" />
        </svg>
      </div>

      {/* 6 Itinerary Events */}
      <div className="itinerary-cards-list">
        {events.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              className={`timeline-row ${isActive ? 'is-active' : ''}`}
              onClick={() => {
                setActiveIndex(idx);
                setTravelerPercent(((idx + 0.5) / events.length) * 100);
              }}
            >
              <div className="timeline-time-col">
                <span className="timeline-time">{item.time}</span>
              </div>

              <div className="timeline-dot-col" aria-hidden="true">
                <div className="timeline-dot" />
              </div>

              <div className="timeline-event-col">
                <div className="timeline-event-card">
                  <div className="timeline-event-head">
                    <span className="timeline-icon-badge">
                      <EventMotifIcon type={item.icon} />
                    </span>
                    <span className="timeline-event-title">{item.event}</span>
                  </div>
                  <div className="timeline-event-sub">{item.subtitle}</div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
