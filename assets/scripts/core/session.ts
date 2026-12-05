import { Rng32, mulberry32 } from './geom';
import { applyTap, boardCount, isCovered, makeSim, type Sim } from './sim';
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
    return this.isOnBoard(id) && !isCovered(this.sim, id);
  }

  isCoveredTile(id: number): boolean {
    return this.isOnBoard(id) && isCovered(this.sim, id);
  }

  boardLeft(): number {
    return boardCount(this.sim);
  }

  canUndo(): boolean {
    return this.hist.length > 0 && this.status === 'play';
  }

  tap(id: number): TapOutcome {
    if (this.status !== 'play') return { kind: 'reject', reason: 'busy' };
    const snap = this.capture();
    const outcome = applyTap(this.sim, id);
    if (outcome.kind === 'reject' || outcome.kind === 'bounce') return outcome;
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
    const snap = this.hist.pop();
    if (!snap) return false;
    this.restore(snap);
    return true;
  }

  /**
   * Point at the next tap of a winning line.
   * Returns null when search cannot prove a win inside its budget — the UI must say so
   * and must not highlight a guess.
   */
  hint(): number | null {
    if (this.status !== 'play') return null;
    if (!this.witness || this.witnessIndex >= this.witness.length) {
      const found = solve(this.sim);
      if (!found.solution || found.solution.length === 0) return null;
      this.witness = found.solution;
      this.witnessIndex = 0;
    }
    const id = this.witness[this.witnessIndex];
    if (id === undefined || !this.isLegal(id)) return null;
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

  private isLegal(id: number): boolean {
    if (!this.isFree(id)) return false;
    const type = this.sim.types[id];
    let inPool = false;
    for (const poolId of this.sim.pool) if (this.sim.types[poolId] === type) inPool = true;
    if (!inPool && this.sim.pool.length >= 4) return false;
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
