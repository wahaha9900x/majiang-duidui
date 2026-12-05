/** Shared timing for the web preview and the Cocos view. Durations are milliseconds. */

export const MOTION = {
  flyMs: 200,
  pairHoldMs: 320,
  shatterMs: 400,
  /** Remaining tray tiles slide left after a pair leaves. */
  shiftMs: 220,
  /** Soft flourish on an empty board before the win card finishes fading in. */
  winFlourishMs: 480,
  stuckBufferMs: 1500,
  dialogFadeMs: 320,
  fragmentCount: 16,
  fragmentColors: ['#F6E7C4', '#E8C98A', '#C9A36B', '#8C5E34', '#F7F1E3', '#D4B06A', '#A67C52', '#EFE2CC'],
} as const;

/** Index of the empty slot the incoming tile lands in. The tray never grows past four. */
export function incomingSlotIndex(poolBefore: number): number {
  return poolBefore;
}
