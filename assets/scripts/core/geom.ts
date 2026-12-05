import type { TileGeom } from './types';

export type Rng = () => number;

export class Rng32 {
  constructor(public state: number) {}

  next(): number {
    let a = this.state >>> 0;
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    this.state = (t ^ (t >>> 14)) >>> 0;
    return this.state / 4294967296;
  }

  fork(): Rng32 {
    return new Rng32(this.state);
  }
}

export function mulberry32(seed: number): Rng32 {
  return new Rng32(seed >>> 0);
}

/** Tiles occupy the half-open rectangle [c, c+2) × [r, r+2). Touching edges do not overlap. */
export function overlaps(a: { c: number; r: number }, b: { c: number; r: number }): boolean {
  return a.c < b.c + 2 && b.c < a.c + 2 && a.r < b.r + 2 && b.r < a.r + 2;
}

/** Same-layer tiles that overlap the slot immediately left or right of each tile. */
export interface SideIndex {
  left: number[][];
  right: number[][];
}

/**
 * A side is blocked when a same-layer tile overlaps the 2×2 slot touching that side.
 * Touching the outer edge does not count. Tiles on other layers never block a side.
 */
export function buildSides(tiles: readonly TileGeom[]): SideIndex {
  let max = 0;
  for (const tile of tiles) if (tile.id > max) max = tile.id;
  const left: number[][] = [];
  const right: number[][] = [];
  for (let i = 0; i <= max; i++) {
    left.push([]);
    right.push([]);
  }
  for (const tile of tiles) {
    const leftSlot = { c: tile.c - 2, r: tile.r };
    const rightSlot = { c: tile.c + 2, r: tile.r };
    for (const other of tiles) {
      if (other.id === tile.id || other.layer !== tile.layer) continue;
      if (overlaps(other, leftSlot)) left[tile.id].push(other.id);
      if (overlaps(other, rightSlot)) right[tile.id].push(other.id);
    }
  }
  return { left, right };
}

/** True when both side slots still contain a tile that `present` accepts. */
export function bothSidesBlocked(sides: SideIndex, present: (id: number) => boolean, id: number): boolean {
  let left = false;
  let right = false;
  const lefts = sides.left[id] || [];
  const rights = sides.right[id] || [];
  for (let i = 0; i < lefts.length; i++) {
    if (present(lefts[i])) {
      left = true;
      break;
    }
  }
  for (let i = 0; i < rights.length; i++) {
    if (present(rights[i])) {
      right = true;
      break;
    }
  }
  return left && right;
}

/** coverers[id] = tiles strictly above `id` whose rectangles overlap it. */
export function buildCoverers(tiles: readonly TileGeom[]): number[][] {
  let max = 0;
  for (const tile of tiles) if (tile.id > max) max = tile.id;
  const coverers: number[][] = [];
  for (let i = 0; i <= max; i++) coverers.push([]);
  for (const upper of tiles) {
    for (const lower of tiles) {
      if (upper.id === lower.id) continue;
      if (upper.layer > lower.layer && overlaps(upper, lower)) coverers[lower.id].push(upper.id);
    }
  }
  return coverers;
}

export function assertSupported(tiles: readonly TileGeom[]): void {
  for (const tile of tiles) {
    if (tile.layer === 0) continue;
    const rests = tiles.some((other) => other.layer < tile.layer && overlaps(other, tile));
    if (!rests) {
      throw new Error(`floating tile id=${tile.id} c=${tile.c} r=${tile.r} layer=${tile.layer}`);
    }
  }
}

/**
 * A click order that only takes a tile once it is uncovered and at least one side is open.
 * The leftmost remaining tile on a layer always has a free left side, so a normal stack can be cleared.
 */
export function randomUncoverOrder(tiles: readonly TileGeom[], rng: Rng): number[] {
  const coverers = buildCoverers(tiles);
  const sides = buildSides(tiles);
  const remaining = new Set(tiles.map((tile) => tile.id));
  const order: number[] = [];
  while (remaining.size > 0) {
    const free: number[] = [];
    for (const id of remaining) {
      let covered = false;
      const above = coverers[id];
      for (let i = 0; i < above.length; i++) {
        if (remaining.has(above[i])) {
          covered = true;
          break;
        }
      }
      if (covered) continue;
      if (bothSidesBlocked(sides, (other) => remaining.has(other), id)) continue;
      free.push(id);
    }
    if (free.length === 0) throw new Error('no free tile — coverage cycle');
    const pick = free[Math.floor(rng() * free.length)];
    order.push(pick);
    remaining.delete(pick);
  }
  return order;
}

export function gridLayer(
  cols: number,
  rows: number,
  originC: number,
  originR: number,
  layer: number,
): Array<{ c: number; r: number; layer: number }> {
  const cells: Array<{ c: number; r: number; layer: number }> = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      cells.push({ c: originC + x * 2, r: originR + y * 2, layer });
    }
  }
  return cells;
}
