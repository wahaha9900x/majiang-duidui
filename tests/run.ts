import { readFileSync } from 'fs';
import { resolve } from 'path';
import { BLUEPRINTS } from '../assets/scripts/core/blueprints';
import { generateLevel } from '../assets/scripts/core/generate-level';
import { gridLayer, mulberry32 } from '../assets/scripts/core/geom';
import { computeLayout, landingSlots, layoutTiles } from '../assets/scripts/core/layout';
import { auditSolution } from '../assets/scripts/core/sequence';
import { MatchSession } from '../assets/scripts/core/session';
import { applyTap, makeSim } from '../assets/scripts/core/sim';
import { findFullTrayChoice, findLosingLine, proveUnlosable, solve } from '../assets/scripts/core/solver';
import { COPY, SLOT_COUNT } from '../assets/scripts/core/types';
import type { LevelData, TileGeom } from '../assets/scripts/core/types';
import { LEVELS } from '../assets/scripts/data/levels';

let checks = 0;
function check(cond: unknown, message: string): void {
  checks++;
  if (!cond) throw new Error(message);
}

function playLine(level: LevelData, line: readonly number[], types = level.types): void {
  const sim = makeSim(level.tiles, types.slice());
  for (let i = 0; i < line.length; i++) {
    const outcome = applyTap(sim, line[i]);
    const last = i === line.length - 1;
    if (last) check(outcome.kind === 'win', `expected win on last tap, got ${outcome.kind}`);
    else check(outcome.kind === 'move', `expected move, got ${outcome.kind} ${outcome.reason || ''}`);
  }
}

function audit(level: LevelData, line: readonly number[], types = level.types, removed?: Uint8Array, pool: number[] = []): void {
  auditSolution({
    tiles: level.tiles,
    types,
    removed: removed ? removed.slice() : new Uint8Array(level.tiles.length),
    pool,
    solution: line,
  });
}

function freshLevels(): LevelData[] {
  return BLUEPRINTS.map((blueprint) => generateLevel(blueprint));
}

