/**
 * SpatialAudio — Procedural Web Audio API soundscape & tactile XR feedback.
 * Synthesizes all chimes, grabs, zoom pulses, cosmic fades, and ambient drone
 * cleanly with zero external audio assets to fail loading on Quest 3.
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
      this.masterGain.gain.value = this.enabled ? 0.65 : 0.0;
      this.masterGain.connect(this.ctx.destination);

      this._startAmbientPad();
      this.initialized = true;
    } catch {
      // Audio unavailable
    }
  }

  _startAmbientPad() {
    if (!this.ctx || !this.masterGain) return;

    this.ambientGain = this.ctx.createGain();
    this.ambientGain.gain.value = 0.0001;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;
    filter.Q.value = 1.6;

    // Slow breathing LFO on filter cutoff
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.value = 0.09;
    lfoGain.gain.value = 140;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    filter.connect(this.ambientGain);
    this.ambientGain.connect(this.masterGain);

    // Warm cosmic chord: C2, G2, D3, E3 (Lydian-ish open fifth shimmer)
    const freqs = [65.41, 98.0, 146.83, 196.0, 293.66];
    freqs.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = idx < 2 ? 'sine' : 'triangle';
      osc.frequency.value = freq;
      osc.detune.value = (idx - 2) * 4.5;
      g.gain.value = idx < 2 ? 0.055 : 0.018;
      osc.connect(g);
      g.connect(filter);
      osc.start();
      this.ambientNodes.push(osc);
    });

    this.ambientNodes.push(lfo);

    // Gentle fade-in of ambient space bed
    const now = this.ctx.currentTime;
    this.ambientGain.gain.setTargetAtTime(0.32 * this.fadeLevel, now, 1.4);
  }

  setEnabled(enabled) {
    this.enabled = !!enabled;
    if (this.initialized && this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.setTargetAtTime(this.enabled ? 0.65 : 0.0, now, 0.12);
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
      this.ambientGain.gain.setTargetAtTime(0.32 * this.fadeLevel, now, 0.25);
    }
  }

  /**
   * Crystalline cosmic bell chime when poking a planet.
   */
  playPoke(planetIndex = 3) {
    this.unlock();
    if (!this.enabled || !this.ctx || !this.masterGain) return;

    // Lydian cosmic scale from inner (bright) to outer (deep resonant)
    const scale = [659.25, 587.33, 523.25, 493.88, 440.0, 392.0, 329.63, 293.66, 261.63];
    const baseFreq = scale[Math.min(Math.max(0, planetIndex), scale.length - 1)];
    const now = this.ctx.currentTime;

    [1, 1.5, 2.005].forEach((mult, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = i === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(baseFreq * mult, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * mult * 1.008, now + 0.35);

      const amp = i === 0 ? 0.18 : i === 1 ? 0.07 : 0.04;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(amp, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + (i === 0 ? 0.85 : 0.55));

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.9);
    });
  }

  /**
   * Soft magnetic capture pulse when grabbing a planet by its axis or grabbing the solar system.
   */
  playGrab(isPlanetAxis = true) {
    this.unlock();
    if (!this.enabled || !this.ctx || !this.masterGain) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    const f0 = isPlanetAxis ? 280 : 165;
    const f1 = isPlanetAxis ? 460 : 240;
    osc.frequency.setValueAtTime(f0, now);
    osc.frequency.exponentialRampToValueAtTime(f1, now + 0.14);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.24);
  }

  /**
   * Gentle release tone when letting go of a planet or the solar system.
   */
  playRelease() {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(210, now + 0.16);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.09, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.22);
  }

  /**
   * Subtle glassy pitch-mapped tick during middle-pinch zoom.
   */
  playZoomPulse(scaleNormalized = 0.5) {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const nowMs = performance.now();
    if (nowMs - this.lastZoomSoundAt < 110) return;
    this.lastZoomSoundAt = nowMs;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    const freq = 220 + Math.max(0, Math.min(1, scaleNormalized)) * 420;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.045, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  /**
   * Sweeping ethereal shimmer for Fade In / Fade Out.
   */
  playFade(fadingIn = true) {
    this.unlock();
    if (!this.enabled || !this.ctx || !this.masterGain) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc2.type = 'sine';
    filter.type = 'bandpass';
    filter.Q.value = 2.0;

    if (fadingIn) {
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(392, now + 0.9);
      osc2.frequency.setValueAtTime(210, now);
      osc2.frequency.exponentialRampToValueAtTime(587.33, now + 0.9);
      filter.frequency.setValueAtTime(250, now);
      filter.frequency.exponentialRampToValueAtTime(1400, now + 0.9);
    } else {
      osc.frequency.setValueAtTime(392, now);
      osc.frequency.exponentialRampToValueAtTime(130, now + 0.85);
      osc2.frequency.setValueAtTime(587.33, now);
      osc2.frequency.exponentialRampToValueAtTime(196, now + 0.85);
      filter.frequency.setValueAtTime(1200, now);
      filter.frequency.exponentialRampToValueAtTime(220, now + 0.85);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.18);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.0);

    osc.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + 1.05);
    osc2.stop(now + 1.05);
  }

  /**
   * Crisp spatial glass tap for 3D UI buttons.
   */
  playButtonClick() {
    this.unlock();
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(720, now);
    osc.frequency.exponentialRampToValueAtTime(980, now + 0.06);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.09, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.1);
  }
}
