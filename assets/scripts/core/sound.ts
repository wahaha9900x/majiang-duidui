/**
 * Original sound cues for this project.
 *
 * Source: synthesized in this file at playback time. There are no sampled
 * recordings and nothing taken from another game.
 * License: CC0 1.0 Universal. The cues may be used, copied, and replaced.
 *
 * tap    — short ivory click, about 40ms
 * land   — soft wood knock, about 90ms
 * clear  — warm crackle plus two gold tones, about 320ms
 * fail   — low falling wood tone, about 360ms
 * win    — three rising ivory notes, about 620ms
 * button — soft click, about 30ms
 *
 * Master gain stays near 0.2 so the cues stay moderate. There is no settings
 * screen in this phase; the cues play whenever the matching action happens.
 */

export const SOUND_CUES = ['tap', 'land', 'clear', 'fail', 'win', 'button'] as const;

export type SoundCue = (typeof SOUND_CUES)[number];

export const SOUND_LICENSE = {
  source: 'Original synthesis in assets/scripts/core/sound.ts',
  license: 'CC0-1.0',
  cues: {
    tap: 'ivory click, sine 740Hz, 40ms',
    land: 'wood knock, sine 180Hz plus a little noise, 90ms',
    clear: 'noise crackle plus sines 523Hz and 784Hz, 320ms',
    fail: 'falling sine 196Hz to 130Hz, 360ms',
    win: 'sines 523Hz, 659Hz, 784Hz, staggered, 620ms',
    button: 'soft click, sine 620Hz, 30ms',
  },
} as const;

const MASTER = 0.2;

interface ToneContext {
  currentTime: number;
  destination: unknown;
  sampleRate: number;
  state?: string;
  resume?: () => Promise<void>;
  createGain: () => GainLike;
  createOscillator: () => OscLike;
  createBuffer: (channels: number, length: number, sampleRate: number) => BufferLike;
  createBufferSource: () => BufferSourceLike;
}

interface GainLike {
  gain: { setValueAtTime: (value: number, time: number) => void; exponentialRampToValueAtTime: (value: number, time: number) => void };
  connect: (node: unknown) => void;
}

interface OscLike {
  type: string;
  frequency: { setValueAtTime: (value: number, time: number) => void; exponentialRampToValueAtTime: (value: number, time: number) => void };
  connect: (node: unknown) => void;
  start: (time?: number) => void;
  stop: (time?: number) => void;
}

interface BufferLike {
  getChannelData: (channel: number) => Float32Array;
}

interface BufferSourceLike {
  buffer: BufferLike;
  connect: (node: unknown) => void;
  start: (time?: number) => void;
}

let shared: ToneContext | null | undefined;

function context(): ToneContext | null {
  if (shared !== undefined) return shared;
  const host = globalThis as unknown as {
    AudioContext?: new () => ToneContext;
    webkitAudioContext?: new () => ToneContext;
    wx?: { createWebAudioContext?: () => ToneContext };
  };
  try {
    const Maker = host.AudioContext || host.webkitAudioContext;
    if (Maker) shared = new Maker();
    else if (host.wx && host.wx.createWebAudioContext) shared = host.wx.createWebAudioContext();
    else shared = null;
  } catch (_err) {
    shared = null;
  }
  return shared;
}

function tone(ctx: ToneContext, freq: number, start: number, duration: number, gain: number, type = 'sine'): void {
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  amp.gain.setValueAtTime(Math.max(0.0001, gain), start);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(amp);
  amp.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

function noise(ctx: ToneContext, start: number, duration: number, gain: number): void {
  const length = Math.max(1, Math.floor(ctx.sampleRate * duration));
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    const fade = 1 - i / length;
    data[i] = (Math.random() * 2 - 1) * fade * fade;
  }
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const amp = ctx.createGain();
  amp.gain.setValueAtTime(gain, start);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  source.connect(amp);
  amp.connect(ctx.destination);
  source.start(start);
}

function play(cue: SoundCue, ctx: ToneContext): void {
  const now = ctx.currentTime;
  const g = MASTER;
  if (cue === 'tap') tone(ctx, 740, now, 0.04, g * 0.7);
  else if (cue === 'land') {
    tone(ctx, 180, now, 0.09, g * 0.85, 'triangle');
    noise(ctx, now, 0.05, g * 0.18);
  } else if (cue === 'clear') {
    noise(ctx, now, 0.08, g * 0.28);
    tone(ctx, 523, now, 0.22, g * 0.55);
    tone(ctx, 784, now + 0.04, 0.28, g * 0.4);
  } else if (cue === 'fail') {
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(196, now);
    osc.frequency.exponentialRampToValueAtTime(130, now + 0.36);
    amp.gain.setValueAtTime(g * 0.7, now);
    amp.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);
    osc.connect(amp);
    amp.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.4);
  } else if (cue === 'win') {
    tone(ctx, 523, now, 0.22, g * 0.55);
    tone(ctx, 659, now + 0.16, 0.22, g * 0.5);
    tone(ctx, 784, now + 0.32, 0.3, g * 0.45);
  } else tone(ctx, 620, now, 0.03, g * 0.45);
}

/** Play one cue. Missing audio support, or a blocked context, stays silent. */
export function playCue(cue: SoundCue): void {
  const ctx = context();
  if (!ctx) return;
  try {
    if (ctx.state === 'suspended' && ctx.resume) void ctx.resume();
    play(cue, ctx);
  } catch (_err) {
    /* Playback is optional. A missing device must not stop the move. */
  }
}
