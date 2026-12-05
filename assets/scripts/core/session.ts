import { Rng32, mulberry32 } from './geom';
import { applyTap, boardCount, isBothSidesBlocked, isCovered, makeSim, type Sim } from './sim';
import { solve } from './solver';
import { assignSolvable, auditSolution } from './sequence';
import type { LevelData, Status, TapOutcome, TileGeom } from './types';

interface Hist {
  removed: Uint8Array;
  pool: number[];
  types: string[];
  status: Status;
  witness: number[] | null;
  witnessIndex: number;
  rngState: number;
  hintId: number | null;
}

/**
 * One play of a level: taps, undo, hint, and shuffle.
 * Hint follows a stored winning line. After the player leaves that line, a search builds a new one.
 * Shuffle rewrites only the faces still on the table and replaces the winning line.
 */
export class MatchSession {
  readonly level: LevelData;
  readonly tiles: readonly TileGeom[];
  status: Status = 'play';
  hintId: number | null = null;
  private sim: Sim;
  private rng: Rng32;
  private hist: Hist[] = [];
  private witness: number[] | null;
  private witnessIndex = 0;
  /** True once the end dialog is on screen. Undo stays available during the stuck buffer before that. */
  private endLocked = false;
  private readonly initialTypes: string[];
  private readonly initialSolution: number[];

  constructor(level: LevelData) {
    this.level = level;
    this.tiles = level.tiles;
    this.initialTypes = level.types.slice();
    this.initialSolution = level.solution.slice();
    this.sim = makeSim(level.tiles, level.types.slice());
    this.rng = mulberry32(level.id * 10007 + 17);
    this.witness = level.solution.slice();
  }

  restart(): void {
    this.sim = makeSim(this.tiles, this.initialTypes.slice());
    this.status = 'play';
    this.hintId = null;
    this.hist = [];
    this.witness = this.initialSolution.slice();
    this.witnessIndex = 0;
    this.endLocked = false;
    this.rng = mulberry32(this.level.id * 10007 + 17);
  }

  getPool(): number[] {
    return this.sim.pool.slice();
  }

  typeOf(id: number): string {
    return this.sim.types[id];
  }

  isInPool(id: number): boolean {
    return this.sim.pool.indexOf(id) >= 0;
  }

  isGone(id: number): boolean {
    return this.sim.removed[id] === 1 && !this.isInPool(id);
  }

  isOnBoard(id: number): boolean {
    return this.sim.removed[id] === 0;
  }

  isFree(id: number): boolean {
    return this.isOnBoard(id) && !isCovered(this.sim, id) && !isBothSidesBlocked(this.sim, id);
  }

  isCoveredTile(id: number): boolean {
    return this.isOnBoard(id) && isCovered(this.sim, id);
  }

  /** On the table, uncovered, and blocked on both the left and the right. */
  isSideLocked(id: number): boolean {
    return this.isOnBoard(id) && !isCovered(this.sim, id) && isBothSidesBlocked(this.sim, id);
  }

  boardLeft(): number {
    return boardCount(this.sim);
  }

  /** Pairs still on the table or sitting in the tray. Clears reduce this; moving a tile into the tray does not. */
  pairsLeft(): number {
    return (this.boardLeft() + this.sim.pool.length) / 2;
  }

  /** Undo is allowed through the stuck-tray buffer, and refused once the end dialog is showing. */
  canUndo(): boolean {
    return this.hist.length > 0 && !this.endLocked && this.status !== 'win';
  }

  lockEnd(): void {
    this.endLocked = true;
  }

  tap(id: number): TapOutcome {
    if (this.status !== 'play') return { kind: 'reject', reason: 'busy' };
    const snap = this.capture();
    const outcome = applyTap(this.sim, id);
    if (outcome.kind === 'reject') return outcome;
    this.hist.push(snap);
    this.hintId = null;
    if (outcome.kind === 'move' || outcome.kind === 'win' || (outcome.kind === 'lose' && outcome.reason === 'stuck')) {
      this.followWitness(id);
    }
    if (outcome.kind === 'win') this.status = 'win';
    else if (outcome.kind === 'lose') this.status = 'lose';
    return outcome;
  }

  undo(): boolean {
    if (!this.canUndo()) return false;
    const snap = this.hist.pop();
    if (!snap) return false;
    this.restore(snap);
    return true;
  }