function ruleFixtures(): void {
  check(COPY.noSpaceHint === '没有空位了', 'full-tray hint copy');
  check(COPY.stuckHint === '没有可以消除的了', 'stuck hint copy');
  check(COPY.loseTitle === '没有可以消除的了', 'end dialog copy');
  check(COPY.restart === '重新开始', 'restart copy');
  check(SLOT_COUNT === 4, 'slot count');

  const cells = [
    ...gridLayer(4, 1, 0, 0, 0),
    ...gridLayer(2, 1, 1, 1, 1),
  ];
  // 4 bottom + 2 top. Give the top tiles types that bury the middle bottoms.
  const tiles: TileGeom[] = cells.map((cell, id) => ({ id, ...cell }));
  // ids: bottoms 0,1,2,3 at c=0,2,4,6 r=0. tops 4,5 at c=1,3 r=1.
  // Top 4 covers bottoms 0 and 1. Top 5 covers bottoms 1 and 2.
  const types = ['A', 'B', 'C', 'D', 'E', 'E', 'A', 'B'];
  // Wait tile count is 6. Let me rebuild a clearer fixture below.
  void types;
  void tiles;

  // All free, two of each, pair clears.
  const flat: TileGeom[] = gridLayer(4, 1, 0, 0, 0).map((cell, id) => ({ id, ...cell }));
  const flatTypes = ['A', 'A', 'B', 'B'];
  const sim = makeSim(flat, flatTypes);
  check(applyTap(sim, 0).kind === 'move', 'first A enters pool');
  check(sim.pool.length === 1, 'pool has A');
  const second = applyTap(sim, 1);
  check(second.kind === 'move', 'second A clears the pair and leaves the other suit');
  check(sim.pool.length === 0, 'pool empty after pair');
  check(applyTap(sim, 2).kind === 'move', 'first B enters pool');
  check(applyTap(sim, 3).kind === 'win', 'last pair wins');

  // A, B, then A leaves B.
  const row: TileGeom[] = gridLayer(4, 1, 0, 0, 0).map((cell, id) => ({ id, ...cell }));
  const rowTypes = ['A', 'B', 'A', 'B'];
  const sim2 = makeSim(row, rowTypes);
  applyTap(sim2, 0);
  applyTap(sim2, 1);
  check(sim2.pool.map((id) => rowTypes[id]).join('') === 'AB', 'pool AB');
  applyTap(sim2, 2);
  check(sim2.pool.map((id) => rowTypes[id]).join('') === 'B', 'pair A cleared, B remains');

  // Full pool, matching tile still playable.
  const wide: TileGeom[] = gridLayer(6, 1, 0, 0, 0).map((cell, id) => ({ id, ...cell }));
  const wideTypes = ['A', 'B', 'C', 'D', 'A', 'E'];
  const sim3 = makeSim(wide, wideTypes);
  for (const id of [0, 1, 2, 3]) check(applyTap(sim3, id).kind === 'move', 'fill four unique');
  check(sim3.pool.length === 4, 'pool full');
  const matched = applyTap(sim3, 4);
  check(matched.kind === 'move', 'matching tile is legal on a full pool');
  check(sim3.pool.length === 3, 'pair cleared down to 3');
  check(!sim3.pool.includes(4), 'new A did not stay');

  const simFull = makeSim(wide, wideTypes.slice());
  for (const id of [0, 1, 2, 3]) check(applyTap(simFull, id).kind === 'move', 'fill pool before a mismatch');
  check(simFull.pool.length === 4, 'pool is full with a match still on the table');
  const five = applyTap(simFull, 5);
  check(five.kind === 'bounce' && five.reason === 'no-space', 'fifth unique bounces');
  check(simFull.pool.length === 4, 'bounced tile stayed out of the pool');
  check(simFull.removed[5] === 0, 'bounced tile stayed on the table');
  const still = applyTap(simFull, 4);
  check(still.kind === 'move' && still.clearedIds, 'match still clears a full tray');
  check(simFull.pool.length === 3, 'pair left three tiles');

  // Covered tile cannot be tapped. Stuck when the pool is full and partners are buried.
  const buriedCells = [
    ...gridLayer(4, 1, 0, 0, 0),
    ...gridLayer(2, 1, 1, 0, 1),
  ];
  const buried: TileGeom[] = buriedCells.map((cell, id) => ({ id, ...cell }));
  // bottoms 0..3 types A B C D, tops 4 and 5 types E E. Tops cover A and B (and the seam).
  // Add two more free tiles that we will put in the pool: need 4 pool types whose partners are buried.
  // Simpler stuck fixture: 4 free unique tiles whose partners sit under a lid of a fifth type.
  const stackCells = [
    ...gridLayer(4, 1, 0, 2, 0), // bottoms A B C D partners, ids 0-3, covered if a lid overlaps
    ...gridLayer(3, 1, 1, 1, 1), // lid of 3 tiles
    ...gridLayer(4, 1, 0, 0, 0), // four free tiles in front, not covered
  ];
  void stackCells;
  void buried;

  const manual: TileGeom[] = [
    { id: 0, c: 0, r: 0, layer: 0 },
    { id: 1, c: 2, r: 0, layer: 0 },
    { id: 2, c: 4, r: 0, layer: 0 },
    { id: 3, c: 6, r: 0, layer: 0 },
    { id: 4, c: 1, r: 1, layer: 1 },
    { id: 5, c: 5, r: 1, layer: 1 },
    { id: 6, c: 0, r: 4, layer: 0 },
    { id: 7, c: 2, r: 4, layer: 0 },
    { id: 8, c: 4, r: 4, layer: 0 },
    { id: 9, c: 6, r: 4, layer: 0 },
  ];
  // 0 and 1 covered by 4. 2 and 3 covered by 5. 6-9 are free (r=4 does not overlap r=0 or r=1).
  const manualTypes = ['A', 'B', 'C', 'D', 'E', 'E', 'A', 'B', 'C', 'D'];
  const sim4 = makeSim(manual, manualTypes);
  check(applyTap(sim4, 0).kind === 'reject', 'covered tile rejected');
  for (const id of [6, 7, 8]) check(applyTap(sim4, id).kind === 'move', 'free open');
  const fourth = applyTap(sim4, 9);
  check(fourth.kind === 'lose' && fourth.reason === 'stuck', 'full pool and no free match is a loss');
  check(sim4.pool.length === 4, 'fourth tile did enter before the stuck check');

  // Undo restores a tap and a shuffle.
  const level = LEVELS[0];
  const session = new MatchSession(level);
  session.tap(level.solution[0]);
  session.tap(level.solution[1]);
  check(session.undo(), 'undo once');
  check(session.undo(), 'undo twice');
  check(session.getPool().length === 0 && session.boardLeft() === level.tiles.length, 'undo restored the start');
  check(!session.undo(), 'empty undo');
  const before = level.types.join(',');
  check(session.shuffle(), 'shuffle');
  const after = manualTypes && session.winningLine();
  check(!!after && after.length === level.tiles.length, 'shuffle publishes a full line');
  audit(level, after!, level.tiles.map((tile) => session.typeOf(tile.id)));
  check(session.undo(), 'undo shuffle');
  const restored = level.tiles.map((tile) => session.typeOf(tile.id)).join(',');
  check(restored === before, 'undo restored faces');
  void manualTypes;
}

