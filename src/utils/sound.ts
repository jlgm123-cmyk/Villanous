class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted: boolean = false;

  constructor() {
    try {
      const saved = typeof window !== 'undefined' ? window.localStorage.getItem('villainous_muted') : null;
      this.muted = saved === 'true';
    } catch {
      this.muted = false;
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    try {
      window.localStorage.setItem('villainous_muted', String(this.muted));
    } catch {
      // Ignore storage errors
    }
    return this.muted;
  }

  private getContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private tone(
    freq: number,
    duration: number,
    type: OscillatorType = 'triangle',
    gainPeak = 0.08,
    delay = 0,
    endFreq?: number
  ) {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playMove() {
    this.tone(140, 0.12, 'triangle', 0.11, 0, 95);
    this.tone(210, 0.08, 'sine', 0.05, 0.02, 160);
  }

  public playPower() {
    this.tone(523.25, 0.14, 'sine', 0.07, 0);
    this.tone(659.25, 0.16, 'sine', 0.07, 0.06);
    this.tone(783.99, 0.22, 'triangle', 0.06, 0.12);
  }

  public playCard() {
    this.tone(320, 0.09, 'triangle', 0.07, 0, 480);
    this.tone(440, 0.12, 'sine', 0.05, 0.05);
  }

  public playFate() {
    this.tone(220, 0.24, 'sawtooth', 0.045, 0, 196);
    this.tone(261.63, 0.28, 'triangle', 0.06, 0.07, 233.08);
  }

  public playVanquish() {
    this.tone(180, 0.18, 'sawtooth', 0.06, 0, 90);
    this.tone(420, 0.14, 'triangle', 0.07, 0.05, 620);
  }

  public playEndTurn() {
    this.tone(349.23, 0.12, 'sine', 0.05, 0);
    this.tone(293.66, 0.16, 'sine', 0.05, 0.08);
  }

  public playVictory() {
    const notes = [392.0, 493.88, 587.33, 783.99];
    notes.forEach((n, i) => {
      this.tone(n, 0.32, 'triangle', 0.08, i * 0.11);
    });
  }
}

export const sound = new SoundEngine();