  /**
   * Highlight a tile that can legally form or finish a pair.
   * A stored line is only used when no such pair is sitting free; a failed search never guesses.
   */
  hint(): number | null {
    if (this.status !== 'play') return null;
    const clearable = this.clearableTile();
    if (clearable !== null) {
      this.hintId = clearable;
      return clearable;
    }
    if (!this.witness || this.witnessIndex >= this.witness.length || !this.isLegal(this.witness[this.witnessIndex])) {
      this.witness = null;
      this.witnessIndex = 0;
      const found = solve(this.sim);
      if (!found.solution || found.solution.length === 0) {
        this.hintId = null;
        return null;
      }
      this.witness = found.solution;
    }
    const id = this.witness[this.witnessIndex];
    if (id === undefined || !this.isLegal(id)) {
      this.hintId = null;
      return null;
    }
    this.hintId = id;
    return id;
  }

  /** Rewrite faces on the table. The returned line is audited before it is kept. */
  shuffle(): boolean {
    if (this.status !== 'play') return false;
    const board = this.tiles.filter((tile) => this.sim.removed[tile.id] === 0);
    if (board.length === 0) return false;
    const snap = this.capture();
    try {
      const assigned = assignSolvable(board, this.sim.types, this.sim.pool, () => this.rng.next(), 0.5);
      for (const [id, type] of assigned.typesById) this.sim.types[id] = type;
      auditSolution({
        tiles: this.tiles,
        types: this.sim.types,
        removed: this.sim.removed,
        pool: this.sim.pool,
        solution: assigned.solution,
      });
      this.hist.push(snap);
      this.witness = assigned.solution;
      this.witnessIndex = 0;
      this.hintId = null;
      return true;
    } catch (_err) {
      this.restore(snap);
      return false;
    }
  }

  /** Current winning line from this position, if one is already known or can be searched. */
  winningLine(): number[] | null {
    if (!this.ensureWitness()) return null;
    return this.witness!.slice(this.witnessIndex);
  }

  /**
   * A legally tappable tile that can finish a pair already in the tray,
   * or start one whose partner is also tappable and for which the tray still has room.
   */
  private clearableTile(): number | null {
    const free: number[] = [];
    for (const tile of this.tiles) if (this.isFree(tile.id)) free.push(tile.id);
    for (const id of free) {
      if (this.poolHas(this.typeOf(id))) return id;
    }
    if (this.sim.pool.length >= 3) return null;
    const counts = new Map<string, number>();
    for (const id of free) {
      const type = this.typeOf(id);
      counts.set(type, (counts.get(type) || 0) + 1);
    }
    for (const id of free) {
      if ((counts.get(this.typeOf(id)) || 0) >= 2) return id;
    }
    return null;
  }

  private poolHas(type: string): boolean {
    for (const id of this.sim.pool) if (this.typeOf(id) === type) return true;
    return false;
  }

  private isLegal(id: number): boolean {
    if (!this.isFree(id)) return false;
    if (this.sim.pool.length >= 4) return false;
    if (this.sim.pool.length === 3 && !this.poolHas(this.typeOf(id))) return false;
    return true;
  }

  private ensureWitness(): boolean {
    if (this.witness && this.witnessIndex < this.witness.length) return true;
    const found = solve(this.sim);
    if (!found.solution || found.solution.length === 0) return false;
    this.witness = found.solution;
    this.witnessIndex = 0;
    return true;
  }

  private followWitness(id: number): void {
    if (this.witness && this.witness[this.witnessIndex] === id) this.witnessIndex++;
    else {
      this.witness = null;
      this.witnessIndex = 0;
    }
  }

  private capture(): Hist {
    return {
      removed: this.sim.removed.slice(),
      pool: this.sim.pool.slice(),
      types: this.sim.types.slice(),
      status: this.status,
      witness: this.witness ? this.witness.slice() : null,
      witnessIndex: this.witnessIndex,
      rngState: this.rng.state,
      hintId: this.hintId,
    };
  }

  private restore(snap: Hist): void {
    this.sim.removed = snap.removed.slice();
    this.sim.pool = snap.pool.slice();
    this.sim.types = snap.types.slice();
    this.status = snap.status;
    this.witness = snap.witness ? snap.witness.slice() : null;
    this.witnessIndex = snap.witnessIndex;
    this.rng = new Rng32(snap.rngState);
    this.hintId = snap.hintId;
  }
}
