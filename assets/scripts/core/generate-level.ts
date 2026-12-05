import { assertSupported, mulberry32, randomUncoverOrder } from './geom';
import type { Blueprint } from './blueprints';
import { auditSolution, buildTypeSequence } from './sequence';
import { applyTap, boardCount, makeSim } from './sim';
import type { LevelData, TileGeom } from './types';

/** Construct one level and prove the stored line by an independent replay plus a live rules pass. */
export function generateLevel(blueprint: Blueprint): LevelData {
  const tiles: TileGeom[] = blueprint.cells.map((cell, id) => ({ id, c: cell.c, r: cell.r, layer: cell.layer }));
  if (tiles.length % 2 !== 0) throw new Error(`level ${blueprint.id} has an odd tile count`);
  assertSupported(tiles);
  const rng = mulberry32(blueprint.seed);
  const order = randomUncoverOrder(tiles, () => rng.next());
  const sequence = buildTypeSequence(
    tiles.length,
    blueprint.palette,
    blueprint.closeBias,
    () => rng.next(),
    blueprint.poolCap,
  );
  const types = new Array<string>(tiles.length).fill('');
  for (let i = 0; i < order.length; i++) types[order[i]] = sequence[i];
  const removed = new Uint8Array(tiles.length);
  const audited = auditSolution({ tiles, types, removed, pool: [], solution: order });
  const sim = makeSim(tiles, types.slice());
  for (const id of order) {
    const outcome = applyTap(sim, id);
    if (outcome.kind !== 'move' && outcome.kind !== 'win') {
      throw new Error(`level ${blueprint.id} rules rejected step ${id}: ${outcome.kind} ${outcome.reason || ''}`);
    }
  }
  if (boardCount(sim) !== 0 || sim.pool.length !== 0) {
    throw new Error(`level ${blueprint.id} did not clear`);
  }
  const layers = tiles.reduce((max, tile) => Math.max(max, tile.layer), 0) + 1;
  return {
    id: blueprint.id,
    title: blueprint.title,
    blurb: `${blueprint.difficulty} · ${tiles.length}张 · ${layers}层`,
    tiles,
    types,
    solution: order,
    maxPool: audited.maxPool,
  };
}
