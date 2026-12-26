'use client';

/**
 * Pure Web Audio API tactile micro-sound engine (zero MP3s, zero external libs).
 * - Master gain capped at <= 0.18 with soft fade envelopes (no clicks/pops).
 * - Unmuted by default; persisted in localStorage; AudioContext created/resumed strictly on first user gesture.
 * - Auto-suspends when document is hidden.
 * - Throttles scroll-triggered sounds (min 140ms gap, max 2 overlapping voices).
 */

const STORAGE_KEY = 'yoddha:sound-enabled';
const MASTER_GAIN_DEFAULT = 0.15; // strictly <= 0.18
const MASTER_GAIN_CALM = 0.08;
const SCROLL_COOLDOWN_MS = 140;
const TICK_COOLDOWN_MS = 260;
const MAX_CONCURRENT_VOICES = 2;

type Listener = (enabled: boolean) => void;

class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private enabled = true;
  private initialized = false;
  private activeVoices = 0;
  private lastScrollSoundAt = 0;
  private lastTickAt = 0;
  private lastBlackBeltArrive = false;
  private listeners = new Set<Listener>();

  private readStoredPreference(): boolean {
    if (typeof window === 'undefined') return true;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw === null) return true; // unmuted by default
      return raw === '1' || raw === 'true';
    } catch {
      return true;
    }
  }

  private writeStoredPreference(val: boolean): void {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(STORAGE_KEY, val ? '1' : '0');
    } catch {
      // ignore storage errors
    }
  }

  private isReducedMotion(): boolean {
    if (typeof window === 'undefined') return false;
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  }

  public init(): void {
    if (typeof window === 'undefined' || this.initialized) return;
    this.initialized = true;
    this.enabled = this.readStoredPreference();
    this.notify();

    const unlock = () => {
      if (!this.enabled) return;
      this.ensureContext();
    };

    window.addEventListener('pointerdown', unlock, { passive: true, capture: true });
    window.addEventListener('touchstart', unlock, { passive: true, capture: true });
    window.addEventListener('keydown', unlock, { passive: true, capture: true });

    document.addEventListener('visibilitychange', () => {
      if (!this.ctx) return;
      if (document.hidden) {
        this.ctx.suspend().catch(() => {});
      } else if (this.enabled && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    });
  }

  public isEnabled(): boolean {
    if (!this.initialized && typeof window !== 'undefined') {
      this.enabled = this.readStoredPreference();
    }
    return this.enabled;
  }

  public setEnabled(next: boolean): void {
    this.enabled = next;
    this.writeStoredPreference(next);
    if (next) {
      this.ensureContext();
      this.uiTap();
    } else if (this.ctx && this.ctx.state === 'running') {
      this.ctx.suspend().catch(() => {});
    }
    this.notify();
  }

  public toggle(): boolean {
    this.setEnabled(!this.enabled);
    return this.enabled;
  }

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify(): void {
    this.listeners.forEach((fn) => fn(this.enabled));
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined' || document.hidden) return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      try {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.isReducedMotion()
          ? MASTER_GAIN_CALM
          : MASTER_GAIN_DEFAULT;
        this.masterGain.connect(this.ctx.destination);
        this.noiseBuffer = this.createNoiseBuffer(this.ctx);
      } catch {
        return null;
      }
    }

    if (this.masterGain) {
      const target = this.isReducedMotion() ? MASTER_GAIN_CALM : MASTER_GAIN_DEFAULT;
      this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.02);
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    return this.ctx;
  }

  private createNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * 0.45);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  private canPlayVoice(isScrollTriggered: boolean, minGapMs = SCROLL_COOLDOWN_MS): boolean {
    if (!this.enabled || typeof window === 'undefined' || document.hidden) return false;
    if (this.activeVoices >= MAX_CONCURRENT_VOICES) return false;
    const now = performance.now();
    if (isScrollTriggered) {
      if (now - this.lastScrollSoundAt < minGapMs) return false;
      this.lastScrollSoundAt = now;
    }
    return true;
  }

  private trackVoice(durationSec: number): void {
    this.activeVoices++;
    window.setTimeout(() => {
      this.activeVoices = Math.max(0, this.activeVoices - 1);
    }, Math.ceil(durationSec * 1000) + 24);
  }

  private haptic(): void {
    if (!this.enabled || typeof navigator === 'undefined') return;
    try {
      navigator.vibrate?.(7);
    } catch {
      // fail silently
    }
  }

  /**
   * a) Soft filtered air whoosh + muted camera-lens detent.
   * Pitch descends gently from White (0) to Black (5).
   */
  public slideStep(index: number): void {
    if (!this.canPlayVoice(true, SCROLL_COOLDOWN_MS)) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || ctx.state !== 'running') return;

    const clamped = Math.max(0, Math.min(5, index));
    const ratio = clamped / 5; // 0 (White) -> 1 (Black)
    const now = ctx.currentTime;
    const dur = 0.22;
    this.trackVoice(dur);
    this.haptic();

    // Filtered air whoosh
    if (this.noiseBuffer) {
      const noise = ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      const startFreq = 1150 - ratio * 420;
      const endFreq = 460 - ratio * 160;
      filter.frequency.setValueAtTime(startFreq, now);
      filter.frequency.exponentialRampToValueAtTime(Math.max(180, endFreq), now + 0.16);
      filter.Q.value = 1.6;

      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.32, now + 0.03);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

      noise.connect(filter);
      filter.connect(env);
      env.connect(this.masterGain);
      noise.start(now);
      noise.stop(now + dur);
    }

    // Muted camera-lens detent click
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    const baseHz = 270 - ratio * 105;
    osc.frequency.setValueAtTime(baseHz, now + 0.01);
    osc.frequency.exponentialRampToValueAtTime(Math.max(65, baseHz * 0.45), now + 0.065);

    const detentGain = ctx.createGain();
    detentGain.gain.setValueAtTime(0.0001, now + 0.01);
    detentGain.gain.linearRampToValueAtTime(0.38, now + 0.016);
    detentGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);

    osc.connect(detentGain);
    detentGain.connect(this.masterGain);
    osc.start(now + 0.01);
    osc.stop(now + 0.085);
  }

  /**
   * b) Whisper-soft damped tick for rotating kinetic headline beats (strongly throttled).
   */
  public textTick(): void {
    if (!this.enabled || typeof window === 'undefined' || document.hidden) return;
    const nowMs = performance.now();
    if (nowMs - this.lastTickAt < TICK_COOLDOWN_MS) return;
    if (this.activeVoices >= MAX_CONCURRENT_VOICES) return;

    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || ctx.state !== 'running') return;

    this.lastTickAt = nowMs;
    const now = ctx.currentTime;
    this.trackVoice(0.05);

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, now);
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.028);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.036);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.042);
  }

  /**
   * c) Short soft magnetic swish for floating island left/right tab slides.
   */
  public tabSwitch(): void {
    if (!this.canPlayVoice(false)) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    const dur = 0.16;
    this.trackVoice(dur);
    this.haptic();

    if (this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(420, now);
      filter.frequency.exponentialRampToValueAtTime(1400, now + 0.075);
      filter.frequency.exponentialRampToValueAtTime(520, now + 0.14);
      filter.Q.value = 1.9;

      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.26, now + 0.035);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 0.145);

      src.connect(filter);
      filter.connect(env);
      env.connect(this.masterGain);
      src.start(now);
      src.stop(now + dur);
    }

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.06);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.18, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);

    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.09);
  }

  /**
   * d) Gentle damped wood/mat pop for buttons, Coach modal, IG links, FAQs, filter chips.
   */
  public uiTap(): void {
    if (!this.canPlayVoice(false)) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    const dur = 0.085;
    this.trackVoice(dur);
    this.haptic();

    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(118, now + 0.052);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 950;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.42, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.068);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + dur);
  }

  /**
   * e) Subtle warm low sub-thud + soft harmonic tail (~0.5s) once when settling on Slide 06 (Black Belt).
   */
  public blackBeltArrive(): void {
    if (this.lastBlackBeltArrive) return;
    if (!this.enabled || typeof window === 'undefined' || document.hidden) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || ctx.state !== 'running') return;

    this.lastBlackBeltArrive = true;
    const now = ctx.currentTime;
    const dur = 0.56;
    this.trackVoice(dur);

    // Warm low sub-thud
    const sub = ctx.createOscillator();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(108, now);
    sub.frequency.exponentialRampToValueAtTime(52, now + 0.24);

    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.0001, now);
    subGain.gain.linearRampToValueAtTime(0.55, now + 0.022);
    subGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);

    sub.connect(subGain);
    subGain.connect(this.masterGain);
    sub.start(now);
    sub.stop(now + 0.45);

    // Soft harmonic tail (fifth interval)
    const harm = ctx.createOscillator();
    harm.type = 'sine';
    harm.frequency.setValueAtTime(220, now + 0.02);
    harm.frequency.exponentialRampToValueAtTime(216, now + 0.52);

    const harmGain = ctx.createGain();
    harmGain.gain.setValueAtTime(0.0001, now + 0.02);
    harmGain.gain.linearRampToValueAtTime(0.16, now + 0.06);
    harmGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.52);

    harm.connect(harmGain);
    harmGain.connect(this.masterGain);
    harm.start(now + 0.02);
    harm.stop(now + dur);
  }

  public resetBlackBeltArrive(): void {
    this.lastBlackBeltArrive = false;
  }
}

export const soundEngine = new SoundEngine();
