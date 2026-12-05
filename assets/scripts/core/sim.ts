import { SLOT_COUNT, type TapOutcome, type TileGeom } from './types';
import { bothSidesBlocked, buildCoverers, buildSides, type SideIndex } from './geom';

/**
 * Board model used by play, search, and shuffle.
 * A tile id is "removed" once it has left the table — either into the pool or cleared as a pair.
 * `pool` holds the ids still sitting in the 4 slots, in insertion order.
 */
export interface Sim {
  tiles: readonly TileGeom[];
  types: string[];
  coverers: number[][];
  sides: SideIndex;
  removed: Uint8Array;
  pool: number[];
}

export function makeSim(tiles: readonly TileGeom[], types: string[], removed?: Uint8Array, pool?: number[]): Sim {
  const nextRemoved = removed ? removed.slice() : new Uint8Array(types.length);
  return {
    tiles,
    types,
    coverers: buildCoverers(tiles),
    sides: buildSides(tiles),
    removed: nextRemoved,
    pool: pool ? pool.slice() : [],
  };
}

export function isCovered(sim: Sim, id: number): boolean {
  const above = sim.coverers[id];
  for (let i = 0; i < above.length; i++) {
    if (!sim.removed[above[i]]) return true;
  }
  return false;
}

export function boardCount(sim: Sim): number {
  let count = 0;
  for (let i = 0; i < sim.removed.length; i++) if (!sim.removed[i]) count++;
  return count;
}

/** Both left and right still have a same-layer neighbor, so the tile cannot be tapped. */
export function isBothSidesBlocked(sim: Sim, id: number): boolean {
  return bothSidesBlocked(sim.sides, (other) => sim.removed[other] === 0, id);
}

/** Uncovered, still on the table, and at least one side is open. */
export function isPlayable(sim: Sim, id: number): boolean {
  return sim.removed[id] === 0 && !isCovered(sim, id) && !isBothSidesBlocked(sim, id);
}

export function freeIds(sim: Sim): number[] {
  const ids: number[] = [];
  for (const tile of sim.tiles) {
    if (isPlayable(sim, tile.id)) ids.push(tile.id);
  }
  return ids;
}

/**
 * Apply one tap.
 * - Missing, covered, or both-sides-blocked tiles are rejected.
 * - A tap is refused once four unmatched tiles already sit in the tray.
 * - A tile that matches one already in the tray clears that pair, including when it lands in the fourth slot.
 * - Placing a fourth tile that matches nothing already in the tray is a loss. The table may still hold a partner.
 */
export function applyTap(sim: Sim, id: number): TapOutcome {
  if (id < 0 || id >= sim.removed.length || sim.removed[id]) {
    return { kind: 'reject', reason: 'missing' };
  }
  if (isCovered(sim, id)) return { kind: 'reject', reason: 'covered' };
  if (isBothSidesBlocked(sim, id)) return { kind: 'reject', reason: 'blocked' };
  if (sim.pool.length >= SLOT_COUNT) return { kind: 'reject', reason: 'no-space' };
  const type = sim.types[id];
  let matchIdx = -1;
  for (let i = 0; i < sim.pool.length; i++) {
    if (sim.types[sim.pool[i]] === type) {
      matchIdx = i;
      break;
    }
  }
  sim.removed[id] = 1;
  let clearedIds: number[] | undefined;
  if (matchIdx >= 0) {
    const other = sim.pool[matchIdx];
    sim.pool.splice(matchIdx, 1);
    clearedIds = [other, id];
  } else {
    sim.pool.push(id);
  }
  if (boardCount(sim) === 0) {
    if (sim.pool.length === 0) return { kind: 'win', placedId: id, clearedIds };
    return { kind: 'lose', reason: 'stuck', placedId: id, clearedIds };
  }
  if (sim.pool.length >= SLOT_COUNT) {
    return { kind: 'lose', reason: 'stuck', placedId: id, clearedIds };
  }
  return { kind: 'move', placedId: id, clearedIds };
}

/** Inverse of a placement that actually changed the board (not a no-space loss). */
export function revertPlacement(sim: Sim, id: number, clearedIds: number[] | undefined): void {
  sim.removed[id] = 0;
  if (clearedIds && clearedIds.length === 2) {
    const other = clearedIds[0];
    sim.pool.push(other);
    return;
  }
  const idx = sim.pool.lastIndexOf(id);
  if (idx >= 0) sim.pool.splice(idx, 1);
}
