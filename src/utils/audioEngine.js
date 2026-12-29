/**
 * Lightweight autoplay-safe audio engine.
 * - Uses a native <audio> element when a custom track URL is configured.
 * - Falls back to a lush, warm Bollywood romantic acoustic-piano & string-pad
 *   instrumental synthesized with Web Audio API.
 */
class StoryAudioEngine {
  constructor() {
    this.audioEl = null;
    this.ctx = null;
    this.masterGain = null;
    this.filterNode = null;
    this.loopTimer = null;
    this.stepIndex = 0;
    this.isPlaying = false;
    this.isMuted = false;
    this.usingCustomTrack = false;

    // Lush Bollywood romantic minor-key ballad progression (Am -> G -> F -> E)
    // Gentle felt-piano melody + warm arpeggiated accompaniment
    this.melodySteps = [
      // Bar 1: Am
      { note: 440.00, bass: 110.00, arp: [220.00, 261.63, 329.63], dur: 1.1 }, // A4
      { note: 523.25, dur: 0.7 }, // C5
      { note: 493.88, dur: 0.7 }, // B4
      { note: 440.00, dur: 1.2 }, // A4
      { note: 392.00, dur: 0.9 }, // G4

      // Bar 2: G
      { note: 392.00, bass: 98.00, arp: [196.00, 246.94, 293.66], dur: 1.1 }, // G4
      { note: 440.00, dur: 0.7 }, // A4
      { note: 392.00, dur: 0.7 }, // G4
      { note: 349.23, dur: 1.2 }, // F4
      { note: 329.63, dur: 0.9 }, // E4

      // Bar 3: F
      { note: 349.23, bass: 87.31, arp: [174.61, 220.00, 261.63], dur: 1.1 }, // F4
      { note: 392.00, dur: 0.7 }, // G4
      { note: 440.00, dur: 0.9 }, // A4
      { note: 392.00, dur: 0.9 }, // G4
      { note: 349.23, dur: 0.9 }, // F4

      // Bar 4: E7 -> resolve
      { note: 329.63, bass: 82.41, arp: [164.81, 207.65, 246.94], dur: 1.3 }, // E4
      { note: 392.00, dur: 0.7 }, // G4
      { note: 415.30, dur: 1.1 }, // G#4
      { note: 440.00, bass: 110.00, arp: [220.00, 261.63, 329.63], dur: 1.9 }, // A4 resolve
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
      this.filterNode = this.ctx.createBiquadFilter();
      this.filterNode.type = 'lowpass';
      this.filterNode.frequency.value = 1450;
      this.filterNode.Q.value = 0.6;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.12;

      this.filterNode.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  playFeltPianoNote(freq, durationSec, peakGain = 0.55, delaySec = 0) {
    const ctx = this.ensureAudioContext();
    if (!ctx || !this.filterNode) return;

    const now = ctx.currentTime + delaySec;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const noteGain = ctx.createGain();

    // Dual slightly-detuned sine/triangle voices for warm acoustic felt-piano richness
    osc1.type = 'triangle';
    osc2.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq + 1.1, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(peakGain, now + 0.025);
    noteGain.gain.exponentialRampToValueAtTime(peakGain * 0.35, now + 0.32);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec + 0.6);

    osc1.connect(noteGain);
    osc2.connect(noteGain);
    noteGain.connect(this.filterNode);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + durationSec + 0.7);
    osc2.stop(now + durationSec + 0.7);
  }

  playStringPad(bassFreq, durationSec) {
    const ctx = this.ensureAudioContext();
    if (!ctx || !this.filterNode) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const padGain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(bassFreq, now);

    padGain.gain.setValueAtTime(0.0001, now);
    padGain.gain.linearRampToValueAtTime(0.28, now + 0.35);
    padGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec + 2.2);

    osc.connect(padGain);
    padGain.connect(this.filterNode);

    osc.start(now);
    osc.stop(now + durationSec + 2.3);
  }

  startSynthLoop() {
    this.stopSynthLoop();
    this.ensureAudioContext();

    const triggerStep = () => {
      if (this.isMuted || !this.isPlaying) return;
      const step = this.melodySteps[this.stepIndex % this.melodySteps.length];

      if (step.bass) {
        this.playStringPad(step.bass, step.dur);
      }
      if (step.arp) {
        step.arp.forEach((f, idx) => {
          this.playFeltPianoNote(f, step.dur + 0.8, 0.2, idx * 0.11);
        });
      }
      if (step.note) {
        this.playFeltPianoNote(step.note, step.dur + 0.4, 0.58, 0);
      }

      this.stepIndex += 1;
      this.loopTimer = window.setTimeout(triggerStep, step.dur * 520);
    };

    triggerStep();
  }

  stopSynthLoop() {
    if (this.loopTimer !== null) {
      window.clearTimeout(this.loopTimer);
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