function shippedLevels(): void {
  check(LEVELS.length >= 8 && LEVELS.length <= 10, 'ship 8 to 10 levels');
  const again = freshLevels();
  check(JSON.stringify(again) === JSON.stringify(LEVELS), 'shipped levels match the generator');
  for (const level of LEVELS) {
    check(level.maxPool <= SLOT_COUNT, `level ${level.id} max pool`);
    audit(level, level.solution);
    playLine(level, level.solution);
    const session = new MatchSession(level);
    const hinted = session.hint();
    check(hinted !== null && (session.isFree(hinted) || hinted === level.solution[0]), `level ${level.id} hint is playable`);
    while (session.status === 'play') {
      const id = session.hint();
      check(id !== null, `level ${level.id} hint refused on its own line`);
      const outcome = session.tap(id!);
      check(outcome.kind === 'move' || outcome.kind === 'win', `hint tap ${outcome.kind}`);
    }
    check(session.status === 'win', `hint play won level ${level.id}`);
  }
}

function deviationsAndShuffle(): void {
  const rng = mulberry32(4242);
  for (const level of LEVELS) {
    for (let trial = 0; trial < 8; trial++) {
      const session = new MatchSession(level);
      const steps = Math.floor(rng.next() * Math.min(8, level.solution.length));
      for (let i = 0; i < steps; i++) session.tap(level.solution[i]);
      const line = session.winningLine();
      check(line && line.length === session.boardLeft(), `deviation line level ${level.id}`);
      audit(level, line!, level.types, removedOf(session), session.getPool());
    }
    for (let trial = 0; trial < 12; trial++) {
      const session = new MatchSession(level);
      const steps = Math.floor(rng.next() * 4);
      for (let i = 0; i < steps; i++) session.tap(level.solution[i]);
      check(session.shuffle(), `shuffle level ${level.id}`);
      const types = level.tiles.map((tile) => session.typeOf(tile.id));
      const line = session.winningLine();
      check(!!line, 'shuffle line');
      audit(level, line!, types, removedOf(session), session.getPool());
      const solved = solve(snapshot(session));
      check(!!solved.solution && !solved.limited, `solver after shuffle level ${level.id} nodes=${solved.nodes}`);
    }
  }
}

function removedOf(session: MatchSession): Uint8Array {
  const removed = new Uint8Array(session.tiles.length);
  for (const tile of session.tiles) {
    if (!session.isOnBoard(tile.id)) removed[tile.id] = 1;
  }
  return removed;
}

