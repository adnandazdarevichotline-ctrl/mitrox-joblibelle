let sharedAudioCtx: AudioContext | null = null;
let audioMuted = false;

export function setGameAudioMuted(muted: boolean): void {
  audioMuted = muted;
}

function getAudioContext(): AudioContext | null {
  if (audioMuted || typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function playTone(
  startFreq: number,
  endFreq: number,
  duration: number,
  volume = 0.14,
  type: OscillatorType = 'sine',
  delay = 0
): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, now);
    if (endFreq !== startFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + Math.min(0.014, duration * 0.2));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.01);
  } catch {
    // Ignore audio context restrictions silently
  }
}

export function playWaterPlopSound(): void {
  playTone(280, 820, 0.12, 0.18, 'sine');
  playTone(140, 86, 0.1, 0.09, 'sine');
}

export function playTileTick(): void {
  playTone(360, 440, 0.06, 0.08, 'triangle');
}

export function playMatchChime(): void {
  playTone(523.25, 523.25, 0.14, 0.12, 'sine', 0);
  playTone(659.25, 659.25, 0.18, 0.12, 'sine', 0.07);
}

export function playTargetHit(combo = 1): void {
  const base = Math.min(920, 420 + combo * 42);
  playTone(base, base * 1.28, 0.08, 0.13, 'triangle');
}

export function playVictoryFanfare(): void {
  playTone(523.25, 523.25, 0.16, 0.12, 'sine', 0);
  playTone(659.25, 659.25, 0.16, 0.12, 'sine', 0.09);
  playTone(783.99, 783.99, 0.18, 0.13, 'sine', 0.18);
  playTone(1046.5, 1046.5, 0.3, 0.14, 'sine', 0.28);
}
