import { bothSidesBlocked, buildCoverers, buildSides, randomUncoverOrder } from './geom';
import type { Rng } from './geom';
import { SLOT_COUNT } from './types';
import type { TileGeom } from './types';

/**
 * Build a type sequence of length n that a 4-slot pair pool can clear.
 *
 * Each step either opens a type (first tile of a pair, pool grows by 1)
 * or closes one (second tile, pool shrinks by 1). The settled pool never exceeds
 * 3, ends empty, and every palette type is used an even number of times.
 * Playing this sequence is therefore a win. A settled tray of 4 is already a loss,
 * so the pool is not allowed to grow past 3. The fourth slot is only the landing
 * place of a tile that matches one already there. That is the solvability proof
 * for a level once the sequence is zipped with a click order that respects covers and open sides.
 */
export function buildTypeSequence(
  n: number,
  palette: readonly string[],
  closeBias: number,
  rng: Rng,
  poolCap: number = SLOT_COUNT,
): string[] {
  if (n % 2 !== 0) throw new Error('tile count must be even');
  if (palette.length < 1) throw new Error('empty palette');
  if (palette.length * 2 > n) throw new Error('palette does not fit in the tile count');
  const unique = new Set(palette);
  if (unique.size !== palette.length) throw new Error('duplicate palette id');

  const pool: string[] = [];
  const seq: string[] = [];
  const count = new Map<string, number>();
  const bump = (type: string) => count.set(type, (count.get(type) || 0) + 1);

  while (seq.length < n) {
    const slotsLeft = n - seq.length;
    const poolSize = pool.length;
    const fresh = palette.filter((type) => !pool.includes(type) && (count.get(type) || 0) === 0);
    const openable = palette.filter((type) => !pool.includes(type));
    const cap = Math.max(1, Math.min(SLOT_COUNT - 1, poolCap));
    const mustClose = poolSize >= cap || slotsLeft === poolSize;
    const canOpen = poolSize < cap && slotsLeft >= poolSize + 2;
    // Tiles still required to empty the pool and give every unused type a pair.
    const minNeed = poolSize + fresh.length * 2;
    if (slotsLeft < minNeed) throw new Error('not enough tiles left to finish the palette');

    let doClose = false;
    if (mustClose) {
      doClose = true;
    } else if (!canOpen || openable.length === 0) {
      doClose = true;
    } else if (fresh.length > 0 && slotsLeft < minNeed + 2) {
      // A reused type would spend a tile we still owe to an unused face.
      doClose = false;
    } else if (poolSize > 0 && rng() < closeBias) {
      doClose = true;
    } else if (fresh.length > 0 && rng() < 0.45) {
      doClose = false;
    }

    if (doClose) {
      if (pool.length === 0) throw new Error('tried to close an empty pool');
      const idx = Math.floor(rng() * pool.length);
      const type = pool.splice(idx, 1)[0];
      seq.push(type);
      bump(type);
    } else {
      const bag = fresh.length > 0 && slotsLeft < minNeed + 2 ? fresh : openable;
      if (bag.length === 0) throw new Error('no type available to open');
      const type = bag[Math.floor(rng() * bag.length)];
      pool.push(type);
      seq.push(type);
      bump(type);
    }
  }

  if (pool.length !== 0) throw new Error('type sequence left tiles in the pool');
  for (const type of palette) {
    const used = count.get(type) || 0;
    if (used === 0 || used % 2 !== 0) throw new Error(`type ${type} used ${used} times`);
  }
  return seq;
}

export function boardCounts(ids: readonly number[], types: readonly string[]): Map<string, number> {
  const counts = new Map<string, number>();
  for (const id of ids) counts.set(types[id], (counts.get(types[id]) || 0) + 1);
  return counts;
}

/**
 * Reassign an existing multiset of board types along a coverage-legal order
 * so the current pool can still be cleared without passing 4 slots.
 *
 * Invariant: a type in the pool has an odd count on the board; any other type
 * has an even count. Opening (count even, not in the pool) and closing (count odd,
 * in the pool) preserve that, and the slot arithmetic forces the pool to end empty.
 * Any coverage-legal order therefore becomes a winning line. Shuffle uses this.
 */