function snapshot(session: MatchSession) {
  const types = session.tiles.map((tile) => session.typeOf(tile.id));
  const removed = removedOf(session);
  return makeSim(session.tiles, types, removed, session.getPool());
}

function lossesAndTutorial(): void {
  const tutorial = LEVELS[0];
  const proof = proveUnlosable(tutorial.tiles, tutorial.types.slice());
  check(proof.ok, 'tutorial is unlosable: ' + proof.reason);
  for (const level of LEVELS) {
    const distinct = new Set(level.types).size;
    if (distinct <= 4) {
      const session = new MatchSession(level);
      const loss = findLosingLine(snapshot(session), 20000);
      check(loss === null, `level ${level.id} should not have a short losing line`);
      continue;
    }
    const choice = findFullTrayChoice(makeSim(level.tiles, level.types.slice()), 100000);
    if (distinct >= 8) check(choice !== null, `level ${level.id} should have a full tray with a match left`);
    const session = new MatchSession(level);
    const loss = findLosingLine(snapshot(session), 100000);
    check(loss !== null, `level ${level.id} should be losable by a stuck tray`);
    const sim = makeSim(level.tiles, level.types.slice());
    for (let i = 0; i < loss!.length; i++) {
      const outcome = applyTap(sim, loss![i]);
      if (i === loss!.length - 1) {
        check(outcome.kind === 'lose' && outcome.reason === 'stuck', `level ${level.id} losing line did not stick`);
        const played = new MatchSession(level);
        for (let step = 0; step < loss!.length - 1; step++) played.tap(loss![step]);
        const stuck = played.tap(loss![loss!.length - 1]);
        check(stuck.kind === 'lose' && played.status === 'lose', 'stuck marks the session');
        check(played.canUndo(), 'canUndo stays true before the end dialog');
        check(played.undo() && played.status === 'play', 'undo during a stuck tray cancels the fail');
        check(played.getPool().length === 3, 'undo removed the fourth tray tile');
        const locked = new MatchSession(level);
        for (const id of loss!) locked.tap(id);
        check(locked.canUndo(), 'buffer still allows undo');
        locked.lockEnd();
        check(!locked.canUndo() && !locked.undo(), 'dialog locks undo');
      }
      else check(outcome.kind === 'move', `level ${level.id} losing line broke early ${outcome.kind}`);
    }
  }
}

function solverAgreesOnSmallBoards(): void {
  const cells = [...gridLayer(3, 2, 0, 0, 0), ...gridLayer(2, 1, 1, 1, 1)];
  const tiles: TileGeom[] = cells.map((cell, id) => ({ id, ...cell }));
  const rng = mulberry32(99);
  let mismatches = 0;
  for (let trial = 0; trial < 80; trial++) {
    const bag: string[] = [];
    const kinds = 2 + (trial % 3);
    for (let i = 0; i < tiles.length / 2; i++) {
      const type = 't' + (i % kinds);
      bag.push(type, type);
    }
    for (let i = bag.length - 1; i > 0; i--) {
      const j = Math.floor(rng.next() * (i + 1));
      const swap = bag[i];
      bag[i] = bag[j];
      bag[j] = swap;
    }
    const fast = solve(makeSim(tiles, bag.slice()), 200000, true);
    const full = solve(makeSim(tiles, bag.slice()), 200000, false);
    if (!!fast.solution !== !!full.solution) {
      mismatches++;
      console.log('mismatch', bag.join(','), 'fast', !!fast.solution, fast.limited, 'full', !!full.solution, full.limited);
    }
    if (fast.solution) {
      auditSolution({ tiles, types: bag, removed: new Uint8Array(tiles.length), pool: [], solution: fast.solution });
    }
    if (full.solution) {
      auditSolution({ tiles, types: bag, removed: new Uint8Array(tiles.length), pool: [], solution: full.solution });
    }
  }
  check(mismatches === 0, `match-first search disagreed with full search ${mismatches} times`);
}

