import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Maximize2, Minimize2, Music, Pause, Play, RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import { weddingConfig } from './config/weddingConfig';
import { musicManager } from './audio/musicManager';
import { OpeningCover } from './components/OpeningCover';
import { FirstInvitationPage } from './components/FirstInvitationPage';
import { AmbientParticles } from './components/AmbientParticles';
import { CountdownTimer } from './components/CountdownTimer';
import { WeddingItinerary } from './components/WeddingItinerary';
import { WeddingLocation } from './components/WeddingLocation';
import {
  AlpanaDivider,
  MandalaBackdrop,
  SectionWaveDivider,
} from './components/BengaliOrnaments';

/**
 * Subtle Presentation Controls (Preserved from Reference Demo)
 * Allows replaying the 3D cover opening or toggling Phone / Full View on desktop.
 */
function PresentationHud({ onReplayCover, frameMode, onToggleFrame }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="demo-hud">
      <button
        type="button"
        className="demo-pill-btn"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Toggle view options"
      >
        {open ? <X size={12} /> : <SlidersHorizontal size={12} />}
        <span>View</span>
      </button>

      {open && (
        <div className="demo-drawer">
          <div className="demo-drawer-label">Invitation Controls</div>
          <button
            type="button"
            onClick={() => {
              onReplayCover();
              setOpen(false);
            }}
            className="demo-drawer-btn"
          >
            <RotateCcw size={13} />
            <span>Replay Cover Opening</span>
          </button>
          <button
            type="button"
            onClick={onToggleFrame}
            className="demo-drawer-btn"
          >
            {frameMode === 'phone' ? <Maximize2 size={13} /> : <Minimize2 size={13} />}
            <span>{frameMode === 'phone' ? 'Expand Desktop View' : 'Phone Frame View'}</span>
          </button>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [frameMode, setFrameMode] = useState('phone');
  const [isOpened, setIsOpened] = useState(false);
  const [coverKey, setCoverKey] = useState(0);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const scrollerRef = useRef(null);
  const detailsRef = useRef(null);

  useEffect(() => {
    musicManager.initAudioElement();
    const unsub = musicManager.subscribe((state) => {
      setIsPlayingMusic(state.isPlaying);
    });
    return unsub;
  }, []);

  // Scroll-reveal observer for sections inside the invitation scroller
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const blocks = scroller.querySelectorAll('.reveal-block');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { root: scroller, threshold: 0.08 }
    );

    blocks.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isOpened]);

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = Math.max(1, el.scrollHeight - el.clientHeight);
    setScrollProgress(el.scrollTop / maxScroll);
  };

  // Start wedding song synchronously inside the user gesture for mobile autoplay compatibility
  const handleOpenStart = useCallback(() => {
    musicManager.start();
  }, []);

  const handleOpenComplete = useCallback(() => {
    setIsOpened(true);
  }, []);

  const handleReplayCover = () => {
    if (scrollerRef.current) {
      scrollerRef.current.scrollTo({ top: 0 });
    }
    setIsOpened(false);
    setCoverKey((k) => k + 1);
  };

  const handleToggleMusic = () => {
    musicManager.toggle();
  };

  const scrollToDetails = () => {
    detailsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="studio-backdrop">
      <div className={`invite-shell ${frameMode === 'phone' ? 'phone-frame' : 'full-frame'}`}>
        <PresentationHud
          onReplayCover={handleReplayCover}
          frameMode={frameMode}
          onToggleFrame={() => setFrameMode((m) => (m === 'phone' ? 'full' : 'phone'))}
        />

        {/* Opening Page (Image 1 Layout, 3D Animated Clickable Cover) */}
        {!isOpened && (
          <OpeningCover
            key={coverKey}
            onOpenStart={handleOpenStart}
            onOpenComplete={handleOpenComplete}
          />
        )}

        {/* Ambient Floating Petals & Golden Sparkles across all invitation pages */}
        {isOpened && <AmbientParticles scrollProgress={scrollProgress} />}

        {/* Main Invitation Scroll Container */}
        <div ref={scrollerRef} className="invite-scroller" onScroll={handleScroll}>
          {/* Page 1: First Invitation Page (Image 2 Layout + Exact Text + Bengali Couple) */}
          <FirstInvitationPage
            isOpened={isOpened}
            scrollProgress={scrollProgress}
            onScrollCue={scrollToDetails}
          />

          <SectionWaveDivider fromColor="#2e040c" toColor="#4a0814" />

          {/* Section 2: Wedding Countdown Timer */}
          <section ref={detailsRef} className="invite-section band-deep" aria-label="Wedding Countdown">
            <div className="mandala-bg-center">
              <MandalaBackdrop size={310} opacity={0.09} />
            </div>

            <div className="reveal-block section-inner">
              <div className="section-script-title">{weddingConfig.dateTime.countdownHeading}</div>
              <AlpanaDivider light />
              <p className="section-lead-note">
                Every heartbeat brings us closer to celebrating our auspicious{' '}
                <em>Subho Drishti</em> &amp; <em>Saat Paak</em> with you.
              </p>
              <CountdownTimer />
            </div>
          </section>

          <SectionWaveDivider fromColor="#4a0814" toColor="#38050e" flip />

          {/* Section 3: Wedding Itinerary (All 6 Events) */}
          <section className="invite-section band-royal" aria-label="Wedding Itinerary">
            <div className="reveal-block section-inner">
              <div className="section-kicker">SHUBHO BIBAHO SCHEDULE</div>
              <h2 className="section-script-title">Wedding Itinerary</h2>
              <AlpanaDivider light />
              <WeddingItinerary scrollerRef={scrollerRef} />
            </div>
          </section>

          <SectionWaveDivider fromColor="#38050e" toColor="#4a0814" />

          {/* Section 4: Wedding Location */}
          <section className="invite-section band-deep" aria-label="Wedding Location">
            <div className="reveal-block section-inner">
              <div className="section-kicker">CELEBRATION VENUE</div>
              <h2 className="section-script-title">Wedding Location</h2>
              <AlpanaDivider light />
              <WeddingLocation />
            </div>
          </section>

          <SectionWaveDivider fromColor="#4a0814" toColor="#2d040b" flip />

          {/* Section 5: Warm Bengali Blessing & Closing Footer (No RSVP / No Dress Code) */}
          <footer className="invite-section band-footer" aria-label="Blessings and Closing">
            <div className="mandala-bg-center">
              <MandalaBackdrop size={260} opacity={0.08} />
            </div>

            <div className="reveal-block section-inner">
              <div className="footer-shubho-swastik" aria-hidden="true">
                ✦ শুভ বিবাহ ✦
              </div>
              <h2 className="section-script-title" style={{ fontSize: 34 }}>
                Presence Is Your Blessing
              </h2>
              <AlpanaDivider light />
              <p className="footer-blessing-text">
                {weddingConfig.couple.closingMessage}
                <br />
                Your love, warmth, and blessings mean the world to our families as{' '}
                {weddingConfig.couple.brideDisplay} &amp; {weddingConfig.couple.groomDisplay} begin
                their forever together.
              </p>
              <div className="footer-couple-sign gold-shimmer-text">
                {weddingConfig.couple.brideDisplay} &amp; {weddingConfig.couple.groomDisplay}
              </div>
              <p className="footer-families">
                {weddingConfig.couple.footerFamilies}
              </p>
              <div className="footer-credit">
                <span>{weddingConfig.credit.prefix} </span>
                <a
                  href={weddingConfig.credit.url}
                  target="_blank"
                  rel="noreferrer"
                  className="footer-credit-link"
                >
                  {weddingConfig.credit.handle}
                </a>
              </div>
            </div>
          </footer>
        </div>

        {/* Persistent Floating Music Toggle ("Kaafi Hai Na" – Musafir Cafe) */}
        {isOpened && (
          <div className="floating-music-dock">
            <button
              type="button"
              onClick={handleToggleMusic}
              className="floating-audio-pill"
              aria-label={
                isPlayingMusic
                  ? `Pause ${weddingConfig.music.title}`
                  : `Play ${weddingConfig.music.title}`
              }
              title={`${weddingConfig.music.title} — ${weddingConfig.music.artist}`}
            >
              <span className="music-icon-circle">
                {isPlayingMusic ? <Pause size={13} /> : <Play size={13} />}
              </span>
              <span className="music-track-meta">
                <span className="music-track-title">
                  <Music size={10} style={{ marginRight: 4, verticalAlign: 'middle' }} />
                  {weddingConfig.music.title}
                </span>
                <span className="music-track-artist">{weddingConfig.music.artist}</span>
              </span>
              <span className={`audio-bars ${isPlayingMusic ? '' : 'paused'}`} aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
