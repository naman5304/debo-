import React from 'react';
import { ChevronDown } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { AlpanaDivider } from './BengaliOrnaments';

/**
 * First Invitation Page (Exact Visual Reference: Image 2, Bengali Red & Gold Theme)
 *
 * Layout:
 * - Upper corners & top: Draped red velvet curtains + 3 glowing golden chandeliers
 * - Upper-center crimson night sky: Exact invitation wording with prominent
 *   decorative typography for DEBASHRITA & PRITHVIRAJ
 * - Lower courtyard: Lush red-and-gold floral Chadnatola mandap + animated
 *   Bengali Bride & Groom cutout positioned attractively without covering text.
 */
export function FirstInvitationPage({ isOpened, scrollProgress, onScrollCue }) {
  const { couple, dateTime } = weddingConfig;

  return (
    <section className="hero-section" aria-label="Wedding Invitation">
      {/* Background artwork matching Image 2 (Chandeliers, Red Curtains, Mandap) */}
      <img
        src="/assets/hero-mandap-bengali.jpg"
        alt="Bengali wedding courtyard with golden chandeliers, red velvet curtains, and floral mandap"
        className="hero-art-backdrop"
        style={{
          transform: `translateY(${Math.min(36, scrollProgress * 90)}px) scale(${1 + Math.min(0.05, scrollProgress * 0.1)})`,
        }}
        draggable={false}
      />

      {/* Warm golden candlelight & velvet depth overlays for crisp text contrast */}
      <div className="hero-sunbeam-overlay" aria-hidden="true" />
      <div className="hero-text-scrim" aria-hidden="true" />

      {/* Upper-Center Invitation Wording (Exact Text Preserved) */}
      <div className={`hero-content ${isOpened ? 'hero-entered' : ''}`}>
        <div className="hero-eyebrow">{couple.inviteHeading}</div>

        <div className="hero-date-pill">{dateTime.formattedFull}</div>

        <div className="hero-auspicious-mantra">{couple.auspiciousMantra}</div>

        <p className="hero-invite-intro">{couple.inviteIntro}</p>

        <h1 className="hero-couple-block">
          <span className="hero-bride-name gold-shimmer-text">
            {couple.brideFirst}
          </span>
          <span className="hero-with-word">{couple.connector}</span>
          <span className="hero-groom-name gold-shimmer-text">
            {couple.groomFirst}
          </span>
        </h1>

        <p className="hero-groom-parentage">{couple.groomParentage}</p>

        <AlpanaDivider light />
      </div>

      {/* Lower Courtyard: Animated Bengali Bride & Groom in front of the Floral Mandap */}
      <div className={`hero-couple-stage ${isOpened ? 'couple-entered' : ''}`}>
        <div className="hero-couple-glow" aria-hidden="true" />
        <img
          src="/assets/bengali-couple.png"
          alt="Debashrita and Prithviraj in traditional Bengali wedding attire"
          className="hero-couple-cutout"
          draggable={false}
        />
      </div>

      {/* Scroll-Down Cue */}
      <button
        type="button"
        onClick={onScrollCue}
        className="hero-scroll-cue"
        aria-label="Scroll down to countdown, itinerary, and venue"
      >
        <span>Scroll for Schedule &amp; Venue</span>
        <ChevronDown size={15} />
      </button>
    </section>
  );
}