function pairsAndHintOffLine(): void {
  const tiles: TileGeom[] = [0, 2, 4, 6].map((c, id) => ({ id, c, r: 0, layer: 0 }));
  const level: LevelData = {
    id: 99,
    title: '试',
    blurb: '',
    tiles,
    types: ['A', 'A', 'B', 'B'],
    solution: [0, 1, 2, 3],
    maxPool: 1,
  };
  const session = new MatchSession(level);
  check(session.pairsLeft() === 2, 'two pairs at the start');
  check(COPY.remain(session.pairsLeft()) === '剩余 2 对', 'pair copy');
  session.tap(2);
  check(session.pairsLeft() === 2, 'moving into the tray does not spend a pair');
  const hinted = session.hint();
  check(hinted === 3, 'off-line hint finishes the B pair, got ' + hinted);
  check(session.isFree(hinted!), 'hinted tile is free');
  session.tap(hinted!);
  check(session.pairsLeft() === 1, 'clearing B leaves one pair');
  const next = session.hint();
  check(next === 0 || next === 1, 'hint then offers the remaining pair');

  const buried = new MatchSession(LEVELS.find((item) => new Set(item.types).size >= 8)!);
  const loss = findLosingLine(makeSim(buried.level.tiles, buried.level.types.slice()), 100000);
  check(loss !== null, 'need a stuck line for the dead-hint case');
  for (let i = 0; i < loss!.length - 1; i++) buried.tap(loss![i]);
  const offer = buried.hint();
  if (offer !== null) {
    check(buried.isFree(offer), 'off-line hint is free');
    const type = buried.typeOf(offer);
    const poolMatch = buried.getPool().some((id) => buried.typeOf(id) === type);
    const freeCopies = buried.level.tiles.filter((tile) => buried.isFree(tile.id) && buried.typeOf(tile.id) === type).length;
    check(poolMatch || freeCopies >= 2, 'hint is a real pair, not a random tile');
  }
}

function tapTargets(): void {
  const layout = computeLayout();
  for (const level of LEVELS) {
    const placed = layoutTiles(level.tiles, layout.table);
    check(placed.tileW >= 64, `level ${level.id} tile width ${placed.tileW.toFixed(1)}`);
    check(placed.tileH >= 80, `level ${level.id} tile height ${placed.tileH.toFixed(1)}`);
  }
  for (const button of layout.buttons) {
    check(button.rect.h >= 120 && button.rect.w >= 160, 'bottom button size');
  }
  const pool = layout.pool;
  const fifth = landingSlots(4, true, layout);
  check(fifth.length === 5, 'temporary fifth slot');
  for (const slot of fifth) {
    check(slot.x >= pool.x + 24 && slot.x + slot.w <= pool.x + pool.w - 24, 'fifth row stays inside the tray horizontally');
    check(slot.y >= pool.y + 12 && slot.y + slot.h <= pool.y + pool.h - 12, 'fifth row stays inside the tray vertically');
    check(slot.w >= 90 && slot.h >= 120, 'fifth-slot tiles stay readable');
  }
}

function bannedCopy(): void {
  const files = [
    'assets/scripts/core/types.ts',
    'assets/scripts/view/GameRoot.ts',
    'preview/main.ts',
    'preview/index.html',
  ];
  const banned = ['免广告', '复活', '18882'];
  for (const file of files) {
    let text = '';
    try {
      text = readFileSync(resolve(process.cwd(), file), 'utf8');
    } catch (_err) {
      continue;
    }
    for (const word of banned) check(!text.includes(word), `${file} contains ${word}`);
  }
}

function main(): void {
  ruleFixtures();
  shippedLevels();
  deviationsAndShuffle();
  lossesAndTutorial();
  solverAgreesOnSmallBoards();
  pairsAndHintOffLine();
  tapTargets();
  bannedCopy();
  console.log(`ok ${checks} checks, ${LEVELS.length} levels`);
}

main();