export function assignSolvable(
  boardTiles: readonly TileGeom[],
  types: readonly string[],
  poolIds: readonly number[],
  rng: Rng,
  closeBias = 0.55,
): { typesById: Map<number, string>; solution: number[] } {
  const order = randomUncoverOrder(boardTiles, rng);
  const counts = boardCounts(boardTiles.map((tile) => tile.id), types);
  const poolTypes = poolIds.map((id) => types[id]);
  assertPoolParity(counts, poolTypes);

  const pool = poolTypes.slice();
  const settledCap = SLOT_COUNT - 1;
  const assigned = new Map<number, string>();
  for (let step = 0; step < order.length; step++) {
    const slotsLeft = order.length - step;
    const poolSize = pool.length;
    const mustClose = poolSize >= settledCap || slotsLeft === poolSize;
    const canOpen = poolSize < settledCap && slotsLeft >= poolSize + 2;
    const closable = pool.filter((type) => (counts.get(type) || 0) > 0);
    const openable: string[] = [];
    for (const [type, count] of counts) {
      if (count > 0 && !pool.includes(type)) openable.push(type);
    }
    let doClose = mustClose || !canOpen || openable.length === 0;
    if (!doClose && closable.length > 0 && rng() < closeBias) doClose = true;
    let choice: string;
    if (doClose) {
      if (closable.length === 0) throw new Error('shuffle could not close the pool');
      choice = closable[Math.floor(rng() * closable.length)];
      pool.splice(pool.indexOf(choice), 1);
    } else {
      choice = openable[Math.floor(rng() * openable.length)];
      pool.push(choice);
    }
    const left = (counts.get(choice) || 0) - 1;
    if (left < 0) throw new Error('shuffle used a type that was gone');
    counts.set(choice, left);
    assigned.set(order[step], choice);
  }
  if (pool.length !== 0) throw new Error('shuffle left the pool occupied');
  for (const [, count] of counts) {
    if (count !== 0) throw new Error('shuffle did not place every tile');
  }
  return { typesById: assigned, solution: order };
}

function assertPoolParity(counts: Map<string, number>, poolTypes: readonly string[]): void {
  const inPool = new Set(poolTypes);
  if (inPool.size !== poolTypes.length) throw new Error('pool has two tiles of one type');
  for (const type of poolTypes) {
    const count = counts.get(type) || 0;
    if (count % 2 === 0) throw new Error(`pool type ${type} has no partner on the board`);
  }
  for (const [type, count] of counts) {
    if (!inPool.has(type) && count % 2 !== 0) throw new Error(`board type ${type} is unpaired`);
  }
}

/**
 * Independent checker. It does not call applyTap.
 * Replays a claimed solution and rejects covered taps, side-locked taps, a tap into an already full tray, or a non-empty end.
 */
export function auditSolution(args: {
  tiles: readonly TileGeom[];
  types: readonly string[];
  removed: Uint8Array;
  pool: readonly number[];
  solution: readonly number[];
}): { maxPool: number } {
  const removed = args.removed.slice();
  const pool = args.pool.slice();
  const coverers = buildCoverers(args.tiles);
  const sides = buildSides(args.tiles);
  let maxPool = pool.length;
  const seen = new Set<number>();
  let board = 0;
  for (const tile of args.tiles) if (!removed[tile.id]) board++;
  if (args.solution.length !== board) {
    throw new Error(`solution has ${args.solution.length} taps but ${board} tiles are on the table`);
  }
  for (const id of args.solution) {
    if (seen.has(id)) throw new Error('solution repeats tile ' + id);
    seen.add(id);
    if (removed[id]) throw new Error('solution taps a tile that already left the table ' + id);
    const above = coverers[id];
    for (let i = 0; i < above.length; i++) {
      if (!removed[above[i]]) throw new Error(`tile ${id} is still covered by ${above[i]}`);
    }
    if (bothSidesBlocked(sides, (other) => !removed[other], id)) {
      throw new Error(`tile ${id} is blocked on both sides`);
    }
    if (pool.length >= SLOT_COUNT) {
      throw new Error('solution would tap while the tray is already full at ' + id);
    }
    const type = args.types[id];
    let match = -1;
    for (let i = 0; i < pool.length; i++) {
      if (args.types[pool[i]] === type) {
        match = i;
        break;
      }
    }
    if (match >= 0) pool.splice(match, 1);
    else pool.push(id);
    removed[id] = 1;
    if (pool.length > maxPool) maxPool = pool.length;
    if (pool.length > SLOT_COUNT) throw new Error('pool exceeded 4');
  }
  for (const tile of args.tiles) {
    if (!removed[tile.id]) throw new Error('tile left on the table ' + tile.id);
  }
  if (pool.length !== 0) throw new Error('pool was not empty at the end: ' + pool.join(','));
  return { maxPool };
}
