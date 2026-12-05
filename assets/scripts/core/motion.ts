/** Shared timing for the web preview and the Cocos view. Durations are milliseconds. */

export const MOTION = {
  flyMs: 200,
  pairHoldMs: 320,
  shatterMs: 400,
  lungeMs: 170,
  bounceMs: 230,
  stuckBufferMs: 1500,
  dialogFadeMs: 320,
  fragmentCount: 16,
  fragmentColors: ['#F6E7C4', '#E8C98A', '#C9A36B', '#8C5E34', '#F7F1E3', '#D4B06A', '#A67C52', '#EFE2CC'],
} as const;

export function traySlotCount(poolBefore: number, matching: boolean): number {
  return matching && poolBefore >= 4 ? 5 : 4;
}

/** Index of the slot the incoming tile should land in. A full tray uses a temporary 5th slot. */
export function incomingSlotIndex(poolBefore: number): number {
  return poolBefore >= 4 ? 4 : poolBefore;
}
