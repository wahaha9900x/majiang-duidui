import { isPlayable, revertPlacement, applyTap, boardCount, freeIds, makeSim } from './sim';
import type { Sim } from './sim';

export interface SolveResult {
  solution: number[] | null;
  limited: boolean;
  nodes: number;
}

/**
 * Search a winning line from the current table.
 *
 * When a free tile matches the pool, only those matching taps are tried.
 * Taking an available match frees a slot and can only open more tiles. Once three
 * unmatched tiles sit in the tray, a non-matching tap is a loss, so it is not explored.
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
      if (isPlayable(work, tile.id)) freePartners++;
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
    } else if (work.pool.length >= 3) {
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
      if (outcome.kind === 'reject') continue;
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

function poolHasType(work: Sim, id: number): boolean {
  const type = work.types[id];
  for (const poolId of work.pool) if (work.types[poolId] === type) return true;
  return false;
}

/**
 * A line whose last tap matches a tile already in the tray and lands in the fourth slot.
 * The three tiles already there stay unmatched until that tap.
 */
export function findFourthSlotMatch(source: Sim, limit = 120000): number[] | null {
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

  function dfs(): boolean {
    if (++nodes > limit) return false;
    const stateKey = key();
    if (seen.has(stateKey)) return false;
    seen.add(stateKey);
    if (work.pool.length >= 4) return false;
    const free = freeIds(work);
    const moves = free.slice();
    moves.sort((a, b) => {
      const aMatch = poolHasType(work, a);
      const bMatch = poolHasType(work, b);
      if (work.pool.length < 3) {
        if (aMatch !== bMatch) return aMatch ? 1 : -1;
      } else if (aMatch !== bMatch) return aMatch ? -1 : 1;
      return a - b;
    });
    for (const id of moves) {
      const before = work.pool.length;
      const outcome = applyTap(work, id);
      if (outcome.kind === 'reject') continue;
      path.push(id);
      if (before === 3 && outcome.clearedIds && outcome.kind === 'move') return true;
      if (outcome.kind === 'move' && dfs()) return true;
      path.pop();
      if (outcome.kind === 'move' || outcome.kind === 'win' || outcome.kind === 'lose') {
        revertPlacement(work, id, outcome.clearedIds);
      }
    }
    return false;
  }
}

/** Search for a line that ends by placing a fourth unmatched tile. The taps include that placement. */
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
    if (work.pool.length >= 4) return false;
    const free = freeIds(work);
    const moves = free.slice();
    moves.sort((a, b) => danger(a) - danger(b));
    for (const id of moves) {
      const outcome = applyTap(work, id);
      if (outcome.kind === 'reject') continue;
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
