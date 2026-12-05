import { isCovered, revertPlacement, applyTap, boardCount, freeIds, makeSim } from './sim';
import type { Sim } from './sim';
import type { TileGeom } from './types';

export interface SolveResult {
  solution: number[] | null;
  limited: boolean;
  nodes: number;
}

/**
 * Search a winning line from the current table.
 *
 * When a free tile matches the pool, only those matching taps are tried.
 * Taking an available match frees a slot and can only uncover more tiles, and the
 * small-layout differential test checks this against an unpruned search.
 * If the node budget runs out the result is `limited` and must not be treated as a loss.
 */
export function solve(source: Sim, limit = 250000, matchFirst = true): SolveResult {
  const work = makeSim(source.tiles, source.types, source.removed, source.pool);
  const path: number[] = [];
  const failed = new Set<string>();
  let nodes = 0;
  let limited = false;

  const done = dfs();
  return { solution: done ? path.slice() : null, limited, nodes };

  function key(): string {
    let bits = '';
    const removed = work.removed;
    for (let i = 0; i < removed.length; i++) bits += removed[i] ? '1' : '0';
    const types: string[] = [];
    for (const id of work.pool) types.push(work.types[id]);
    types.sort();
    return bits + '|' + types.join(',');
  }

  function openScore(id: number): number {
    const type = work.types[id];
    let freePartners = 0;
    let easiestCover = 99;
    for (const tile of work.tiles) {
      if (tile.id === id || work.removed[tile.id]) continue;
      if (work.types[tile.id] !== type) continue;
      if (!isCovered(work, tile.id)) freePartners++;
      else {
        let covers = 0;
        const above = work.coverers[tile.id];
        for (let i = 0; i < above.length; i++) if (!work.removed[above[i]]) covers++;
        if (covers < easiestCover) easiestCover = covers;
      }
    }
    return freePartners * 100 - easiestCover;
  }

  function dfs(): boolean {
    if (limited) return false;
    if (boardCount(work) === 0) return work.pool.length === 0;
    if (++nodes > limit) {
      limited = true;
      return false;
    }
    const stateKey = key();
    if (failed.has(stateKey)) return false;

    const free = freeIds(work);
    const matches: number[] = [];
    const opens: number[] = [];
    for (const id of free) {
      const type = work.types[id];
      let inPool = false;
      for (const poolId of work.pool) {
        if (work.types[poolId] === type) {
          inPool = true;
          break;
        }
      }
      if (inPool) matches.push(id);
      else opens.push(id);
    }
    let moves: number[];
    if (matchFirst && matches.length > 0) {
      moves = matches;
    } else if (work.pool.length >= 4) {
      moves = matches;
    } else {
      opens.sort((a, b) => openScore(b) - openScore(a));
      moves = matches.concat(opens);
    }
    if (moves.length === 0) {
      failed.add(stateKey);
      return false;
    }
    for (const id of moves) {
      const outcome = applyTap(work, id);
      if (outcome.kind === 'win') {
        path.push(id);
        return true;
      }
      if (outcome.kind === 'bounce' || outcome.kind === 'reject') continue;
      if (outcome.kind === 'lose') {
        revertPlacement(work, id, outcome.clearedIds);
        continue;
      }
      path.push(id);
      if (dfs()) return true;
      path.pop();
      revertPlacement(work, id, outcome.clearedIds);
      if (limited) return false;
    }
    failed.add(stateKey);
    return false;
  }
}

/** Search for a line that ends by filling the tray with no remaining free pair. */
export function findFullTrayChoice(
  source: Sim,
  limit = 80000,
): { line: number[]; mismatch: number; matchId: number } | null {
  const work = makeSim(source.tiles, source.types, source.removed, source.pool);
  const path: number[] = [];
  const seen = new Set<string>();
  let nodes = 0;
  let found: { line: number[]; mismatch: number; matchId: number } | null = null;

  function key(): string {
    let bits = '';
    for (let i = 0; i < work.removed.length; i++) bits += work.removed[i] ? '1' : '0';
    const types: string[] = [];
    for (const id of work.pool) types.push(work.types[id]);
    types.sort();
    return bits + '|' + types.join(',');
  }

  function dfs(): boolean {
    if (found || ++nodes > limit) return !!found;
    const stateKey = key();
    if (seen.has(stateKey)) return false;
    seen.add(stateKey);
    const free = freeIds(work);
    if (work.pool.length >= 4) {
      let mismatch = -1;
      let matchId = -1;
      for (const id of free) {
        const type = work.types[id];
        let matches = false;
        for (const poolId of work.pool) {
          if (work.types[poolId] === type) matches = true;
        }
        if (matches && matchId < 0) matchId = id;
        if (!matches && mismatch < 0) mismatch = id;
      }
      if (mismatch >= 0 && matchId >= 0) {
        found = { line: path.slice(), mismatch, matchId };
        return true;
      }
    }
    const moves = free.filter((id) => {
      if (work.pool.length < 4) return true;
      const type = work.types[id];
      for (const poolId of work.pool) if (work.types[poolId] === type) return true;
      return false;
    });
    moves.sort((a, b) => {
      const aMatch = work.pool.some((poolId) => work.types[poolId] === work.types[a]);
      const bMatch = work.pool.some((poolId) => work.types[poolId] === work.types[b]);
      if (aMatch !== bMatch) return aMatch ? 1 : -1;
      return a - b;
    });
    for (const id of moves) {
      const outcome = applyTap(work, id);
      if (outcome.kind !== 'move') {
        if (outcome.kind === 'win' || outcome.kind === 'lose') revertPlacement(work, id, outcome.clearedIds);
        continue;
      }
      path.push(id);
      if (dfs()) return true;
      path.pop();
      revertPlacement(work, id, outcome.clearedIds);
    }
    return false;
  }

  dfs();
  return found;
}

