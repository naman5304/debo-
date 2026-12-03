import { weddingConfig } from '../config/weddingConfig';

/**
 * Persistent Background Music Manager for "Kaafi Hai Na" – Musafir Cafe.
 *
 * Behavior:
 * 1. Tries to play the configured MP3 file (`weddingConfig.music.src`).
 * 2. Starts from `startTimeSeconds` (configurable for the main musical portion)
 *    once the visitor interacts with the opening invitation cover.
 * 3. Continues playing across all sections/pages without restarting.
 * 4. If the user has not yet added the MP3 to `public/audio/kaafi-hai-na.mp3`,
 *    gracefully falls back to a warm Web Audio instrumental melody so there are
 *    zero broken audio errors during preview.
 */
class WeddingMusicManager {
  constructor() {
    this.audio = null;
    this.isPlaying = false;
    this.usingFallback = false;
    this.hasInitialized = false;
    this.hasSeekedInitial = false;
    this.listeners = new Set();

    // Web Audio fallback state (used only if MP3 file is not yet provided)
    this.ctx = null;
    this.masterGain = null;
    this.delayNode = null;
    this.timerId = null;
    this.step = 0;

    // Gentle Raag Yaman / romantic acoustic progression for fallback preview
    this.chords = [
      [261.63, 329.63, 392.0, 493.88],
      [220.0, 261.63, 329.63, 392.0],
      [174.61, 220.0, 261.63, 349.23],
      [196.0, 246.94, 293.66, 392.0],
    ];
    this.pattern = [0, 1, 2, 3, 2, 1, 3, 2];
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  notify() {
    const snapshot = {
      isPlaying: this.isPlaying,
      usingFallback: this.usingFallback,
      title: weddingConfig.music.title,
      artist: weddingConfig.music.artist,
    };
    this.listeners.forEach((fn) => fn(snapshot));
  }

  getSegmentBounds(duration) {
    const startAt = Math.max(0, weddingConfig.music.startTimeSeconds || 0);
    const clipLen = weddingConfig.music.durationSeconds || 0;
    const rawEnd = clipLen > 0 ? startAt + clipLen : 0;
    const endAt =
      Number.isFinite(duration) && duration > 0 && rawEnd > 0
        ? Math.min(rawEnd, duration - 0.05)
        : rawEnd;
    return { startAt, endAt };
  }

  initAudioElement() {
    if (this.hasInitialized) return;
    this.hasInitialized = true;

    const audio = new Audio(weddingConfig.music.src);
    // Keep native loop false when startTimeSeconds > 0 so `ended` loops back to startAt instead of 0:00
    audio.loop = weddingConfig.music.loop && !(weddingConfig.music.startTimeSeconds > 0);
    audio.volume = weddingConfig.music.volume;
    audio.preload = 'auto';

    audio.addEventListener('loadedmetadata', () => {
      const { startAt } = this.getSegmentBounds(audio.duration);
      if (!this.hasSeekedInitial && startAt > 0 && startAt < audio.duration) {
        audio.currentTime = startAt;
        this.hasSeekedInitial = true;
      }
    });

    audio.addEventListener('seeked', () => {
      audio.volume = weddingConfig.music.volume;
    });

    audio.addEventListener('timeupdate', () => {
      const { startAt, endAt } = this.getSegmentBounds(audio.duration);
      if (endAt > startAt && audio.currentTime >= endAt) {
        if (weddingConfig.music.loop) {
          audio.currentTime = startAt;
        } else {
          this.pause();
        }
      }
    });

    audio.addEventListener('ended', () => {
      if (weddingConfig.music.loop && this.isPlaying) {
        const { startAt } = this.getSegmentBounds(audio.duration);
        audio.currentTime = startAt;
        audio.play().catch(() => {});
      } else {
        this.isPlaying = false;
        this.notify();
      }
    });

    audio.addEventListener('error', () => {
      // Fallback only if audio asset fails to load
      this.usingFallback = true;
      this.notify();
      if (this.isPlaying) {
        this.startFallback();
      }
    });

    this.audio = audio;
  }

  initFallbackCtx() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.0001;

    this.delayNode = this.ctx.createDelay();
    this.delayNode.delayTime.value = 0.38;
    const feedback = this.ctx.createGain();
    feedback.gain.value = 0.28;

    this.delayNode.connect(feedback);
    feedback.connect(this.delayNode);
    this.masterGain.connect(this.ctx.destination);
    this.masterGain.connect(this.delayNode);
    this.delayNode.connect(this.ctx.destination);
  }

  playBellNote(freq, duration = 2.4, gainLevel = 0.065) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, now);
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1800, now);
    filter.frequency.exponentialRampToValueAtTime(520, now + duration);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(gainLevel, now + 0.045);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.value = 0.2;

    osc1.connect(filter);
    osc2.connect(overtoneGain);
    overtoneGain.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.06);
    osc2.stop(now + duration + 0.06);
  }

  playOpenChime() {
    this.initFallbackCtx();
    if (!this.ctx) return;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      setTimeout(() => this.playBellNote(freq, 2.0, 0.055), idx * 95);
    });
  }

  startFallback() {
    this.initFallbackCtx();
    if (!this.ctx) return;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (this.timerId) return;

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.001), now);
    this.masterGain.gain.linearRampToValueAtTime(0.72, now + 1.4);

    const tick = () => {
      if (!this.isPlaying || !this.usingFallback) return;
      const chordIdx = Math.floor(this.step / 8) % this.chords.length;
      const noteIdx = this.pattern[this.step % this.pattern.length];
      const freq = this.chords[chordIdx][noteIdx];

      if (this.step % 8 === 0) {
        this.playBellNote(this.chords[chordIdx][0] * 0.5, 4.0, 0.058);
      }
      this.playBellNote(freq, 2.6, 0.06);
      this.step += 1;
      this.timerId = setTimeout(tick, 470);
    };

    tick();
  }

  stopFallback() {
    if (this.timerId) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.5);
    }
  }

  async start() {
    this.initAudioElement();
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.notify();

    if (!this.usingFallback && this.audio) {
      try {
        const { startAt, endAt } = this.getSegmentBounds(this.audio.duration);
        if (this.audio.readyState >= 1) {
          if (
            !this.hasSeekedInitial ||
            this.audio.currentTime < startAt ||
            (endAt > startAt && this.audio.currentTime >= endAt)
          ) {
            this.audio.currentTime = startAt;
            this.hasSeekedInitial = true;
          }
          this.audio.volume = weddingConfig.music.volume;
        } else if (startAt > 0) {
          // Avoid 0:00 bleed while waiting for metadata seek
          this.audio.volume = 0;
        }
        await this.audio.play();
        return;
      } catch {
        // If audio fails to play, fallback smoothly
        this.usingFallback = true;
        this.notify();
      }
    }

    if (this.usingFallback) {
      this.startFallback();
    }
  }

  pause() {
    this.isPlaying = false;
    if (this.audio && !this.usingFallback) {
      this.audio.pause();
    }
    this.stopFallback();
    this.notify();
  }

  toggle() {
    if (this.isPlaying) {
      this.pause();
      return false;
    }
    this.start();
    return true;
  }
}

export const musicManager = new WeddingMusicManager();
