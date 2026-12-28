/**
 * Lightweight autoplay-safe audio engine.
 * - Uses a native <audio> element when a custom track URL is configured.
 * - Falls back to a soft, romantic Web Audio API music-box melody loop so the
 *   mute/unmute control works right away even before adding an MP3 file.
 */
class StoryAudioEngine {
  constructor() {
    this.audioEl = null;
    this.ctx = null;
    this.masterGain = null;
    this.loopTimer = null;
    this.stepIndex = 0;
    this.isPlaying = false;
    this.isMuted = false;
    this.usingCustomTrack = false;

    // Gentle dreamy music-box chord & melody notes (Hz)
    this.melodyNotes = [
      { freq: 523.25, harmony: 261.63 }, // C5 + C4
      { freq: 659.25 }, // E5
      { freq: 783.99 }, // G5
      { freq: 659.25 }, // E5
      { freq: 587.33, harmony: 220.0 }, // D5 + A3
      { freq: 659.25 }, // E5
      { freq: 523.25 }, // C5
      { freq: 440.0 }, // A4
      { freq: 440.0, harmony: 174.61 }, // A4 + F3
      { freq: 523.25 }, // C5
      { freq: 659.25 }, // E5
      { freq: 587.33 }, // D5
      { freq: 493.88, harmony: 196.0 }, // B4 + G3
      { freq: 587.33 }, // D5
      { freq: 523.25 }, // C5
      { freq: 392.0 }, // G4
    ];
  }

  configure(customTrackUrl) {
    if (customTrackUrl && customTrackUrl.trim().length > 0) {
      this.usingCustomTrack = true;
      if (!this.audioEl || this.audioEl.src !== customTrackUrl) {
        this.audioEl = new Audio(customTrackUrl);
        this.audioEl.loop = true;
        this.audioEl.volume = 0.45;
        this.audioEl.addEventListener('error', () => {
          this.usingCustomTrack = false;
          if (this.isPlaying && !this.isMuted) {
            this.startSynthLoop();
          }
        });
      }
    } else {
      this.usingCustomTrack = false;
    }
  }

  async startFromInteraction() {
    if (this.isPlaying) {
      return !this.isMuted;
    }
    this.isPlaying = true;
    this.isMuted = false;

    if (this.usingCustomTrack && this.audioEl) {
      try {
        this.audioEl.muted = false;
        await this.audioEl.play();
        return true;
      } catch {
        this.usingCustomTrack = false;
      }
    }

    this.startSynthLoop();
    return true;
  }

  async toggleMute() {
    if (!this.isPlaying) {
      await this.startFromInteraction();
      return true;
    }

    this.isMuted = !this.isMuted;

    if (this.usingCustomTrack && this.audioEl) {
      this.audioEl.muted = this.isMuted;
      if (!this.isMuted && this.audioEl.paused) {
        try {
          await this.audioEl.play();
        } catch {
          // ignore
        }
      }
    } else {
      if (this.isMuted) {
        this.stopSynthLoop();
      } else {
        this.startSynthLoop();
      }
    }

    return !this.isMuted;
  }

  getIsAudible() {
    return this.isPlaying && !this.isMuted;
  }

  ensureAudioContext() {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.08;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  playBellNote(freq, gainPeak, durationSec) {
    const ctx = this.ensureAudioContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const noteGain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.03);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + durationSec + 0.05);
  }

  startSynthLoop() {
    this.stopSynthLoop();
    this.ensureAudioContext();

    const triggerStep = () => {
      if (this.isMuted || !this.isPlaying) return;
      const note = this.melodyNotes[this.stepIndex % this.melodyNotes.length];
      this.playBellNote(note.freq, 0.7, 1.35);
      if (note.harmony) {
        this.playBellNote(note.harmony, 0.35, 2.2);
      }
      this.stepIndex += 1;
    };

    triggerStep();
    this.loopTimer = window.setInterval(triggerStep, 680);
  }

  stopSynthLoop() {
    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
  }

  destroy() {
    this.stopSynthLoop();
    if (this.audioEl) {
      this.audioEl.pause();
      this.audioEl = null;
    }
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
    this.isPlaying = false;
  }
}

export const storyAudio = new StoryAudioEngine();
