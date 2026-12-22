/**
 * SpatialAudio — Ultra-calm, minimal, deep-space ambient soundscape.
 * Inspired by quiet orbital stillness: pure warm sine harmonics with slow
 * tidal breathing, soft low-pass warmth, and hushed resonant interaction tones.
 */
export class SpatialAudio {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.ambientGain = null;
    this.ambientNodes = [];
    this.enabled = true;
    this.initialized = false;
    this.fadeLevel = 1.0;
    this.lastZoomSoundAt = 0;
  }

  unlock() {
    if (this.initialized) {
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return;
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    try {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.enabled ? 0.55 : 0.0;
      this.masterGain.connect(this.ctx.destination);

      this._startCalmCosmicPad();
      this.initialized = true;
    } catch {
      // Web Audio unavailable
    }
  }

  /**
   * Very simple, very calm cosmic soundscape:
   *  - Two pure warm sine base tones (C2 + G2, open cosmic fifth)
   *  - One slow-breathing high starlight harmonic (D4) gently fading in and out over ~18s
   *  - Soft velvety low-pass filter with zero harsh resonance
   */
  _startCalmCosmicPad() {
    if (!this.ctx || !this.masterGain) return;

    this.ambientGain = this.ctx.createGain();
    this.ambientGain.gain.value = 0.0001;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 260;
    filter.Q.value = 0.65;

    // Ultra-slow 24-second filter breath
    const filterLfo = this.ctx.createOscillator();
    const filterLfoGain = this.ctx.createGain();
    filterLfo.type = 'sine';
    filterLfo.frequency.value = 0.042;
    filterLfoGain.gain.value = 75;
    filterLfo.connect(filterLfoGain);
    filterLfoGain.connect(filter.frequency);
    filterLfo.start();

    filter.connect(this.ambientGain);
    this.ambientGain.connect(this.masterGain);

    // 1. Deep serene foundation: pure C2 (65.41 Hz) and warm G2 (98.0 Hz)
    const baseTones = [
      { freq: 65.41, gain: 0.095, pan: -0.18 },
      { freq: 98.0, gain: 0.055, pan: 0.18 },
    ];

    baseTones.forEach(({ freq, gain: amp, pan }) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      g.gain.value = amp;

      if (typeof this.ctx.createStereoPanner === 'function') {
        const panner = this.ctx.createStereoPanner();
        panner.pan.value = pan;
        osc.connect(g);
        g.connect(panner);
        panner.connect(filter);
      } else {
        osc.connect(g);
        g.connect(filter);
      }

      osc.start();
      this.ambientNodes.push(osc);
    });

    // 2. Single ethereal starlight breath harmonic (D4 / 293.66 Hz) swelling softly every ~18s
    const starOsc = this.ctx.createOscillator();
    const starGain = this.ctx.createGain();
    const starBreathLfo = this.ctx.createOscillator();
    const starBreathDepth = this.ctx.createGain();

    starOsc.type = 'sine';
    starOsc.frequency.value = 293.66;
    starGain.gain.value = 0.012;

    starBreathLfo.type = 'sine';
    starBreathLfo.frequency.value = 0.055; // ~18s slow calm cycle
    starBreathDepth.gain.value = 0.011;

    starBreathLfo.connect(starBreathDepth);
    starBreathDepth.connect(starGain.gain);

    starOsc.connect(starGain);
    starGain.connect(this.ambientGain);

    starOsc.start();
    starBreathLfo.start();
    this.ambientNodes.push(filterLfo, starOsc, starBreathLfo);

    // Gentle 2.4-second bloom into calm ambient bed
    const now = this.ctx.currentTime;
    this.ambientGain.gain.setTargetAtTime(0.45 * this.fadeLevel, now, 2.2);
  }

  setEnabled(enabled) {
    this.enabled = !!enabled;
    if (this.initialized && this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.setTargetAtTime(this.enabled ? 0.55 : 0.0, now, 0.2);
    }
  }

  toggle() {
    this.setEnabled(!this.enabled);
    if (this.enabled) {
      this.unlock();
      this.playButtonClick();
    }
    return this.enabled;
  }

  setFadeLevel(level) {
    this.fadeLevel = Math.max(0, Math.min(1, level));
    if (this.initialized && this.ambientGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.ambientGain.gain.setTargetAtTime(0.45 * this.fadeLevel, now, 0.45);
    }
  }

  /**
   * Soft, airy harmonic note when poking a planet.
   */
  playPoke(planetIndex = 3) {
    this.unlock();
    if (!this.enabled || !this.ctx || !this.masterGain) return;

    // Calm open pentatonic notes
    const scale = [392.0, 329.63, 293.66, 261.63, 220.0, 196.0, 174.61, 164.81, 146.83];
    const baseFreq = scale[Math.min(Math.max(0, planetIndex), scale.length - 1)];
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(baseFreq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.09, now + 0.055);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.35);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 1.45);
  }

  /**
   * Serene warm cosmic bloom when throwing a planet away to open its info window.
   */
  playThrowReveal(planetIndex = 3) {
    this.unlock();
    if (!this.enabled || !this.ctx || !this.masterGain) return;

    const scale = [293.66, 261.63, 246.94, 220.0, 196.0, 174.61, 164.81, 146.83, 130.81];
    const root = scale[Math.min(Math.max(0, planetIndex), scale.length - 1)];
    const now = this.ctx.currentTime;

    [1, 1.5].forEach((ratio, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(root * ratio * 0.985, now);
      osc.frequency.exponentialRampToValueAtTime(root * ratio, now + 0.45);

      const peak = idx === 0 ? 0.085 : 0.05;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peak, now + 0.16);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.85);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 1.95);
    });
  }

  /**
   * Hushed warm sub-tone on grab.
   */
  playGrab(isPlanetAxis = true) {
    this.unlock();
    if (!this.enabled || !this.ctx || !this.masterGain) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    const f = isPlanetAxis ? 196 : 146.83;
    osc.frequency.setValueAtTime(f * 0.94, now);
    osc.frequency.exponentialRampToValueAtTime(f, now + 0.12);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.055, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.36);
  }

  /**
   * Whisper-soft release breath.
   */
  playRelease() {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(175, now);
    osc.frequency.exponentialRampToValueAtTime(138, now + 0.22);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.04, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.32);
  }

  /**
   * Very gentle muted shimmer during middle-pinch zoom.
   */
  playZoomPulse(scaleNormalized = 0.5) {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const nowMs = performance.now();
    if (nowMs - this.lastZoomSoundAt < 220) return;
    this.lastZoomSoundAt = nowMs;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    const freq = 165 + Math.max(0, Math.min(1, scaleNormalized)) * 165;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.024, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.26);
  }

  /**
   * Slow peaceful harmonic swell for Fade In / Fade Out.
   */
  playFade(fadingIn = true) {
    this.unlock();
    if (!this.enabled || !this.ctx || !this.masterGain) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';

    if (fadingIn) {
      osc.frequency.setValueAtTime(130.81, now);
      osc.frequency.exponentialRampToValueAtTime(196.0, now + 1.15);
    } else {
      osc.frequency.setValueAtTime(196.0, now);
      osc.frequency.exponentialRampToValueAtTime(130.81, now + 1.15);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.06, now + 0.32);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.35);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 1.45);
  }

  /**
   * Soft calm glass chime for spatial UI buttons.
   */
  playButtonClick() {
    this.unlock();
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(392.0, now);
    osc.frequency.exponentialRampToValueAtTime(440.0, now + 0.08);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.045, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.24);
  }
}
