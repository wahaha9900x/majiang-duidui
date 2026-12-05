import { SLOT_COUNT, type TapOutcome, type TileGeom } from './types';
import { buildCoverers } from './geom';

/**
 * Board model used by play, search, and shuffle.
 * A tile id is "removed" once it has left the table — either into the pool or cleared as a pair.
 * `pool` holds the ids still sitting in the 4 slots, in insertion order.
 */
export interface Sim {
  tiles: readonly TileGeom[];
  types: string[];
  coverers: number[][];
  removed: Uint8Array;
  pool: number[];
}

export function makeSim(tiles: readonly TileGeom[], types: string[], removed?: Uint8Array, pool?: number[]): Sim {
  const nextRemoved = removed ? removed.slice() : new Uint8Array(types.length);
  return {
    tiles,
    types,
    coverers: buildCoverers(tiles),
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

export function freeIds(sim: Sim): number[] {
  const ids: number[] = [];
  for (const tile of sim.tiles) {
    if (!sim.removed[tile.id] && !isCovered(sim, tile.id)) ids.push(tile.id);
  }
  return ids;
}

export function hasFreeMatch(sim: Sim): boolean {
  const inPool = new Set<string>();
  for (const id of sim.pool) inPool.add(sim.types[id]);
  for (const tile of sim.tiles) {
    if (sim.removed[tile.id]) continue;
    if (isCovered(sim, tile.id)) continue;
    if (inPool.has(sim.types[tile.id])) return true;
  }
  return false;
}

/**
 * Apply one tap.
 * - Covered / missing tiles are rejected and do not change the board.
 * - A non-matching tap when the pool is already full does not enter and is not a loss
 *   while some free tile can still pair. The view bounces that tile.
 * - A matching tap is legal even when the pool is full: the pair is removed and a slot frees.
 * - After a legal placement, a full pool with no free matching tile is a loss (stuck).
 */
export function applyTap(sim: Sim, id: number): TapOutcome {
  if (id < 0 || id >= sim.removed.length || sim.removed[id]) {
    return { kind: 'reject', reason: 'missing' };
  }
  if (isCovered(sim, id)) return { kind: 'reject', reason: 'covered' };
  const type = sim.types[id];
  let matchIdx = -1;
  for (let i = 0; i < sim.pool.length; i++) {
    if (sim.types[sim.pool[i]] === type) {
      matchIdx = i;
      break;
    }
  }
  if (matchIdx < 0 && sim.pool.length >= SLOT_COUNT) {
    return { kind: 'bounce', reason: 'no-space', placedId: id };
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
  if (sim.pool.length >= SLOT_COUNT && !hasFreeMatch(sim)) {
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