/** Search for a line that ends by filling the tray with no remaining free pair. The taps include the stuck placement. */
export function findLosingLine(source: Sim, limit = 80000): number[] | null {
  const work = makeSim(source.tiles, source.types, source.removed, source.pool);
  const path: number[] = [];
  const seen = new Set<string>();
  let nodes = 0;

  return dfs() ? path.slice() : null;

  function key(): string {
    let bits = '';
    for (let i = 0; i < work.removed.length; i++) bits += work.removed[i] ? '1' : '0';
    const types: string[] = [];
    for (const id of work.pool) types.push(work.types[id]);
    types.sort();
    return bits + '|' + types.join(',');
  }

  function danger(id: number): number {
    const type = work.types[id];
    for (const poolId of work.pool) {
      if (work.types[poolId] === type) return 50;
    }
    let freePartners = 0;
    const free = freeIds(work);
    for (const other of free) {
      if (other !== id && work.types[other] === type) freePartners++;
    }
    return freePartners;
  }

  function dfs(): boolean {
    if (++nodes > limit) return false;
    const stateKey = key();
    if (seen.has(stateKey)) return false;
    seen.add(stateKey);
    const free = freeIds(work);
    const moves = free.filter((id) => {
      if (work.pool.length < 4) return true;
      const type = work.types[id];
      for (const poolId of work.pool) if (work.types[poolId] === type) return true;
      return false;
    });
    moves.sort((a, b) => danger(a) - danger(b));
    for (const id of moves) {
      const outcome = applyTap(work, id);
      if (outcome.kind === 'bounce' || outcome.kind === 'reject') continue;
      path.push(id);
      if (outcome.kind === 'lose') return true;
      if (outcome.kind === 'move' && dfs()) return true;
      path.pop();
      if (outcome.kind === 'move' || outcome.kind === 'win' || outcome.kind === 'lose') {
        revertPlacement(work, id, outcome.clearedIds);
      }
      if (outcome.kind === 'win') {
        // reverted; keep looking for a loss on another branch
      }
    }
    return false;
  }
}

/**
 * Breadth-first enumeration. Returns ok when every reachable state is a win or still has a move,
 * and no tap produces a loss. Used to prove the tutorial level cannot fail.
 */
export function proveUnlosable(tiles: readonly TileGeom[], types: string[], limit = 400000): { ok: boolean; states: number; reason: string } {
  const start = makeSim(tiles, types);
  const queue: Array<{ removed: Uint8Array; pool: number[] }> = [{ removed: start.removed.slice(), pool: [] }];
  const seen = new Set<string>();
  seen.add(stateKey(start.removed, []));
  let states = 0;
  while (queue.length > 0) {
    if (states++ > limit) return { ok: false, states, reason: 'enumeration limit' };
    const item = queue.shift()!;
    const sim = makeSim(tiles, types, item.removed, item.pool);
    if (boardCount(sim) === 0 && sim.pool.length === 0) continue;
    const free = freeIds(sim);
    if (free.length === 0) return { ok: false, states, reason: 'no free tile' };
    let anyMove = false;
    for (const id of free) {
      const branch = makeSim(tiles, types, item.removed, item.pool);
      const outcome = applyTap(branch, id);
      if (outcome.kind === 'reject') continue;
      anyMove = true;
      if (outcome.kind === 'lose') return { ok: false, states, reason: `loss via ${outcome.reason}` };
      const key = stateKey(branch.removed, branch.pool.map((poolId) => types[poolId]));
      if (seen.has(key)) continue;
      seen.add(key);
      queue.push({ removed: branch.removed.slice(), pool: branch.pool.slice() });
    }
    if (!anyMove) return { ok: false, states, reason: 'no legal tap' };
  }
  return { ok: true, states, reason: 'every reachable state can still move or has won' };
}

function stateKey(removed: Uint8Array, poolTypes: readonly string[]): string {
  let bits = '';
  for (let i = 0; i < removed.length; i++) bits += removed[i] ? '1' : '0';
  const sorted = poolTypes.slice().sort();
  return bits + '|' + sorted.join(',');
}
